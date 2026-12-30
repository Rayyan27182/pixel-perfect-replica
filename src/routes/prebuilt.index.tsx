import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/Layout";
import { PcCard } from "@/components/site/PcCard";
import { pcs, tiers, type Tier } from "@/lib/data";

export const Route = createFileRoute("/prebuilt/")({
  head: () => ({
    meta: [
      { title: "Prebuilt Gaming PCs — KAZ Systems and Services" },
      { name: "description", content: "Browse 20 hand-picked gaming PCs from entry level to enthusiast, priced at real market rates." },
      { property: "og:title", content: "Prebuilt Gaming PCs — KAZ Systems and Services" },
      { property: "og:description", content: "20 gaming PCs across every budget, ready to buy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Prebuilt,
});

function Prebuilt() {
  const [tier, setTier] = useState<Tier | "All">("All");
  const list = tier === "All" ? pcs : pcs.filter((p) => p.tier === tier);
  return (
    <>
      <PageHeader eyebrow="Prebuilt PCs" title="Twenty systems. Every budget.">
        Each PC is stress tested, fully specified and priced on today's component costs.
      </PageHeader>
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-wrap gap-2">
          {(["All", ...tiers] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTier(t)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${tier === t ? "border-primary bg-primary text-primary-foreground" : "hover:border-primary/50"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((pc) => <PcCard key={pc.id} pc={pc} />)}
        </div>
      </div>
    </>
  );
}
