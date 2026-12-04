import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Page } from "../components/Page";
import { PageMeta } from "../components/PageMeta";

export function NotFoundPage() {
  return (
    <Page
      title="We can't find that page"
      description="The link may be old or mistyped."
      width="medium"
    >
      <PageMeta
        title="Page not found"
        description="This LawnConnect page doesn't exist. Go to the home page to find a lawn care crew."
      />
      <Link to="/" className={cn(buttonVariants(), "h-10 w-fit px-4")}>
        Go to the home page
      </Link>
    </Page>
  );
}
