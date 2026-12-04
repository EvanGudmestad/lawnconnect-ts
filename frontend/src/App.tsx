import { useEffect } from "react";
import {
  Link,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useNavigationType,
} from "react-router";
import { Toaster } from "@/components/ui/toast";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { RequireAuth } from "./auth/RequireAuth";
import { useAuth } from "./auth/AuthContext";
import { useExpiredSession } from "./auth/useExpiredSession";
import { roles, type RoleName } from "../../src/permissions";
import { authClient } from "./lib/authClient";

import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { NotFoundPage } from "./pages/NotFoundPage";
import { LandingPage } from "./pages/LandingPage";
import { ProviderEditPage } from "./pages/ProviderEditPage";
import { ProviderListPage } from "./pages/ProviderListPage";
import { SignInPage } from "./pages/SignInPage";
import { SignUpPage } from "./pages/SignUpPage";
import { SearchPage } from "./pages/SearchPage";
import { HowItWorksPage } from "./pages/HowItWorksPage";
import { WelcomePage } from "./pages/WelcomePage";

function SearchRoute() {
  const navigate = useNavigate();
  const handleExpired = useExpiredSession();
  return (
    <SearchPage
      onSelect={(id) => navigate(`/edit/${id}`)}
      onUnauthorized={handleExpired}
    />
  );
}

// A new page starts at the top, like a normal link would. Back and Forward
// ("POP") keep the browser's own scroll position.
function useScrollToTopOnNewPage() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navigationType]);
}

// Every route, the landing page too, shares this header, footer and toaster.
function Layout() {
  useScrollToTopOnNewPage();
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:shadow-lg"
      >
        Skip to main content
      </a>
      <SiteHeader />
      {/* tabIndex -1 lets the skip link move focus here. */}
      <main
        id="main"
        tabIndex={-1}
        // At least one screen tall, so the footer starts below the fold and
        // does not jump down when a page finishes loading (no layout shift).
        className="flex min-h-dvh flex-1 flex-col outline-none"
      >
        <Outlet />
      </main>
      <SiteFooter />
      <Toaster />
    </div>
  );
}

function ListRoute() {
  const navigate = useNavigate();
  const auth = useAuth();
  const handleExpired = useExpiredSession();
  const role = auth.status === "signed-in" ? auth.user.role : undefined;
  const known = role !== undefined && role in roles;
  const canCreate =
    known &&
    authClient.admin.checkRolePermission({
      role: role as RoleName,
      permissions: { provider: ["create"] },
    });
  const canDelete =
    known &&
    authClient.admin.checkRolePermission({
      role: role as RoleName,
      permissions: { provider: ["delete"] },
    });
  return (
    <ProviderListPage
      onSelect={(id) => navigate(`/edit/${id}`)}
      onUnauthorized={handleExpired}
      canCreate={canCreate}
      canDelete={canDelete}
      notice={
        known ? (
          // People who can't add listings get one clear next step.
          !canCreate && (
            <Link
              to="/search"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 w-fit px-5 text-base",
              )}
            >
              Search by ZIP code
            </Link>
          )
        ) : (
          <p className="rounded-xl border bg-muted p-4 text-sm text-muted-foreground">
            Your account doesn&apos;t have a type yet, so you can look around
            but can&apos;t add listings.{" "}
            <Link
              to="/welcome"
              className="font-semibold text-primary underline underline-offset-4"
            >
              Choose your account type
            </Link>
          </p>
        )
      }
    />
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<LandingPage />} />
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="how-it-works" element={<HowItWorksPage />} />

        <Route element={<RequireAuth />}>
          <Route path="browse" element={<ListRoute />} />
          <Route path="edit/:id" element={<ProviderEditPage />} />
          <Route path="search" element={<SearchRoute />} />
          <Route path="welcome" element={<WelcomePage />} />
        </Route>

        <Route path="sign-in" element={<SignInPage />} />
        <Route path="sign-up" element={<SignUpPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
