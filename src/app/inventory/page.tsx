import type { Metadata } from "next";
import VanCard from "@/components/VanCard";
import { inventory } from "@/lib/data/inventory";

export const metadata: Metadata = {
  title: "Current Inventory | Van Dwellerz",
  description: "Browse Mercedes Sprinter van conversions available now.",
};

export default function InventoryPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-semibold">
          Current Inventory
        </h1>
        <p className="mt-3 text-muted">
          Finished builds ready for their next owner. Every van is inspected
          and comes with a full breakdown of its systems.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {inventory.map((van) => (
          <VanCard
            key={van.slug}
            href={`/inventory/${van.slug}`}
            name={van.name}
            subtitle={`${van.year} · ${van.model} · ${van.price}`}
            summary={van.summary}
            badge={van.status}
            image={van.images[0]}
          />
        ))}
      </div>
    </div>
  );
}
