import type { ReactNode } from "react";

type Feature = { icon: ReactNode; title: string; description: string };

type Feature43Props = {
  id?: string;
  heading: string;
  features: Feature[];
};

// A heading and a grid of features, each with an icon.
export function Feature43({ id, heading, features }: Feature43Props) {
  return (
    <section id={id} className="border-y bg-muted">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-16 sm:px-6">
        <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">{heading}</h2>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <li key={feature.title} className="flex flex-col gap-2">
              <span
                aria-hidden="true"
                className="mb-2 flex size-11 items-center justify-center rounded-full bg-brand text-brand-foreground"
              >
                {feature.icon}
              </span>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
