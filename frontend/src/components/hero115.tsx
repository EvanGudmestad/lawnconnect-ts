import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type HeroLink = { text: string; url: string };

type Hero115Props = {
  eyebrow?: string;
  heading: string;
  // Printed after the heading in the accent style, e.g. "handled."
  highlight?: string;
  description: string;
  buttons: { primary: HeroLink; secondary?: HeroLink };
  // width and height stop the page from jumping while the photo loads.
  image: {
    src: string;
    srcSet?: string;
    sizes?: string;
    alt: string;
    width: number;
    height: number;
  };
  caption?: { title: string; text: string };
  byline?: string;
};

// The landing page hero: words on the left, the photo on the right.
// On a phone the photo moves under the words.
export function Hero115({
  eyebrow,
  heading,
  highlight,
  description,
  buttons,
  image,
  caption,
  byline,
}: Hero115Props) {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:grid-cols-2 lg:gap-16 lg:py-20">
      <div className="flex flex-col gap-6">
        {eyebrow && <p className="font-semibold text-brand">{eyebrow}</p>}
        <h1 className="text-5xl leading-[1.02] font-bold sm:text-6xl">
          {heading}
          {highlight && (
            <>
              {" "}
              <em className="font-medium text-primary">{highlight}</em>
            </>
          )}
        </h1>
        <p className="max-w-[44ch] text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to={buttons.primary.url}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 gap-2 px-5 text-base",
            )}
          >
            {buttons.primary.text}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          {buttons.secondary && (
            <Link
              to={buttons.secondary.url}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 px-5 text-base",
              )}
            >
              {buttons.secondary.text}
            </Link>
          )}
        </div>
        {byline && <p className="text-sm text-muted-foreground">{byline}</p>}
      </div>

      <div className="relative">
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes={image.sizes}
          alt={image.alt}
          width={image.width}
          height={image.height}
          // The photo is the largest thing on the first screen, so fetch it first.
          fetchPriority="high"
          className="aspect-4/5 max-h-[34rem] w-full rounded-t-[12rem] rounded-b-2xl bg-muted object-cover"
        />
        {caption && (
          <div className="absolute bottom-8 left-0 flex flex-col gap-0.5 rounded-2xl border bg-card px-5 py-3.5 shadow-lg sm:-left-6">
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
