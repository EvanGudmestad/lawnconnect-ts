// Every photo on the site. Each one is cropped to 3:2 and saved at three
// widths in AVIF and WebP (see CREDITS.md for where each one came from).
const files = import.meta.glob<string>("../assets/photos/*.{avif,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

const widths = [480, 960, 1440] as const;

function srcSet(name: string, ext: "avif" | "webp"): string {
  return widths
    .map((w) => `${files[`../assets/photos/${name}-${w}.${ext}`]} ${w}w`)
    .join(", ");
}

function photo(name: string, alt: string) {
  return {
    avif: srcSet(name, "avif"),
    webp: srcSet(name, "webp"),
    fallback: files[`../assets/photos/${name}-960.webp`],
    alt,
  };
}

export const photos = {
  hero: photo(
    "hero",
    "A lawn care worker cutting a wide lawn on a riding mower",
  ),
  crew: photo(
    "crew",
    "Two crew members mowing and trimming the lawn in front of a brick house",
  ),
  office: photo(
    "office",
    "A wide green lawn in front of a modern office building",
  ),
};

export type PhotoName = keyof typeof photos;
