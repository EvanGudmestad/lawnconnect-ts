import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "./AuthContext";

export function RequireAuth() {
  const auth = useAuth();
  const location = useLocation();

  if (auth.status === "loading") {
    return (
      <p
        role="status"
        className="mx-auto w-full max-w-6xl px-4 py-12 text-sm text-muted-foreground sm:px-6"
      >
        Checking your sign-in…
      </p>
    );
  }
  if (auth.status === "signed-out") {
    return (
      <Navigate to="/sign-in" replace state={{ from: location.pathname }} />
    );
  }
  return <Outlet />;
}
