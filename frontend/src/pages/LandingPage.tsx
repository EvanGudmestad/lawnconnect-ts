import {
  BadgeCheck,
  ListChecks,
  Mail,
  MapPin,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { Cta10 } from "@/components/cta10";
import { Faq } from "@/components/Faq";
import { Feature43 } from "@/components/feature43";
import { FeatureSplit } from "@/components/FeatureSplit";
import { Hero115 } from "@/components/hero115";
import { PageMeta } from "@/components/PageMeta";
import { providerAction, signUpPath } from "@/lib/destinations";
import { useAuth } from "../auth/AuthContext";
import { faqItems } from "../content/faq";

// The page is a stack of blocks, ordered from "do it now" to "why it's good":
// action, how it works, trust, earning, business benefits, FAQ, closing action.
// Every word on the page is a prop you can change from here.
// Voice and tone: docs/voice-and-tone.md
export function LandingPage() {
  const auth = useAuth();
  const signedIn = auth.status === "signed-in";
  const findUrl = signedIn ? "/search" : signUpPath("customer");
  const earn = providerAction(
    signedIn,
    auth.status === "signed-in" ? auth.user.role : undefined,
  );

  return (
    <>
      <PageMeta description="Find lawn care crews that already work in your ZIP code, for your business or your home. Lawn care pros can list their crew for free." />
      <Hero115
        heading="Your lawn, handled"
        highlight="by a local crew."
        tablistLabel="What brings you here?"
        customer={{
          tab: "Get lawn care",
          text: "For businesses and homes. Enter your ZIP code to see crews that already work in your area.",
          zipLabel: "ZIP code",
          cta: "Find a crew",
          note: "Free to use. You'll make an account first.",
        }}
        provider={{
          tab: "Earn as a provider",
          text: "Run a lawn care business, or work on your own? List your crew and let customers near you find you.",
          note: "Free to list. It's quick.",
        }}
        caption={{
          title: "Mowing · Edging · Cleanup",
          text: "Crews list what they do.",
        }}
      />
      <Feature43
        id="how-it-works"
        heading="How it works"
        intro="Three steps from your ZIP code to a crew."
        ordered
        features={[
          {
            icon: <MapPin className="size-5" />,
            title: "Enter your ZIP code",
            description:
              "Tell us where the lawn is. It can be an office, a store, an apartment building or a home.",
          },
          {
            icon: <ListChecks className="size-5" />,
            title: "Compare local crews",
            description:
              "See each crew's services and the ZIP codes it covers, all in one list.",
          },
          {
            icon: <Mail className="size-5" />,
            title: "Contact a crew",
            description:
              "Every listing has an email address. Ask the crew about price and timing.",
          },
        ]}
        link={{ text: "Read the full guide", url: "/how-it-works" }}
      />
      <Feature43
        id="trust"
        heading="How listings work"
        tone="plain"
        features={[
          {
            icon: <ShieldCheck className="size-5" />,
            title: "Only crews that serve your area",
            description:
              "Crews list the ZIP codes they cover. Search a ZIP code and you see the crews that work there.",
          },
          {
            icon: <BadgeCheck className="size-5" />,
            title: "Only the owner can edit",
            description:
              "A listing can be changed only by the person who made it.",
          },
          {
            icon: <UserRound className="size-5" />,
            title: "You can see who posted it",
            description:
              "Listings made by members show the name of the person who added them.",
          },
        ]}
      />
      <div className="border-y bg-muted">
        <FeatureSplit
          id="earn"
          heading="Have a mower? Get more work."
          description="Customers search by ZIP code. List the areas you already work in, and they can find you."
          points={[
            "List your crew for free.",
            "Pick the ZIP codes you want to work in.",
            "Show your services, from mowing to leaf cleanup.",
            "Change your listing any time.",
          ]}
          photo="crew"
          action={{
            text: earn.text,
            url: earn.url,
          }}
        />
      </div>
      <FeatureSplit
        id="businesses"
        heading="Looking after more than one property?"
        description="One search covers every ZIP code you manage, from the office park to the storefront."
        points={[
          "Search by ZIP code, service or crew name.",
          "See every crew in one list.",
          "Talk to crews directly. There's no middleman.",
        ]}
        photo="office"
        reverse
        footnote="Just one yard? That works too."
      />
      <div className="border-t bg-muted">
        <Faq heading="Common questions" items={faqItems} />
      </div>
      <div className="bg-muted pb-4">
        <Cta10
          heading="Ready to find a crew?"
          description="Make a free account and see who works near you."
          buttons={{ primary: { text: "Find a crew", url: findUrl } }}
        />
      </div>
    </>
  );
}
