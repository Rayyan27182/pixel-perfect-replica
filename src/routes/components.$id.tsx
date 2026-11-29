import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBasket } from "@/lib/basket";
import { components, gbp } from "@/lib/data";
import { PRICE_CHECKED_ON } from "@/lib/market-prices";

export const Route = createFileRoute("/components/$id")({
  loader: ({ params }) => {
    const item = components.find((c) => c.id === params.id);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.item.name} — Clearwater Systems` },
          { name: "description", content: `${loaderData.item.name}: ${loaderData.item.specs.join(", ")}.` },
          { property: "og:title", content: loaderData.item.name },
          { property: "og:description", content: loaderData.item.specs.join(", ") },
          { property: "og:type", content: "product" },
          { name: "twitter:card", content: "summary" },
        ]
      : [{ title: "Part not found — Clearwater Systems" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-semibold">Part not found</h1>
      <Link to="/components" className="mt-4 inline-block text-primary">Back to components</Link>
    </div>
  ),
  component: ComponentPage,
});

function ComponentPage() {
  const { item } = Route.useLoaderData();
  const { add } = useBasket();
  const navigate = useNavigate();
  const compat = item.category === "Processors" || item.category === "Motherboards"
    ? "Check socket matches: AM5 pairs with AMD Ryzen 7000/9000, LGA1851 with Intel Core Ultra, LGA1700 with Intel 12th–14th gen."
    : item.category === "Graphics Cards"
      ? "Requires a PCIe x16 slot and a suitably rated power supply."
      : "Compatible with standard ATX systems. Ask us if unsure.";
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 md:grid-cols-2">
      <div className="grid aspect-square place-items-center rounded-3xl border bg-card shadow-glow">
        <Cpu className="h-32 w-32 text-primary" strokeWidth={1} />
      </div>
      <div className="animate-rise">
        <Link to="/components" className="text-sm text-muted-foreground hover:text-primary">← All components</Link>
        <p className="mt-4 text-sm text-primary">{item.category} · {item.sub}</p>
        <h1 className="mt-1 text-4xl font-semibold">{item.name}</h1>
        <p className="mt-6 font-display text-4xl font-medium">{gbp(item.price)}</p>
        <p className="mt-1 text-sm text-muted-foreground">{item.priceBasis} · {PRICE_CHECKED_ON}</p>
        {item.priceSource && <a href={item.priceSource} target="_blank" rel="noreferrer" className="mt-1 inline-block text-xs text-primary underline">UK price comparison</a>}
        <p className="mt-1 text-sm text-muted-foreground">Availability: {item.stock}</p>
        <Button size="lg" className="mt-6 w-full" onClick={() => { add({ id: item.id, name: item.name, price: item.price }); toast.success(`${item.name} added to basket`); }}>
          Add to basket
        </Button>
        <Button size="lg" variant="outline" className="mt-3 w-full" onClick={() => { add({ id: item.id, name: item.name, price: item.price }); navigate({ to: "/checkout" }); }}>
          Buy now
        </Button>
        <h2 className="mt-10 text-xl font-semibold">Specifications & features</h2>
        <ul className="mt-3 space-y-2 text-muted-foreground">
          {item.specs.map((s) => <li key={s}>• {s}</li>)}
        </ul>
        <h2 className="mt-8 text-xl font-semibold">Compatibility</h2>
        <p className="mt-3 text-muted-foreground">{compat}</p>
      </div>
    </div>
  );
}
