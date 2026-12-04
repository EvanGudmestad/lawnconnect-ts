import { Link } from "react-router";
import { signUpPath } from "@/lib/destinations";
import { useAuth } from "../auth/AuthContext";

// Searching and browsing need an account, so those links only show once
// someone is signed in (the same rule as the header).
const visitorLinks = [
  { to: "/", label: "Home" },
  { to: signUpPath("customer"), label: "Get lawn care" },
  { to: signUpPath("provider"), label: "Earn as a provider" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/sign-in", label: "Sign in" },
];
const memberLinks = [
  { to: "/", label: "Home" },
  { to: "/search", label: "Find a crew" },
  { to: "/browse", label: "All crews" },
  { to: "/how-it-works", label: "How it works" },
];

// One footer for every page. It sits on the dark ink color, so its links and
// focus outline use the light inverse colors instead of the page ones.
export function SiteFooter() {
  const auth = useAuth();
  const footerLinks = auth.status === "signed-in" ? memberLinks : visitorLinks;
  return (
    <footer className="bg-inverse text-inverse-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[2fr_1fr]">
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-2.5 font-heading text-xl font-bold">
            <img
              src="/lawnconnect-mark.svg"
              alt=""
              width={32}
              height={32}
              loading="lazy"
              className="size-8"
            />
            LawnConnect
          </p>
          <p className="max-w-sm text-sm">
            Local lawn crews for the businesses and homes that need them.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-col gap-1 text-sm">
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="inline-flex min-h-8 items-center rounded-sm text-inverse-link underline-offset-4 hover:underline focus-visible:outline-inverse-link"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-inverse-foreground/20">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs sm:px-6">
          © 2026 LawnConnect. A classroom project: listings are for practice.
        </p>
      </div>
    </footer>
  );
}
