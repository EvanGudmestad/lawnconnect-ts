import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Page } from "../components/Page";

export function NotFoundPage() {
  return (
    <Page
      title="Page not found"
      description="There is no screen at this address."
      width="medium"
    >
      <Link to="/" className={cn(buttonVariants(), "h-10 w-fit px-4")}>
        Back to the home page
      </Link>
    </Page>
  );
}
