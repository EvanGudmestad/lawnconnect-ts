import { useState } from "react";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import type { Provider } from "../types";
import { ProviderCard } from "./ProviderCard";

type ProviderListProps = {
  providers: Provider[];
  onSelect?: (id: string) => void;
  onDelete?: (id: string) => void;
};

export function ProviderList({
  providers,
  onSelect,
  onDelete,
}: ProviderListProps) {
  const [service, setService] = useState("all");
  const services = [
    ...new Set(providers.flatMap((p) => p.servicesOffered)),
  ].sort();
  const shown =
    service === "all"
      ? providers
      : providers.filter((p) => p.servicesOffered.includes(service));

  return (
    <section
      aria-labelledby="provider-list-heading"
      className="flex flex-col gap-4"
    >
      {/* Keeps the heading order h1 > h2 > h3 (the cards use h3). */}
      <h2 id="provider-list-heading" className="sr-only">
        Crew listings
      </h2>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          Showing {shown.length} of {providers.length} crews
        </p>
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Filter by service
          <NativeSelect
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="min-w-48"
          >
            <NativeSelectOption value="all">All services</NativeSelectOption>
            {services.map((s) => (
              <NativeSelectOption key={s} value={s}>
                {s}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </label>
      </div>
      {shown.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No crews offer that service yet.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {shown.map((p) => (
            <li key={p.id}>
              <ProviderCard
                provider={p}
                onSelect={onSelect}
                onDelete={onDelete}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
