import { cn } from "@/lib/utils";
import { photos, type PhotoName } from "@/lib/photos";

type PhotoProps = {
  name: PhotoName;
  // How wide the photo shows, so the browser picks the right file.
  sizes: string;
  // Pass "" when the photo only decorates (the words around it say it all).
  alt?: string;
  // True for the largest thing on the first screen: fetch it first.
  priority?: boolean;
  className?: string;
};

// Every photo uses the same 3:2 crop and rounded corners. Below-the-fold
// photos load lazily. Pattern: Modern Web Guidance "optimize-image-priority".
export function Photo({ name, sizes, alt, priority, className }: PhotoProps) {
  const p = photos[name];
  return (
    <picture>
      <source type="image/avif" srcSet={p.avif} sizes={sizes} />
      <source type="image/webp" srcSet={p.webp} sizes={sizes} />
      <img
        src={p.fallback}
        alt={alt ?? p.alt}
        width={1440}
        height={960}
        sizes={sizes}
        loading={priority ? undefined : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={cn(
          "aspect-3/2 w-full rounded-2xl bg-muted object-cover",
          className,
        )}
      />
    </picture>
  );
}
