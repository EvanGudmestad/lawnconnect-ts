import { cn } from "cn";

import { Button } from "@/components/ui/button";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Link } from "react-router";
import { z } from "zod";
import { friendlyAuthError } from "@/lib/friendlyError";
import { authClient } from "../lib/authClient";

import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const signInSchema = z.object({
  email: z.email("Enter an email address like name@example.com."),
  password: z.string().min(1, "Enter your password."),
});
type SignInValues = z.infer<typeof signInSchema>;

export function LoginForm({
  className,
  problem,
  next,
  ...props
}: React.ComponentProps<"div"> & {
  problem?: string | null;
  // Where to go after a Google sign-in (through the one-question step).
  next?: string;
}) {
  const form = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onValid(values: SignInValues) {
    const { error } = await authClient.signIn.email(values);
    if (error) {
      form.setError("root.server", {
        message: friendlyAuthError(
          error,
          "We couldn't sign you in. Please try again.",
        ),
      });
    }
    // On success there is nothing more to do here. When the session arrives, the
    // page around this form sees a signed-in person and sends them on their way.
  }

  async function onGoogle() {
    await authClient.signIn.social({
      provider: "google",
      // New Google accounts answer one question there; others pass through.
      callbackURL: `${window.location.origin}/welcome${next ? `?next=${encodeURIComponent(next)}` : ""}`,
      errorCallbackURL: `${window.location.origin}/sign-in`,
    });
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardContent>
          {problem && (
            <p
              role="alert"
              className="mb-4 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
            >
              {problem}
            </p>
          )}
          <form onSubmit={form.handleSubmit(onValid)} noValidate>
            <FieldGroup>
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
                      autoComplete="current-password"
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
                  {form.formState.isSubmitting ? "Signing in…" : "Sign in"}
                </Button>
                <Button variant="outline" type="button" onClick={onGoogle}>
                  Continue with Google
                </Button>
                <FieldDescription className="text-center">
                  New here? <Link to="/sign-up">Create an account</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
