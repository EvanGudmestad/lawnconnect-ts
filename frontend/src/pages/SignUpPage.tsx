import { Link, Navigate, useSearchParams } from "react-router";
import { SignupForm } from "@/components/signup-form";
import { PageMeta } from "@/components/PageMeta";
import { Photo } from "@/components/Photo";
import {
  accountTypeFrom,
  cleanZip,
  homeFor,
  signUpPath,
  type AccountType,
} from "@/lib/destinations";
import { cn } from "@/lib/utils";
import { useAuth } from "../auth/AuthContext";

// One page, two kinds of account: /sign-up?role=customer (the default) and
// /sign-up?role=provider. The copy, photo and button change with the role.
const copy = {
  customer: {
    metaTitle: "Sign up to find a lawn crew",
    metaDescription:
      "Make a free account to find lawn care crews near your business or home.",
    title: (zip?: string) =>
      zip ? `Find a crew in ${zip}` : "Find a crew near you",
    lead: "Free account. It's quick to make.",
    submit: "Create my account",
    photo: "office",
  },
  provider: {
    metaTitle: "Sign up to list your lawn crew",
    metaDescription:
      "List your lawn care crew for free. Pick the ZIP codes you serve and let customers near you find you.",
    title: () => "Sign up to mow",
    lead: "List your crew for free. It's quick to set up.",
    submit: "Create my provider account",
    photo: "crew",
  },
} as const;

// Not tabs: each choice is its own address, so it is a pair of links.
function AccountTypeSwitch({
  current,
  zip,
}: {
  current: AccountType;
  zip?: string;
}) {
  const option = (type: AccountType, label: string) => (
    <Link
      to={signUpPath(type, type === "customer" ? zip : undefined)}
      replace
      aria-current={current === type ? "page" : undefined}
      className={cn(
        "inline-flex min-h-10 flex-1 items-center justify-center rounded-lg px-3 text-sm font-semibold",
        current === type
          ? "bg-card text-foreground shadow-sm ring-1 ring-input"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {label}
    </Link>
  );
  return (
    <nav
      aria-label="Account type"
      className="flex w-full gap-1 rounded-xl bg-muted p-1"
    >
      {option("customer", "Get lawn care")}
      {option("provider", "Earn as a provider")}
    </nav>
  );
}

export function SignUpPage() {
  const auth = useAuth();
  const [params] = useSearchParams();
  const accountType = accountTypeFrom(params.get("role"));
  const zip =
    accountType === "customer" ? cleanZip(params.get("zip")) : undefined;
  const text = copy[accountType];
  // Where this person lands once their account exists.
  const next = homeFor(accountType, zip);

  if (auth.status === "signed-in") {
    return (
      <Navigate
        to={
          auth.user.role === accountType ? next : homeFor(auth.user.role, zip)
        }
        replace
      />
    );
  }

  return (
    <>
      <PageMeta title={text.metaTitle} description={text.metaDescription} />
      <div className="mx-auto grid w-full max-w-5xl items-start gap-10 px-4 py-10 sm:px-6 sm:py-12 md:grid-cols-[minmax(0,28rem)_1fr]">
        <div className="flex flex-col gap-6">
          <AccountTypeSwitch current={accountType} zip={zip} />
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl leading-tight font-bold sm:text-5xl">
              {text.title(zip)}
            </h1>
            <p className="text-base text-muted-foreground">{text.lead}</p>
          </div>
          <SignupForm
            key={accountType}
            accountType={accountType}
            submitLabel={text.submit}
            next={next}
          />
        </div>
        {/* Decorative: the words beside it say everything. Hidden on phones;
            lazy, so a hidden photo is never downloaded. */}
        <div className="hidden md:block md:pt-16">
          <Photo
            name={text.photo}
            alt=""
            sizes="(min-width: 768px) 30rem, 1px"
          />
        </div>
      </div>
    </>
  );
}
