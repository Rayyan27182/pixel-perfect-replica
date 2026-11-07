import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Minus, Plus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { useBasket } from "@/lib/basket";
import { gbp } from "@/lib/data";

export const Route = createFileRoute("/basket")({
  head: () => ({
    meta: [
      { title: "Your Basket — Clearwater Systems" },
      { name: "description", content: "Review the gaming PCs and components in your basket." },
      { property: "og:title", content: "Your Basket — Clearwater Systems" },
      { property: "og:description", content: "Review your basket." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Basket,
});

function Basket() {
  const { items, setQty, remove, total, clear } = useBasket();
  return (
    <>
      <PageHeader eyebrow="Basket" title="Your basket" />
      <div className="mx-auto max-w-4xl px-4">
        {items.length === 0 ? (
          <div className="rounded-2xl border p-12 text-center">
            <p className="text-muted-foreground">Your basket is empty.</p>
            <Button asChild className="mt-6"><Link to="/prebuilt">Browse gaming PCs</Link></Button>
          </div>
        ) : (
          <>
            <ul className="divide-y rounded-2xl border">
              {items.map((i) => (
                <li key={i.id} className="flex flex-wrap items-center gap-4 p-5">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{i.name}</p>
                    <p className="text-sm text-muted-foreground">{gbp(i.price)} each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="icon" variant="outline" onClick={() => setQty(i.id, i.qty - 1)} aria-label="Decrease"><Minus /></Button>
                    <span className="w-6 text-center">{i.qty}</span>
                    <Button size="icon" variant="outline" onClick={() => setQty(i.id, i.qty + 1)} aria-label="Increase"><Plus /></Button>
                  </div>
                  <p className="w-24 text-right font-semibold">{gbp(i.price * i.qty)}</p>
                  <Button size="icon" variant="ghost" onClick={() => remove(i.id)} aria-label="Remove"><Trash2 /></Button>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-6">
              <p className="text-2xl font-bold">Total {gbp(total)}</p>
              <Button size="lg" onClick={() => { clear(); toast.success("Order placed — we'll email your confirmation shortly."); }}>Checkout</Button>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Online payment isn't connected yet — checkout is a demo.</p>
          </>
        )}
      </div>
    </>
  );
}
