import { Navigate } from "react-router";
import { SignupForm } from "@/components/signup-form";
import { useAuth } from "../auth/AuthContext";
import { Page } from "../components/Page";

export function SignUpPage() {
  const auth = useAuth();

  if (auth.status === "signed-in") {
    return <Navigate to="/browse" replace />;
  }

  return (
    <Page
      title="Create an account"
      description="Find a provider near you, or list your own lawn care business."
      width="narrow"
    >
      <SignupForm />
    </Page>
  );
}
