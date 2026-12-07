type PageMetaProps = {
  // Shown first in the browser tab, e.g. "Find a crew". Leave it out on the
  // home page, which uses the full name.
  title?: string;
  description: string;
};

const siteName = "LawnConnect";

// React 19 moves <title> and <meta> into <head> on its own, so every page can
// say what it is about. Each page renders one of these.
export function PageMeta({ title, description }: PageMetaProps) {
  const full = title
    ? `${title} | ${siteName}`
    : `${siteName} | Lawn care crews near you`;
  return (
    <>
      <title>{full}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
    </>
  );
}
