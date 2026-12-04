import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Sprout } from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ApiError,
  createProvider,
  deleteProvider,
  listProviders,
} from "../api";
import type { ProviderDraft } from "../api";
import { Page } from "../components/Page";
import { ProviderForm } from "../components/ProviderForm";
import { ProviderList } from "../components/ProviderList";
import type { Provider } from "../types";
import { notify } from "../lib/notify";

type LoadState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "loaded"; providers: Provider[] };

const messageFor = (err: unknown) =>
  err instanceof ApiError ? err.message : "Could not reach the server";

type ProviderListPageProps = {
  onSelect?: (id: string) => void;
  onUnauthorized?: () => void;
  canCreate?: boolean;
  canDelete?: boolean;
  // A message shown above the list, for example "your account has no role".
  notice?: ReactNode;
};

export function ProviderListPage({
  onSelect,
  onUnauthorized,
  canCreate = true,
  canDelete = true,
  notice,
}: ProviderListPageProps) {
  const [state, setState] = useState<LoadState>({ kind: "loading" });
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    const load = async () => {
      try {
        const providers = await listProviders();
        if (!ignore) setState({ kind: "loaded", providers });
      } catch (err) {
        if (ignore) return;
        if (err instanceof ApiError && err.status === 401 && onUnauthorized) {
          onUnauthorized();
          return;
        }
        setState({ kind: "error", message: messageFor(err) });
      }
    };
    load();
    return () => {
      ignore = true;
    };
  }, [onUnauthorized]);

  function replace(change: (providers: Provider[]) => Provider[]) {
    setState((cur) =>
      cur.kind === "loaded"
        ? { kind: "loaded", providers: change(cur.providers) }
        : cur,
    );
  }

  async function handleAdd(draft: ProviderDraft) {
    const created = await createProvider(draft);
    replace((providers) => [...providers, created]);
    notify("Provider added");
  }

  async function handleDelete(id: string) {
    setActionError(null);
    try {
      await deleteProvider(id);
      replace((providers) => providers.filter((p) => p.id !== id));
      notify("Provider deleted");
    } catch (err) {
      if (err instanceof ApiError && err.status === 401 && onUnauthorized) {
        onUnauthorized();
        return;
      }

      setActionError(messageFor(err));
    }
  }

  return (
    <Page
      title="Providers"
      description="Every lawn care business listed on LawnConnect."
    >
      {notice}
      {state.kind === "loading" && (
        <div
          role="status"
          aria-label="Loading providers"
          className="grid gap-4 sm:grid-cols-2"
        >
          <span className="sr-only">Loading providers…</span>
          <Skeleton className="h-48 rounded-2xl" />
          <Skeleton className="h-48 rounded-2xl" />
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
        <div className="flex flex-wrap items-start gap-8">
          {canCreate && (
            <section
              aria-labelledby="add-provider-heading"
              className="flex max-w-sm flex-[1_1_18rem] flex-col gap-4 rounded-2xl bg-muted p-6"
            >
              <h2 id="add-provider-heading" className="text-2xl font-bold">
                Add a provider
              </h2>
              <ProviderForm onSave={handleAdd} />
            </section>
          )}
          <div className="flex min-w-0 flex-[999_1_30rem] flex-col gap-4">
            {actionError && (
              <p
                role="alert"
                className="rounded-xl border border-destructive/40 bg-card p-4 text-sm text-destructive"
              >
                {actionError}
              </p>
            )}
            {state.providers.length === 0 ? (
              <Empty className="border bg-card">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <Sprout />
                  </EmptyMedia>
                  <EmptyTitle>No providers yet</EmptyTitle>
                  <EmptyDescription>Add the first one.</EmptyDescription>
                </EmptyHeader>
              </Empty>
            ) : (
              <ProviderList
                providers={state.providers}
                onSelect={onSelect}
                onDelete={canDelete ? handleDelete : undefined}
              />
            )}
          </div>
        </div>
      )}
    </Page>
  );
}
