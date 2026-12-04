import { Link } from "react-router";
import { useAuth } from "../auth/AuthContext";

// Providers and Find a provider need an account, so they only show once
// someone is signed in (the same rule as the header).
const publicLinks = [{ to: "/", label: "Home" }];
const memberLinks = [
  { to: "/browse", label: "Providers" },
  { to: "/search", label: "Find a provider" },
];
const signUpLink = { to: "/sign-up", label: "List your business" };

// One footer for every page. It sits on the dark ink color, so its links and
// focus outline use the light inverse colors instead of the page ones.
export function SiteFooter() {
  const auth = useAuth();
  const footerLinks =
    auth.status === "signed-in"
      ? [...publicLinks, ...memberLinks]
      : [...publicLinks, signUpLink];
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
            Connecting lawn care providers with the people who need them.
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
          © 2026 LawnConnect. A classroom project.
        </p>
      </div>
    </footer>
  );
}
