import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CarCard } from "@/components/CarCard";
import { cars } from "@/data/cars";

export const Route = createFileRoute("/inventory")({
  component: Inventory,
  head: () => ({
    meta: [
      { title: "Inventory — Abay Motors Ethiopia" },
      { name: "description", content: "Browse our full inventory of cars for sale in Ethiopia. Filter by brand, body type, and price in ETB." },
    ],
  }),
});

const brands = ["All", "Toyota", "Mercedes-Benz", "Hyundai", "Nissan", "Suzuki"] as const;
const bodies = ["All", "SUV", "Sedan", "Hatchback"] as const;

function Inventory() {
  const [brand, setBrand] = useState<(typeof brands)[number]>("All");
  const [body, setBody] = useState<(typeof bodies)[number]>("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    return cars.filter((c) => {
      if (brand !== "All" && c.brand !== brand) return false;
      if (body !== "All" && c.bodyType !== body) return false;
      if (q && !`${c.brand} ${c.name}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [brand, body, q]);

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className="container mx-auto px-6 lg:px-10 py-12">
        <header className="mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">Inventory</p>
          <h1 className="text-4xl md:text-5xl font-bold mt-2">Find your perfect ride</h1>
          <p className="mt-3 text-muted-foreground max-w-xl">Filter through our live inventory across Ethiopia.</p>
        </header>

        <div className="card-surface rounded-2xl p-5 mb-8 grid md:grid-cols-4 gap-4">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search make or model…"
            className="md:col-span-2 bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
          />
          <select value={brand} onChange={(e) => setBrand(e.target.value as typeof brand)} className="bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary">
            {brands.map((b) => <option key={b}>{b}</option>)}
          </select>
          <select value={body} onChange={(e) => setBody(e.target.value as typeof body)} className="bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary">
            {bodies.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>

        <p className="text-sm text-muted-foreground mb-6">{filtered.length} {filtered.length === 1 ? "car" : "cars"} available</p>

        {filtered.length === 0 ? (
          <div className="card-surface rounded-2xl p-16 text-center">
            <p className="text-lg font-semibold">No cars match your filters</p>
            <p className="text-sm text-muted-foreground mt-2">Try widening your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((c) => <CarCard key={c.id} car={c} />)}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
