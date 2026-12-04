import { Link } from "react-router";
import {
  ArrowRight,
  ClipboardList,
  Mail,
  MapPin,
  MessageCircle,
  UserPlus,
  UserRoundPlus,
} from "lucide-react";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Faq } from "@/components/Faq";
import { PageMeta } from "@/components/PageMeta";
import { providerAction, signUpPath } from "@/lib/destinations";
import { cn } from "@/lib/utils";
import { useAuth } from "../auth/AuthContext";
import { faqItems } from "../content/faq";

type Step = { icon: ReactNode; title: string; text: string };

function Steps({
  id,
  heading,
  intro,
  steps,
  children,
}: {
  id: string;
  heading: string;
  intro: string;
  steps: Step[];
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="flex flex-col gap-6 rounded-3xl border bg-card p-6 sm:p-8"
    >
      <div className="flex flex-col gap-2">
        <h2 id={id} className="text-3xl font-bold">
          {heading}
        </h2>
        <p className="text-muted-foreground">{intro}</p>
      </div>
      <ol className="flex flex-col gap-5">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-4">
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground"
            >
              {step.icon}
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-bold">
                <span className="text-muted-foreground">{i + 1}. </span>
                {step.title}
              </h3>
              <p className="text-muted-foreground">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      {children}
    </section>
  );
}

export function HowItWorksPage() {
  const auth = useAuth();
  const signedIn = auth.status === "signed-in";
  const earn = providerAction(
    signedIn,
    auth.status === "signed-in" ? auth.user.role : undefined,
  );

  return (
    <>
      <PageMeta
        title="How it works"
        description="See how LawnConnect works: find a local lawn crew in three steps, or list your own crew for free."
      />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex max-w-2xl flex-col gap-3">
          <h1 className="text-4xl leading-tight font-bold sm:text-5xl">
            How LawnConnect works
          </h1>
          <p className="text-lg text-muted-foreground">
            We help people who need lawn care find local crews. Here's how each
            side works.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <Steps
            id="get-lawn-care"
            heading="Getting lawn care"
            intro="For businesses and homes."
            steps={[
              {
                icon: <UserPlus className="size-5" />,
                title: "Make a free account",
                text: "Add your name and email. It's quick.",
              },
              {
                icon: <MapPin className="size-5" />,
                title: "Search your ZIP code",
                text: "See the crews that serve that area and what each one does.",
              },
              {
                icon: <Mail className="size-5" />,
                title: "Contact a crew",
                text: "Email the crew to ask about price and timing. You work with them directly.",
              },
            ]}
          >
            <Link
              to={signedIn ? "/search" : signUpPath("customer")}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 w-fit gap-2 px-5 text-base",
              )}
            >
              Find a crew
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Steps>
          <Steps
            id="earn-as-a-provider"
            heading="Earning as a provider"
            intro="For lawn care companies and people who work on their own."
            steps={[
              {
                icon: <UserRoundPlus className="size-5" />,
                title: "Sign up as a provider",
                text: "Make a free provider account.",
              },
              {
                icon: <ClipboardList className="size-5" />,
                title: "List your crew",
                text: "Add your crew's name, email, the ZIP codes you serve, and your services.",
              },
              {
                icon: <MessageCircle className="size-5" />,
                title: "Hear from customers",
                text: "Customers in your ZIP codes find your listing and email you.",
              },
            ]}
          >
            <Link
              to={earn.url}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 w-fit px-5 text-base",
              )}
            >
              {earn.text}
            </Link>
          </Steps>
        </div>
      </div>
      <div className="border-t bg-muted">
        <Faq heading="Common questions" items={faqItems} />
      </div>
    </>
  );
}
