type Testimonial = { name: string; role: string; content: string };

type Testimonial9Props = {
  heading: string;
  description?: string;
  testimonials: Testimonial[];
};

// A heading and a row of short quotes.
export function Testimonial9({
  heading,
  description,
  testimonials,
}: Testimonial9Props) {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-16 sm:px-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold sm:text-4xl">{heading}</h2>
        {description && <p className="text-muted-foreground">{description}</p>}
      </div>
      <ul className="grid gap-5 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <li key={i}>
            <figure className="flex h-full flex-col justify-between gap-5 rounded-2xl border bg-card p-6 shadow-sm">
              <blockquote className="font-heading text-lg leading-snug">
                <p>“{t.content}”</p>
              </blockquote>
              <figcaption className="flex items-center gap-3 text-sm">
                <span
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center rounded-full bg-secondary font-semibold text-secondary-foreground"
                >
                  {t.name.charAt(0)}
                </span>
                <span className="flex flex-col">
                  <span className="font-semibold">{t.name}</span>
                  <span className="text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
