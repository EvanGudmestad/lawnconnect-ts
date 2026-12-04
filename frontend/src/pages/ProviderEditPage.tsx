import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiError, getProvider, updateProvider } from "../api";
import { Page } from "../components/Page";
import { PageMeta } from "../components/PageMeta";
import { friendlyError } from "../lib/friendlyError";
import type { ProviderDraft } from "../api";
import { ProviderForm } from "../components/ProviderForm";
import { toFormValues } from "../components/providerFormValues";
import type { Provider } from "../types";
import { useExpiredSession } from "../auth/useExpiredSession";

type LoadState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "loaded"; provider: Provider };

export function ProviderEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const handleExpired = useExpiredSession();
  const [state, setState] = useState<LoadState>({ kind: "loading" });

  useEffect(() => {
    if (!id) return;
    let ignore = false;
    const load = async () => {
      try {
        const provider = await getProvider(id);
        if (!ignore) setState({ kind: "loaded", provider });
      } catch (err) {
        if (ignore) return;
        if (err instanceof ApiError && err.status === 401) {
          void handleExpired();
          return;
        }
        setState({ kind: "error", message: friendlyError(err) });
      }
    };
    load();
    return () => {
      ignore = true;
    };
  }, [id, handleExpired]);

  async function handleSave(draft: ProviderDraft) {
    if (!id) return;
    await updateProvider(id, draft);
    navigate("/browse");
  }

  return (
    <Page
      title="Edit listing"
      width="medium"
      lead={
        <Link
          to="/browse"
          className="inline-flex min-h-8 w-fit items-center gap-1.5 rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to all crews
        </Link>
      }
    >
      <PageMeta
        title="Edit listing"
        description="Update your crew's name, contact details, ZIP codes and services."
      />
      {state.kind === "loading" && (
        <div role="status" className="flex flex-col gap-4">
          <span className="sr-only">Loading listing…</span>
          <Skeleton className="h-96 rounded-2xl" />
        </div>
      )}
      {state.kind === "error" && (
        <p
          role="alert"
          className="rounded-xl border border-destructive/40 bg-card p-4 text-sm text-destructive"
        >
          {state.message}
        </p>
      )}
      {state.kind === "loaded" && (
        <div className="rounded-2xl border bg-card p-6">
          <ProviderForm
            onSave={handleSave}
            initial={toFormValues(state.provider)}
            submitLabel="Save changes"
            clearOnSuccess={false}
          />
        </div>
      )}
    </Page>
  );
}
