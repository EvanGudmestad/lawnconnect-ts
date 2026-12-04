import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CtaLink = { text: string; url: string };

type Cta10Props = {
  heading: string;
  description: string;
  buttons: { primary: CtaLink; secondary?: CtaLink };
};

// A closing call to action on the moss green panel.
export function Cta10({ heading, description, buttons }: Cta10Props) {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
      <div className="flex flex-col gap-8 rounded-3xl bg-brand p-8 text-brand-foreground md:p-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-bold sm:text-4xl">{heading}</h2>
          <p className="max-w-xl text-lg">{description}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link
            to={buttons.primary.url}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 bg-background px-5 text-base text-foreground hover:bg-card focus-visible:ring-brand-foreground",
            )}
          >
            {buttons.primary.text}
          </Link>
          {buttons.secondary && (
            <Link
              to={buttons.secondary.url}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 border-brand-foreground bg-transparent px-5 text-base text-brand-foreground hover:bg-brand-foreground/10 hover:text-brand-foreground focus-visible:border-brand-foreground focus-visible:ring-brand-foreground",
              )}
            >
              {buttons.secondary.text}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
