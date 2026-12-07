import { Navigate, useLocation, useSearchParams } from "react-router";
import { LoginForm } from "@/components/login-form";
import { useAuth } from "../auth/AuthContext";
import { Page } from "../components/Page";
import { PageMeta } from "../components/PageMeta";
import { homeFor, safeNext } from "../lib/destinations";

function describeProblem(code: string | null): string | null {
  if (code === null) return null;
  if (code === "account_not_linked") {
    return "That Google email already has a password account. Sign in with your email and password instead.";
  }
  return "Sign-in didn't work. Please try again.";
}

export function SignInPage() {
  const auth = useAuth();
  const location = useLocation();
  const [params] = useSearchParams();

  // The page someone tried to open before we asked them to sign in.
  const from = safeNext(
    typeof location.state === "object" &&
      location.state !== null &&
      "from" in location.state &&
      typeof location.state.from === "string"
      ? location.state.from
      : null,
  );

  if (auth.status === "signed-in") {
    return <Navigate to={from ?? homeFor(auth.user.role)} replace />;
  }

  return (
    <Page
      title="Welcome back"
      description="Sign in to find crews or manage your listing."
      width="narrow"
    >
      <PageMeta
        title="Sign in"
        description="Sign in to LawnConnect to find lawn care crews or manage your crew's listing."
      />
      <LoginForm problem={describeProblem(params.get("error"))} next={from} />
    </Page>
  );
}
