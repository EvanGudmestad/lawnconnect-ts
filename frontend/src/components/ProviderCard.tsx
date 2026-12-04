import { Mail, Phone } from "lucide-react";
import type { Provider } from "../types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "../auth/AuthContext";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type ProviderCardProps = {
  provider: Provider;
  onSelect?: (id: string) => void;
  onDelete?: (id: string) => void;
};

export function ProviderCard({
  provider,
  onSelect,
  onDelete,
}: ProviderCardProps) {
  const auth = useAuth();
  // The server lets only the person who made a listing edit it, so only they
  // see the button. Everyone else gets the contact details instead.
  const mine =
    auth.status === "signed-in" && provider.createdBy?.userId === auth.user.id;

  return (
    <article className="h-full">
      <Card className="h-full">
        <CardContent className="flex h-full flex-col gap-3">
          <h3 className="text-xl font-bold">{provider.name}</h3>
          {provider.servicesOffered.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {provider.servicesOffered.map((service) => (
                <Badge key={service} variant="secondary">
                  {service}
                </Badge>
              ))}
            </div>
          )}
          <p className="text-sm text-muted-foreground">
            {provider.serviceAreaZipCodes.length > 0
              ? `Serves ${provider.serviceAreaZipCodes.join(", ")}`
              : "No service area listed yet"}
          </p>
          <ul className="flex flex-col gap-1 text-sm">
            <li>
              <a
                href={`mailto:${provider.email}`}
                className="inline-flex min-h-8 items-center gap-2 rounded-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                <Mail className="size-4" aria-hidden="true" />
                {provider.email}
              </a>
            </li>
            {provider.phone && (
              <li>
                <a
                  href={`tel:${provider.phone}`}
                  className="inline-flex min-h-8 items-center gap-2 rounded-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  {provider.phone}
                </a>
              </li>
            )}
          </ul>
          {provider.createdBy && (
            <p className="text-sm text-muted-foreground">
              Listed by {provider.createdBy.fullName}
            </p>
          )}
          {(onSelect || onDelete) && (
            <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
              {onSelect && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onSelect(provider.id)}
                >
                  {/* Everyone can open a listing, as before. Only its owner
                      can save changes; the server checks that. */}
                  {mine ? "Edit listing" : "View listing"}
                </Button>
              )}
              {onDelete && (
                <AlertDialog>
                  <AlertDialogTrigger
                    render={
                      <Button
                        type="button"
                        variant="ghost"
                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                      />
                    }
                  >
                    Delete listing
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>
                        Delete {provider.name}?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        This removes the listing for everyone. You can&apos;t
                        undo it.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Keep listing</AlertDialogCancel>
                      <AlertDialogAction
                        variant="destructive"
                        onClick={() => onDelete(provider.id)}
                      >
                        Delete listing
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </article>
  );
}
