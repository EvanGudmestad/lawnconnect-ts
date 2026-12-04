import { useState } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router";
import { Button } from "@/components/ui/button";
import { PageMeta } from "@/components/PageMeta";
import { Page } from "@/components/Page";
import {
  accountTypeFrom,
  homeFor,
  isKnownRole,
  safeNext,
  type AccountType,
} from "@/lib/destinations";
import { friendlyError } from "@/lib/friendlyError";
import { cn } from "@/lib/utils";
import { ApiError } from "../api";
import { useAuth } from "../auth/AuthContext";
import { authClient } from "../lib/authClient";

const choices: { value: AccountType; label: string; hint: string }[] = [
  {
    value: "customer",
    label: "I need lawn care",
    hint: "For a business or a home.",
  },
  {
    value: "provider",
    label: "I do lawn care",
    hint: "I run a crew, or I work on my own.",
  },
];

async function chooseRole(role: AccountType): Promise<void> {
  const res = await fetch("/users/me/role", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role }),
  });
  if (!res.ok) throw new ApiError(res.status, "Could not save the role");
}

// After Google sign-in. Google can't tell us which kind of account someone
// wants, so a new account answers one question here. Anyone who already has
// a role passes straight through to where they were going.
export function WelcomePage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get("next"));
  const asParam = params.get("as");
  const [choice, setChoice] = useState<AccountType>(accountTypeFrom(asParam));
  // Keep going to "next" unless the person picked the other kind of account
  // than the sign-up page they came from. Then use that kind's first page.
  const destination = (role: string) =>
    next && (!asParam || asParam === role) ? next : homeFor(role);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (auth.status === "signed-in" && isKnownRole(auth.user.role)) {
    return <Navigate to={destination(auth.user.role)} replace />;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await chooseRole(choice);
      // Ask for the session again so the header and pages see the new role.
      await authClient.getSession({ query: { disableCookieCache: true } });
      authClient.$store.notify("$sessionSignal");
      navigate(destination(choice), { replace: true });
    } catch (err) {
      setError(
        err instanceof ApiError && err.status === 409
          ? "Your account already has a type. Try signing in again."
          : friendlyError(err),
      );
      setSaving(false);
    }
  }

  return (
    <Page
      title="One last question"
      description="This decides what you see first. To change it later, ask an admin."
      width="narrow"
    >
      <PageMeta
        title="Finish signing up"
        description="Tell us whether you need lawn care or do lawn care, so we can show you the right pages."
      />
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 font-heading text-2xl font-bold">
            Which are you?
          </legend>
          {choices.map((c) => (
            <label
              key={c.value}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-2xl border bg-card p-4 has-checked:border-primary has-checked:ring-2 has-checked:ring-primary",
              )}
            >
              <input
                type="radio"
                name="account-type"
                value={c.value}
                checked={choice === c.value}
                onChange={() => setChoice(c.value)}
                className="mt-1 size-4"
              />
              <span className="flex flex-col">
                <span className="font-semibold">{c.label}</span>
                <span className="text-sm text-muted-foreground">{c.hint}</span>
              </span>
            </label>
          ))}
        </fieldset>
        {error && (
          <p role="alert" className="text-sm font-medium text-destructive">
            {error}
          </p>
        )}
        <Button
          type="submit"
          size="lg"
          className="h-12 text-base"
          disabled={saving}
        >
          {saving ? "Saving…" : "Finish signing up"}
        </Button>
      </form>
    </Page>
  );
}
