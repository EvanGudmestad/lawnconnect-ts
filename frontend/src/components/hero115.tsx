import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { cleanZip, providerAction, signUpPath } from "@/lib/destinations";
import { useAuth } from "../auth/AuthContext";
import { Photo } from "./Photo";

type Panel = { tab: string; text: string; note: string };

type Hero115Props = {
  heading: string;
  // Printed after the heading in the accent style.
  highlight?: string;
  tablistLabel: string;
  customer: Panel & { zipLabel: string; cta: string };
  provider: Panel;
  caption?: { title: string; text: string };
};

type Tab = "customer" | "provider";

// The home page hero: one headline, then a choice between the two kinds of
// people we serve (like Ride / Drive on a ride-sharing site). Each tab shows
// a single action. On a phone the photo moves under the words.
// Pattern: Modern Web Guidance "tabs" (focusgroup for arrow keys, selection
// follows focus, panels hidden in the markup until chosen).
export function Hero115({
  heading,
  highlight,
  tablistLabel,
  customer,
  provider,
  caption,
}: Hero115Props) {
  const id = useId();
  const [selected, setSelected] = useState<Tab>("customer");
  const [zip, setZip] = useState("");
  const [zipError, setZipError] = useState<string | null>(null);
  const navigate = useNavigate();
  const auth = useAuth();
  const signedIn = auth.status === "signed-in";
  const earn = providerAction(
    signedIn,
    auth.status === "signed-in" ? auth.user.role : undefined,
  );

  const tabId = (tab: Tab) => `${id}-${tab}-tab`;
  const panelId = (tab: Tab) => `${id}-${tab}-panel`;

  function findCrews(e: React.FormEvent) {
    e.preventDefault();
    const typed = zip.trim();
    const clean = cleanZip(typed);
    if (typed !== "" && !clean) {
      setZipError("Enter a 5-digit ZIP code, like 63101.");
      return;
    }
    setZipError(null);
    // Searching needs an account. Signed-in people go straight to results.
    if (signedIn) navigate(clean ? `/search?q=${clean}` : "/search");
    else navigate(signUpPath("customer", clean));
  }

  const tabButton = (tab: Tab, label: string) => (
    <button
      type="button"
      role="tab"
      id={tabId(tab)}
      aria-controls={panelId(tab)}
      aria-selected={selected === tab}
      // Focus entering the group lands on the selected tab.
      {...(selected === tab ? { focusgroupstart: "" } : {})}
      onClick={() => setSelected(tab)}
      onFocus={() => setSelected(tab)}
      className="hero-tab relative min-h-11 flex-none px-1 text-base font-semibold text-muted-foreground hover:text-foreground aria-selected:text-foreground"
    >
      {label}
    </button>
  );

  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:grid-cols-2 lg:gap-16 lg:py-20">
      <div className="flex min-w-0 flex-col gap-7">
        <h1 className="text-5xl leading-[1.02] font-bold sm:text-6xl">
          {heading}
          {highlight && (
            <>
              {" "}
              <em className="font-medium text-primary">{highlight}</em>
            </>
          )}
        </h1>

        <div className="flex flex-col gap-5">
          <div
            role="tablist"
            aria-label={tablistLabel}
            {...{ focusgroup: "tablist nomemory" }}
            className="flex gap-6 overflow-x-auto border-b"
          >
            {tabButton("customer", customer.tab)}
            {tabButton("provider", provider.tab)}
          </div>

          <div>
            <div
              role="tabpanel"
              id={panelId("customer")}
              aria-labelledby={tabId("customer")}
              hidden={selected !== "customer"}
            >
              <div className="flex flex-col gap-4">
                <p className="max-w-[44ch] text-lg leading-relaxed text-muted-foreground">
                  {customer.text}
                </p>
                <form
                  onSubmit={findCrews}
                  noValidate
                  className="flex flex-wrap items-end gap-3"
                >
                  <div className="flex w-40 flex-col gap-1.5">
                    <label
                      htmlFor={`${id}-zip`}
                      className="text-sm font-medium"
                    >
                      {customer.zipLabel}
                    </label>
                    <Input
                      id={`${id}-zip`}
                      name="zip"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      inputMode="numeric"
                      autoComplete="postal-code"
                      maxLength={5}
                      aria-invalid={zipError ? true : undefined}
                      aria-describedby={
                        zipError ? `${id}-zip-error` : undefined
                      }
                      className="h-12 text-base"
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="h-12 gap-2 px-5 text-base"
                  >
                    {customer.cta}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </form>
                {zipError && (
                  <p
                    id={`${id}-zip-error`}
                    role="alert"
                    className="text-sm font-medium text-destructive"
                  >
                    {zipError}
                  </p>
                )}
                <p className="text-sm text-muted-foreground">{customer.note}</p>
              </div>
            </div>

            <div
              role="tabpanel"
              id={panelId("provider")}
              aria-labelledby={tabId("provider")}
              hidden={selected !== "provider"}
            >
              <div className="flex flex-col gap-4">
                <p className="max-w-[44ch] text-lg leading-relaxed text-muted-foreground">
                  {provider.text}
                </p>
                <Link
                  to={earn.url}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-12 w-fit gap-2 px-5 text-base",
                  )}
                >
                  {earn.text}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <p className="text-sm text-muted-foreground">{provider.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative">
        <Photo
          name="hero"
          priority
          sizes="(min-width: 1152px) 34rem, (min-width: 768px) 46vw, 100vw"
        />
        {caption && (
          <div className="absolute bottom-6 left-0 flex flex-col gap-0.5 rounded-2xl border bg-card px-5 py-3.5 shadow-lg sm:-left-6">
            <span className="font-heading text-lg font-bold">
              {caption.title}
            </span>
            <span className="text-sm text-muted-foreground">
              {caption.text}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
