// Where each kind of person goes, so every page sends them to the same place.

// The two kinds of account someone can make for themselves. The names match
// the server's roles: a "customer" is a business or home that needs lawn care.
export type AccountType = "customer" | "provider";

export function accountTypeFrom(value: string | null): AccountType {
  return value === "provider" ? "provider" : "customer";
}

// A 5-digit US ZIP code, or undefined.
export function cleanZip(value: string | null | undefined): string | undefined {
  const zip = value?.trim() ?? "";
  return /^\d{5}$/.test(zip) ? zip : undefined;
}

export function signUpPath(type: AccountType, zip?: string): string {
  return `/sign-up?role=${type}${zip ? `&zip=${zip}` : ""}`;
}

// The first page after signing in, by role. Someone with no role yet answers
// the one-question step first.
export function homeFor(role: string | undefined, zip?: string): string {
  if (role === "provider" || role === "admin") return "/browse";
  if (role === "customer") return zip ? `/search?q=${zip}` : "/search";
  return "/welcome";
}

// The server's roles (src/permissions.ts). A copy, so the site does not
// bundle server code. A new Google account has no role from this list yet.
const knownRoles = { customer: true, provider: true, admin: true } as const;
export type KnownRole = keyof typeof knownRoles;

// Object.hasOwn, not `in`, so a value like "toString" does not count.
export function isKnownRole(role: string | undefined): role is KnownRole {
  return role !== undefined && Object.hasOwn(knownRoles, role);
}

// The "earn" button. Only providers and admins can list a crew, so a signed-in
// customer gets a button they can use instead.
export function providerAction(
  signedIn: boolean,
  role: string | undefined,
): { text: string; url: string } {
  if (!signedIn) return { text: "Sign up to mow", url: signUpPath("provider") };
  if (role === "provider" || role === "admin") {
    return { text: "List your crew", url: "/browse" };
  }
  if (role === "customer") return { text: "Find a crew", url: "/search" };
  return { text: "Choose your account type", url: "/welcome" };
}

// Only follow "next" links that stay on this site. "//evil.example",
// "/\evil.example" and "/<tab>/evil.example" look like paths but lead to other
// sites, so anything with a control character is refused too.
export function safeNext(value: string | null): string | undefined {
  if (!value || !value.startsWith("/")) return undefined;
  if (value.startsWith("//") || value.startsWith("/\\")) return undefined;
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(value)) return undefined;
  if (
    new URL(value, window.location.origin).origin !== window.location.origin
  ) {
    return undefined;
  }
  return value;
}
