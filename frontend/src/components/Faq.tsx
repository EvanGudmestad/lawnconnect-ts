import { ChevronRight } from "lucide-react";

export type FaqItem = { question: string; answer: string };

type FaqProps = {
  id?: string;
  heading: string;
  items: FaqItem[];
};

// Plain <details> items: open and close with no script, keyboard and screen
// reader support built in, and closed answers still turn up in find-in-page.
// No headings inside <summary>: some screen readers drop them.
// Pattern: Modern Web Guidance "accordion".
export function Faq({ id = "faq", heading, items }: FaqProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-16 sm:px-6"
    >
      <h2 id={headingId} className="text-3xl font-bold sm:text-4xl">
        {heading}
      </h2>
      <div className="faq flex flex-col border-t">
        {items.map((item) => (
          <details key={item.question} className="border-b">
            <summary className="flex min-h-14 cursor-pointer items-center gap-3 py-3 text-lg font-semibold">
              {/* Right before the question, pointing at it while closed and
                  down while open (see .faq in index.css). */}
              <ChevronRight
                aria-hidden="true"
                className="faq-chevron size-5 shrink-0 text-primary"
              />
              {item.question}
            </summary>
            <p className="pb-5 pl-8 text-muted-foreground">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
