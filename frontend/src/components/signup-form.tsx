import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Link } from "react-router";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { AccountType } from "@/lib/destinations";
import { friendlyAuthError } from "@/lib/friendlyError";
import { authClient } from "../lib/authClient";

const signUpSchema = z
  .object({
    name: z.string().trim().min(1, "Enter your name."),
    email: z.email("Enter an email address like name@example.com."),
    password: z.string().min(8, "Use at least 8 characters."),
    confirmPassword: z.string().min(1, "Type your password again."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "The passwords don't match.",
  });
type SignUpValues = z.infer<typeof signUpSchema>;

type SignupFormProps = {
  accountType: AccountType;
  submitLabel: string;
  // Where Google should send someone after the "Which are you?" step.
  next: string;
};

export function SignupForm({
  accountType,
  submitLabel,
  next,
}: SignupFormProps) {
  const form = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  async function onValid(values: SignUpValues) {
    // accountType is ours, not better-auth's, so its types don't list it.
    // The server's sign-up hook (src/auth.ts) reads it to set the new
    // account's role. A variable rather than an inline object lets it through.
    const body = {
      name: values.name,
      email: values.email,
      password: values.password,
      accountType,
    };
    const { error } = await authClient.signUp.email(body);
    if (error) {
      form.setError("root.server", {
        message: friendlyAuthError(
          error,
          "We couldn't create your account. Please try again.",
        ),
      });
    }
    // On success the new account is signed in. The page around this form sees
    // the session arrive and sends the person on their way.
  }

  async function onGoogle() {
    // Google can't carry the account type, so new Google accounts answer one
    // question on /welcome. Returning accounts pass straight through it.
    const welcome = `${window.location.origin}/welcome?as=${accountType}&next=${encodeURIComponent(next)}`;
    await authClient.signIn.social({
      provider: "google",
      callbackURL: welcome,
      newUserCallbackURL: welcome,
      errorCallbackURL: `${window.location.origin}/sign-up?role=${accountType}`,
    });
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={form.handleSubmit(onValid)} noValidate>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="name">Your name</FieldLabel>
                  <Input
                    {...field}
                    id="name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    {...field}
                    id="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldDescription>
                    You&apos;ll use it to sign in. We won&apos;t share it.
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <Input
                    {...field}
                    id="password"
                    type="password"
                    autoComplete="new-password"
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldDescription>At least 8 characters.</FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="confirmPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="confirm-password">
                    Type your password again
                  </FieldLabel>
                  <Input
                    {...field}
                    id="confirm-password"
                    type="password"
                    autoComplete="new-password"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            {form.formState.errors.root?.server?.message && (
              <FieldError>
                {form.formState.errors.root.server.message}
              </FieldError>
            )}
            <Field>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting
                  ? "Creating your account…"
                  : submitLabel}
              </Button>
              <Button variant="outline" type="button" onClick={onGoogle}>
                Continue with Google
              </Button>
              <FieldDescription className="text-center">
                Already have an account? <Link to="/sign-in">Sign in</Link>
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
