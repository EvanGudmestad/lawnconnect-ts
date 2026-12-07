import { ApiError } from "../api";

// The API's messages are written for developers (and the tests check them),
// for example "Your role may not provider:create". This turns any failure into
// words a customer can act on, without changing what the API sends.
export function friendlyError(err: unknown): string {
  if (!(err instanceof ApiError)) {
    return "We couldn't connect. Check your internet and try again.";
  }
  if (err.status === 401) return "Please sign in again.";
  if (err.status === 403) {
    return "Your account can't make that change. Only the person who made a listing can edit it.";
  }
  if (err.status === 404) {
    return "We couldn't find that listing. It may have been deleted.";
  }
  if (err.status === 400) return "Some details need fixing. Check the form.";
  return "Something went wrong on our end. Try again in a minute.";
}

// better-auth error codes, in plain words.
const authMessages: Record<string, string> = {
  USER_ALREADY_EXISTS: "That email already has an account. Sign in instead.",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL:
    "That email already has an account. Sign in instead.",
  INVALID_EMAIL_OR_PASSWORD: "That email and password don't match. Try again.",
  INVALID_EMAIL: "Enter an email address like name@example.com.",
  PASSWORD_TOO_SHORT: "Use at least 8 characters.",
};

export function friendlyAuthError(
  error: { code?: string; message?: string },
  fallback: string,
): string {
  return (error.code && authMessages[error.code]) || fallback;
}
