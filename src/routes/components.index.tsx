import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/Layout";
import { componentCategories, components, gbp } from "@/lib/data";
import { partImage } from "@/lib/part-images";

export const Route = createFileRoute("/components/")({
  head: () => ({
    meta: [
      { title: "PC Components — KAZ Systems and Services" },
      { name: "description", content: "Processors, graphics cards, memory, storage, cooling, power supplies, cases and motherboards at current market prices." },
      { property: "og:title", content: "PC Components — KAZ Systems and Services" },
      { property: "og:description", content: "Individual hardware at honest, current prices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Components,
});

export const stockClass = (s: string) => (s === "In stock" ? "text-success" : s === "Low stock" ? "text-chart-4" : "text-muted-foreground");

function Components() {
  const [cat, setCat] = useState("All");
  const list = cat === "All" ? components : components.filter((c) => c.category === cat);
  return (
    <>
      <PageHeader eyebrow="Components" title="Individual parts, honest prices." />
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-wrap gap-2">
          {["All", ...componentCategories].map((t) => (
            <button key={t} onClick={() => setCat(t)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${cat === t ? "border-primary bg-primary text-primary-foreground" : "hover:border-primary/50"}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => (
            <Link key={c.id} to="/components/$id" params={{ id: c.id }} className="rounded-2xl border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40">
              <img src={partImage(c.category)} alt={c.name} loading="lazy" width={400} height={400} className="mb-4 aspect-square w-full rounded-xl object-cover" />
              <p className="text-xs text-primary">{c.sub}</p>
              <h3 className="mt-2 font-semibold">{c.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.specs.slice(0, 2).join(" · ")}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="font-display text-xl font-medium">{gbp(c.price)}</span>
                <span className={`text-xs ${stockClass(c.stock)}`}>{c.stock}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
