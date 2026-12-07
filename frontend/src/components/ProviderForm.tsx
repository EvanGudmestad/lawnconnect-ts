import { Controller, useForm } from "react-hook-form";
import type { FieldErrors, Resolver } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Mail, MapPin, Phone } from "lucide-react";
import { ApiError } from "../api";
import { friendlyError } from "../lib/friendlyError";
import type { ProviderDraft } from "../api";
import { createProviderSchema } from "../schemas/providerForm";
import {
  emptyProviderForm,
  toDraft,
  type ProviderFormValues,
} from "./providerFormValues";

const fieldNames = [
  "name",
  "email",
  "phone",
  "serviceAreaZipCodes",
  "servicesOffered",
] as const;
type FieldName = (typeof fieldNames)[number];
function isFieldName(value: string): value is FieldName {
  return fieldNames.some((n) => n === value);
}

// The API's schema checks the form, but its messages are written for
// developers ("Provider name is required"). Say it plainly here instead.
const plainMessages: Partial<Record<FieldName, string>> = {
  name: "Enter your crew's name.",
  email: "Enter an email address like name@example.com.",
};

// Turn the boxes into what the API expects, then ask the API's own schema.
const resolver: Resolver<ProviderFormValues> = (values) => {
  const parsed = createProviderSchema.safeParse(toDraft(values));
  if (parsed.success) return { values, errors: {} };
  const errors: FieldErrors<ProviderFormValues> = {};
  for (const issue of parsed.error.issues) {
    const key = String(issue.path[0]);
    if (isFieldName(key) && !errors[key])
      errors[key] = {
        type: "validate",
        message: plainMessages[key] ?? issue.message,
      };
  }
  return { values: {}, errors };
};

type ProviderFormProps = {
  onSave: (draft: ProviderDraft) => Promise<void> | void;
  initial?: ProviderFormValues;
  submitLabel?: string;
  clearOnSuccess?: boolean;
};

export function ProviderForm({
  onSave,
  initial = emptyProviderForm,
  submitLabel = "Publish listing",
  clearOnSuccess = true,
}: ProviderFormProps) {
  const form = useForm<ProviderFormValues>({
    resolver,
    defaultValues: initial,
  });

  async function onValid(values: ProviderFormValues) {
    try {
      await onSave(createProviderSchema.parse(toDraft(values)));
      if (clearOnSuccess) form.reset(emptyProviderForm);
    } catch (err) {
      if (!(err instanceof ApiError)) {
        form.setError("root.server", { message: friendlyError(err) });
        return;
      }
      let placed = false;
      for (const detail of err.details) {
        if (isFieldName(detail.path)) {
          form.setError(detail.path, {
            type: "server",
            message: plainMessages[detail.path] ?? detail.message,
          });
          placed = true;
        }
      }
      if (!placed)
        form.setError("root.server", { message: friendlyError(err) });
    }
  }

  const rootMessage = form.formState.errors.root?.server?.message;
  const box = (
    name: FieldName,
    label: string,
    hint?: string,
    icon?: React.ReactNode,
  ) => (
    <Controller
      name={name}
      control={form.control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={`provider-${name}`}>{label}</FieldLabel>
          {icon ? (
            <InputGroup>
              <InputGroupAddon>{icon}</InputGroupAddon>
              <InputGroupInput
                {...field}
                id={`provider-${name}`}
                aria-invalid={fieldState.invalid}
              />
            </InputGroup>
          ) : (
            <Input
              {...field}
              id={`provider-${name}`}
              aria-invalid={fieldState.invalid}
            />
          )}
          {hint && <FieldDescription>{hint}</FieldDescription>}
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );

  return (
    <form onSubmit={form.handleSubmit(onValid)} noValidate>
      <FieldGroup>
        {box("name", "Crew or business name")}
        {box(
          "email",
          "Email",
          "Customers will use this to contact you.",
          <Mail />,
        )}
        {box("phone", "Phone (optional)", undefined, <Phone />)}
        {box(
          "serviceAreaZipCodes",
          "ZIP codes you serve",
          "Separate with commas, like 63101, 63103",
          <MapPin />,
        )}
        {box(
          "servicesOffered",
          "Services",
          "Separate with commas, like mowing, edging, leaf cleanup",
        )}
        {rootMessage && <FieldError>{rootMessage}</FieldError>}
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting && <Spinner data-icon="inline-start" />}
          {submitLabel}
        </Button>
      </FieldGroup>
    </form>
  );
}
