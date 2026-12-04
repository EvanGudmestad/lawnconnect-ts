import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Feature = { icon: ReactNode; title: string; description: string };

type Feature43Props = {
  id?: string;
  heading: string;
  intro?: string;
  features: Feature[];
  // Numbered steps ("How it works") use an ordered list.
  ordered?: boolean;
  tone?: "muted" | "plain";
  // A quiet text link under the grid, never a second primary button.
  link?: { text: string; url: string };
};

// A heading and a grid of features or steps, each with an icon.
export function Feature43({
  id,
  heading,
  intro,
  features,
  ordered = false,
  tone = "muted",
  link,
}: Feature43Props) {
  const List = ordered ? "ol" : "ul";
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(tone === "muted" && "border-y bg-muted")}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-16 sm:px-6">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 id={headingId} className="text-3xl font-bold sm:text-4xl">
            {heading}
          </h2>
          {intro && <p className="text-lg text-muted-foreground">{intro}</p>}
        </div>
        <List className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <li key={feature.title} className="flex flex-col gap-2">
              <span
                aria-hidden="true"
                className="mb-2 flex size-11 items-center justify-center rounded-full bg-brand text-brand-foreground"
              >
                {feature.icon}
              </span>
              <h3 className="text-xl font-bold">
                {ordered && (
                  <span className="text-muted-foreground">{i + 1}. </span>
                )}
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </li>
          ))}
        </List>
        {link && (
          <Link
            to={link.url}
            className="inline-flex min-h-10 w-fit items-center gap-1.5 rounded-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            {link.text}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}
