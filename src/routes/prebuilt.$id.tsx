import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { ShieldCheck, Truck, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useBasket } from "@/lib/basket";
import { gbp, pcs, upgrades } from "@/lib/data";
import { PRICE_CHECKED_ON } from "@/lib/market-prices";

export const Route = createFileRoute("/prebuilt/$id")({
  loader: ({ params }) => {
    const pc = pcs.find((p) => p.id === params.id);
    if (!pc) throw notFound();
    return { pc };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.pc.name} — KAZ Systems and Services` },
          { name: "description", content: `${loaderData.pc.tagline} ${loaderData.pc.specs.cpu}, ${loaderData.pc.specs.gpu}.` },
          { property: "og:title", content: loaderData.pc.name },
          { property: "og:description", content: loaderData.pc.tagline },
          { property: "og:type", content: "product" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "PC not found — KAZ Systems and Services" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-semibold">PC not found</h1>
      <Link to="/prebuilt" className="mt-4 inline-block text-primary">Back to all PCs</Link>
    </div>
  ),
  component: PcPage,
});

function PcPage() {
  const { pc } = Route.useLoaderData();
  const { add } = useBasket();
  const navigate = useNavigate();
  const [sel, setSel] = useState<string[]>([]);
  const extra = upgrades.filter((u) => sel.includes(u.name)).reduce((a, b) => a + b.price, 0);
  const total = pc.price + extra;

  const addToBasket = () => {
    const suffix = sel.length ? ` (+ ${sel.join(", ")})` : "";
    add({ id: pc.id + "|" + sel.sort().join(","), name: pc.name + suffix, price: total });
    toast.success(`${pc.name} added to basket`);
  };

  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 lg:grid-cols-2">
      <div className="animate-rise">
        <img src={pc.image} alt={pc.name} width={1024} height={1024} className="w-full rounded-3xl border" />
        <p className="mt-3 text-xs text-muted-foreground">Representative {pc.tier.toLowerCase()} build. Exact component appearance may vary.</p>
      </div>
      <div className="animate-rise">
        <Link to="/prebuilt" className="text-sm text-muted-foreground hover:text-primary">← All PCs</Link>
        <p className="mt-4 text-sm text-primary">{pc.tier}</p>
        <h1 className="mt-1 text-4xl font-semibold md:text-5xl">{pc.name}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{pc.tagline}</p>
        <p className="mt-6 font-display text-4xl font-medium">{gbp(total)}</p>
        <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><TrendingUp className="h-3.5 w-3.5" /> UK parts-based estimate · {PRICE_CHECKED_ON}</p>
        {pc.specs.cooling === "Air" && <p className="mt-3 text-sm text-muted-foreground">Air cooling included. Optional 360mm liquid cooling available at checkout.</p>}

        <div className="mt-8 rounded-2xl border p-5">
          <p className="font-semibold">Upgrade options</p>
          <div className="mt-3 space-y-3">
            {upgrades.map((u) => (
              <label key={u.name} className="flex cursor-pointer items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-3">
                  <Checkbox checked={sel.includes(u.name)} onCheckedChange={(v) => setSel((s) => (v ? [...s, u.name] : s.filter((x) => x !== u.name)))} />
                  {u.name}
                </span>
                <span className="text-muted-foreground">+{gbp(u.price)}</span>
              </label>
            ))}
          </div>
        </div>

        <Button size="lg" className="mt-6 w-full" onClick={addToBasket}>Add to basket</Button>
        <Button size="lg" variant="outline" className="mt-3 w-full" onClick={() => { addToBasket(); navigate({ to: "/checkout" }); }}>Buy now</Button>

        <div className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
          <p className="flex items-center gap-2"><Truck className="h-4 w-4 text-primary" /> Delivery: {pc.delivery}</p>
          <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> 2-year parts & labour warranty</p>
        </div>

        <h2 className="mt-10 text-xl font-semibold">Full specifications</h2>
        <dl className="mt-4 divide-y rounded-2xl border">
          {Object.entries(pc.specs).map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 px-5 py-3 text-sm">
              <dt className="capitalize text-muted-foreground">{k === "psu" ? "Power supply" : k === "ram" ? "Memory" : k === "cpu" ? "Processor" : k === "gpu" ? "Graphics" : k}</dt>
              <dd className="text-right font-medium">{v}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-10 text-xl font-semibold">Gaming benchmarks</h2>
        <p className="mt-1 text-sm text-muted-foreground">Expected average FPS measured in our test lab.</p>
        <div className="mt-4 space-y-4">
          {pc.benchmarks.map((b) => (
            <div key={b.game}>
              <div className="flex justify-between text-sm"><span>{b.game} · {b.res}</span><span className="font-semibold">{b.fps} FPS</span></div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-gradient-primary" style={{ width: `${Math.min(100, b.fps / 5)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
