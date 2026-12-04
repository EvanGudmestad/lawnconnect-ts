import {
  CalendarDays,
  Clock,
  CreditCard,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Cta10 } from "@/components/cta10";
import { Feature43 } from "@/components/feature43";
import { Hero115 } from "@/components/hero115";
import { Testimonial9 } from "@/components/testimonial9";

const heroPhoto =
  "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&q=80&w=960&h=1200";

// The page is a stack of blocks. Each block is a file in src/components that you own,
// and every word on the page is a prop you can change from here.
// The shared header and footer come from the Layout in App.tsx.
export function LandingPage() {
  return (
    <>
      <Hero115
        eyebrow="For homeowners, renters and small businesses"
        heading="Your lawn,"
        highlight="handled."
        description="Connect with local lawn care providers who serve your ZIP code. Compare services, pick a provider and get your weekend back."
        buttons={{
          primary: { text: "Find a provider", url: "/browse" },
          secondary: { text: "List your business", url: "/sign-up" },
        }}
        image={{
          src: heroPhoto,
          srcSet: [480, 960, 1440]
            .map(
              (w) =>
                `${heroPhoto.replace("w=960&h=1200", `w=${w}&h=${w * 1.25}`)} ${w}w`,
            )
            .join(", "),
          sizes: "(min-width: 768px) 34rem, 100vw",
          alt: "A freshly mowed lawn",
          width: 960,
          height: 1200,
        }}
        caption={{
          title: "Mowing · Edging · Cleanup",
          text: "Pick what you need and when.",
        }}
        byline="Sample listings only: this is a classroom project"
      />
      <Feature43
        id="how-it-works"
        heading="Lawn care without the phone tag"
        features={[
          {
            icon: <MapPin className="size-5" />,
            title: "Local to your ZIP",
            description:
              "Providers list the ZIP codes they serve, so every result can actually reach you.",
          },
          {
            icon: <Clock className="size-5" />,
            title: "Book in minutes",
            description:
              "Pick a service and a provider. No quotes by voicemail.",
          },
          {
            icon: <CalendarDays className="size-5" />,
            title: "You choose the day",
            description:
              "Mowing, edging, trimming, cleanup. Pick what you need and when.",
          },
          {
            icon: <ShieldCheck className="size-5" />,
            title: "Listed by real providers",
            description:
              "Every listing shows who created it, and only that person can change it.",
          },
          {
            icon: <CreditCard className="size-5" />,
            title: "Pay in the app",
            description: "One place for the booking and the payment.",
          },
          {
            icon: <Star className="size-5" />,
            title: "Honest feedback",
            description: "Customers rate the work after the job is done.",
          },
        ]}
      />
      <Testimonial9
        heading="What neighbors say"
        description="Sample quotes for the demo."
        testimonials={[
          {
            name: "Sample Customer",
            role: "Homeowner",
            content:
              "I typed my ZIP code and had three providers in under a minute.",
          },
          {
            name: "Sample Provider",
            role: "Lawn care owner",
            content:
              "My listing shows exactly the ZIP codes I serve, so I get fewer wrong-area calls.",
          },
          {
            name: "Sample Customer",
            role: "Renter",
            content: "Finding someone for edging used to take a week of texts.",
          },
        ]}
      />
      <Cta10
        heading="Ready to get your Saturday back?"
        description="Browse providers near you, or list your own lawn care business."
        buttons={{
          primary: { text: "Find a provider", url: "/browse" },
          secondary: { text: "List your business", url: "/sign-up" },
        }}
      />
    </>
  );
}
