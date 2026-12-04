import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PageProps = {
  title: string;
  description?: ReactNode;
  // Shown above the title, for example a "Back" link.
  lead?: ReactNode;
  width?: "wide" | "medium" | "narrow";
  children: ReactNode;
};

const widths = {
  wide: "max-w-6xl",
  medium: "max-w-2xl",
  narrow: "max-w-md",
};

// Every app page uses this frame, so titles, widths and spacing match.
// Each page has exactly one <h1>: this title.
export function Page({
  title,
  description,
  lead,
  width = "wide",
  children,
}: PageProps) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full flex-col gap-8 px-4 py-10 sm:px-6 sm:py-12",
        widths[width],
      )}
    >
      <div className="flex flex-col gap-2">
        {lead}
        <h1 className="text-4xl leading-tight font-bold sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="text-base text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </div>
  );
}
