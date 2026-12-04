import { useLayoutEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { ChevronDown, Menu } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useAuth } from "../auth/AuthContext";
import { isKnownRole, signUpPath } from "@/lib/destinations";
import { authClient } from "../lib/authClient";

// Visitors pick their path at the very top, like Ride / Drive on a
// ride-sharing site: each link goes straight to the right sign-up.
const visitorLinks = [
  { to: signUpPath("customer"), label: "Get lawn care" },
  { to: signUpPath("provider"), label: "Earn as a provider" },
  { to: "/how-it-works", label: "How it works" },
];
// Searching and browsing need an account, so these show once signed in.
const memberLinks = [
  { to: "/search", label: "Find a crew" },
  { to: "/browse", label: "All crews" },
  { to: "/how-it-works", label: "How it works" },
];

const roleLabels: Record<string, string> = {
  customer: "Customer",
  provider: "Provider",
  admin: "Admin",
};

// Two links share /sign-up and differ by ?role=, so compare the query too.
function isCurrent(to: string, pathname: string, search: string): boolean {
  const [path, query] = to.split("?");
  if (path !== pathname) return false;
  if (!query) return true;
  const want = new URLSearchParams(query).get("role");
  const have = new URLSearchParams(search).get("role") ?? "customer";
  return want === have;
}

// The current page gets an underline as well as darker text, so it is not
// shown by color alone.
function linkClass(isActive: boolean) {
  return cn(
    "inline-flex min-h-10 w-full items-center rounded-lg px-3 text-sm font-medium decoration-2 underline-offset-[6px] transition-colors hover:bg-muted",
    isActive
      ? "text-foreground underline decoration-primary"
      : "text-muted-foreground hover:text-foreground",
  );
}

// One header for every page. The links live in one list. When they fit on
// the row, the list sits inline. When they do not (on a phone), the list
// becomes a native popover that the Menu button opens. We measure instead of
// using a fixed breakpoint, so a long name or a new link still fits.
export function SiteHeader() {
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const header = headerRef.current;
    const row = rowRef.current;
    const menu = menuRef.current;
    if (!header || !row || !menu) return;

    let collapsedWidth = 0;
    let frame = 0;

    function update() {
      if (!header || !row || !menu) return;
      const width = header.clientWidth;
      // While collapsed, only try the wide layout again once the header grows.
      if (collapsedWidth > 0 && width <= collapsedWidth) return;

      const wasOpen =
        menu.hasAttribute("popover") && menu.matches(":popover-open");
      // A list in the top layer is not part of the row, so take it out of
      // popover mode to measure the row with every link in it.
      menu.removeAttribute("popover");
      header.classList.add("is-wide", "is-measuring");
      const fits = row.scrollWidth <= row.clientWidth;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        header.classList.remove("is-measuring"),
      );

      if (fits) {
        collapsedWidth = 0;
        return;
      }
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      collapsedWidth = width;
      if (wasOpen) menu.showPopover();
    }

    update();
    // Watch the list too: its width changes when the web fonts swap in,
    // even though the header's width does not.
    const observer = new ResizeObserver(update);
    observer.observe(header);
    observer.observe(menu);
    let active = true;
    void document.fonts.ready.then(() => {
      if (!active) return;
      collapsedWidth = 0;
      update();
    });
    return () => {
      active = false;
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // The row changes width when someone signs in or out, so measure again.
  }, [auth.status]);

  function closeMenu() {
    const menu = menuRef.current;
    if (menu?.hasAttribute("popover") && menu.matches(":popover-open")) {
      menu.hidePopover();
    }
  }

  async function handleSignOut() {
    await authClient.signOut();
    navigate("/sign-in");
  }

  return (
    <header ref={headerRef} className="site-header border-b bg-background">
      <div
        ref={rowRef}
        className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:gap-3 sm:px-6 [&>*]:shrink-0 [&>*]:whitespace-nowrap"
      >
        <Link
          to="/"
          className="flex min-h-10 items-center gap-2 rounded-lg font-heading text-lg font-bold sm:gap-2.5 sm:text-xl"
        >
          <img
            src="/lawnconnect-mark.svg"
            alt=""
            width={32}
            height={32}
            className="size-8"
          />
          LawnConnect
        </Link>

        <nav aria-label="Main" className="ml-auto flex items-center">
          <button
            type="button"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "menu-button h-10 gap-2 px-3",
            )}
            popoverTarget="site-menu"
            aria-controls="site-menu"
          >
            <Menu aria-hidden="true" />
            Menu
          </button>
          <ul id="site-menu" ref={menuRef} className="site-menu">
            {auth.status !== "loading" &&
              (auth.status === "signed-in" ? memberLinks : visitorLinks).map(
                (link) => {
                  const current = isCurrent(
                    link.to,
                    location.pathname,
                    location.search,
                  );
                  return (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        aria-current={current ? "page" : undefined}
                        className={linkClass(current)}
                        onClick={closeMenu}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                },
              )}
            {auth.status === "signed-out" && (
              <li>
                {/* Outline, not filled: each page's own action is the one
                    primary button on screen. */}
                <Link
                  to="/sign-in"
                  onClick={closeMenu}
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-10 w-full px-4",
                  )}
                >
                  Sign in
                </Link>
              </li>
            )}
          </ul>
        </nav>

        {auth.status === "signed-in" && (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  className="h-10 gap-2 bg-card pr-1.5 pl-1.5 sm:pr-3"
                />
              }
            >
              <Avatar className="size-7">
                <AvatarFallback className="bg-secondary text-secondary-foreground">
                  {auth.user.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {/* On a phone only the initial shows; screen readers still hear the name. */}
              <span className="sr-only sm:not-sr-only">
                {auth.user.name}{" "}
                <span className="text-muted-foreground">
                  {isKnownRole(auth.user.role)
                    ? `(${roleLabels[auth.user.role]})`
                    : "(no account type yet)"}
                </span>
              </span>
              <ChevronDown aria-hidden="true" className="hidden sm:block" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                <DropdownMenuLabel>{auth.user.email}</DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleSignOut}>
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
}
