import { roles, type RoleName } from "./permissions.js";

// The roles a person may pick for themselves when they join.
// "admin" is never on this list: only another admin can grant it.
export const selfServeRoles = [
  "customer",
  "provider",
] as const satisfies readonly RoleName[];
export type SelfServeRole = (typeof selfServeRoles)[number];

export function isSelfServeRole(value: unknown): value is SelfServeRole {
  return selfServeRoles.some((role) => role === value);
}

// True when the role is one of ours. Object.hasOwn, not `in`, so a value
// like "toString" does not count as a role.
export function isKnownRole(role: string | undefined): role is RoleName {
  return role !== undefined && Object.hasOwn(roles, role);
}

// Which role should a brand-new user get?
// Only the email sign-up form sends an accountType ("customer" or "provider").
// The body key is not "role" because better-auth refuses a "role" it did not set.
// Anything else (Google sign-in, an admin creating a user, a made-up value)
// gets undefined, which leaves the plugin's default in place.
export function roleForNewUser(
  path: string | undefined,
  body: unknown,
): SelfServeRole | undefined {
  if (path !== "/sign-up/email") return undefined;
  if (typeof body !== "object" || body === null) return undefined;
  const accountType = (body as Record<string, unknown>).accountType;
  return isSelfServeRole(accountType) ? accountType : undefined;
}
