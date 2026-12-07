import { Link } from "react-router";
import { Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PhotoName } from "@/lib/photos";
import { Photo } from "./Photo";

type FeatureSplitProps = {
  id: string;
  heading: string;
  description: string;
  points: string[];
  photo: PhotoName;
  // Photo on the left instead of the right (on wide screens).
  reverse?: boolean;
  // An outline button: the page's primary action lives in the hero.
  action?: { text: string; url: string };
  footnote?: string;
};

// Words on one side, a photo on the other. On a phone the photo goes below.
export function FeatureSplit({
  id,
  heading,
  description,
  points,
  photo,
  reverse = false,
  action,
  footnote,
}: FeatureSplitProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:gap-16"
    >
      <div className={cn("flex flex-col gap-5", reverse && "md:order-2")}>
        <h2 id={headingId} className="text-3xl font-bold sm:text-4xl">
          {heading}
        </h2>
        <p className="text-lg text-muted-foreground">{description}</p>
        <ul className="flex flex-col gap-3">
          {points.map((point) => (
            <li key={point} className="flex gap-3">
              <Check
                className="mt-0.5 size-5 shrink-0 text-brand"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        {action && (
          <Link
            to={action.url}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 w-fit px-5 text-base",
            )}
          >
            {action.text}
          </Link>
        )}
        {footnote && (
          <p className="text-sm text-muted-foreground">{footnote}</p>
        )}
      </div>
      <Photo name={photo} sizes="(min-width: 768px) 34rem, 100vw" />
    </section>
  );
}
