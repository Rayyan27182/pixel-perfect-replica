import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useBasket } from "@/lib/basket";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { gbp } from "@/lib/data";
import { coolingOptions, coolingTotal, WATER_COOLING_UPGRADE_PRICE } from "@/lib/cooling";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — KAZ Systems and Services" },
      { name: "description", content: "Enter your details and payment to place your order." },
      { property: "og:title", content: "Checkout — KAZ Systems and Services" },
      { property: "og:description", content: "Complete your order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

const EXTRAS = [
  { id: "warranty", name: "Extended 3-year warranty", price: 79 },
  { id: "setup", name: "Home setup & cable management", price: 49 },
  { id: "express", name: "Express next-day delivery", price: 25 },
  { id: "windows", name: "Windows 11 Home installed", price: 99 },
];

function Checkout() {
  const { items, total, clear } = useBasket();
  const { user } = useAuth();
  const [extras, setExtras] = useState<string[]>([]);
  const [waterCooling, setWaterCooling] = useState<string[]>([]);
  const [method, setMethod] = useState("card");
  const [done, setDone] = useState(false);
  const [f, setF] = useState({ name: "", email: "", phone: "", address: "", card: "", expiry: "", cvc: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF((p) => ({ ...p, [k]: e.target.value }));

  useEffect(() => {
    if (!user) return;
    supabase.from("profiles").select("full_name, phone, address").eq("id", user.id).maybeSingle().then(({ data }) => {
      setF((p) => ({
        ...p,
        email: p.email || user.email || "",
        name: p.name || data?.full_name || "",
        phone: p.phone || data?.phone || "",
        address: p.address || data?.address || "",
      }));
    });
  }, [user]);

  const extraTotal = EXTRAS.filter((e) => extras.includes(e.id)).reduce((a, b) => a + b.price, 0);
  const eligiblePcs = coolingOptions(items);
  const selectedCooling = eligiblePcs.filter((item) => waterCooling.includes(item.id));
  const grand = total + extraTotal + coolingTotal(items, waterCooling);

  if (done)
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center animate-rise">
        <CheckCircle2 className="mx-auto h-14 w-14 text-primary" />
        <h1 className="mt-4 text-3xl font-semibold">Purchase placed</h1>
        <p className="mt-3 text-muted-foreground">Thank you! Your receipt will be emailed to <b>{f.email}</b> within 24 hours.</p>
        <Button asChild className="mt-8"><Link to="/">Back to home</Link></Button>
      </div>
    );

  if (items.length === 0)
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="text-muted-foreground">Your basket is empty.</p>
        <Button asChild className="mt-6"><Link to="/prebuilt">Browse gaming PCs</Link></Button>
      </div>
    );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    clear();
    setDone(true);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <PageHeader eyebrow="Checkout" title="Complete your order" />
      <form onSubmit={submit} className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <section className="rounded-2xl border p-6">
            <h2 className="text-lg font-semibold">Your details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div><Label>Full name</Label><Input required maxLength={100} value={f.name} onChange={set("name")} /></div>
              <div><Label>Email</Label><Input type="email" required maxLength={255} value={f.email} onChange={set("email")} /></div>
              <div><Label>Phone number</Label><Input type="tel" required maxLength={30} value={f.phone} onChange={set("phone")} /></div>
              <div className="sm:col-span-2"><Label>Delivery address</Label><Input required maxLength={300} value={f.address} onChange={set("address")} /></div>
            </div>
          </section>

          <section className="rounded-2xl border p-6">
            <h2 className="text-lg font-semibold">Optional extras</h2>
            <div className="mt-4 space-y-3">
              {EXTRAS.map((x) => (
                <label key={x.id} className="flex cursor-pointer items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-3">
                    <Checkbox checked={extras.includes(x.id)} onCheckedChange={(v) => setExtras((s) => (v ? [...s, x.id] : s.filter((i) => i !== x.id)))} />
                    {x.name}
                  </span>
                  <span className="text-muted-foreground">+{gbp(x.price)}</span>
                </label>
              ))}
            </div>
          </section>

          {eligiblePcs.length > 0 && (
            <section className="rounded-2xl border p-6">
              <h2 className="text-lg font-semibold">Optional water cooling</h2>
              <p className="mt-2 text-sm text-muted-foreground">360mm all-in-one CPU liquid cooler, fitted and tested. Air cooling is included as standard.</p>
              <div className="mt-4 space-y-4">
                {eligiblePcs.map((item) => (
                  <label key={item.id} className="flex cursor-pointer items-start justify-between gap-3 text-sm">
                    <span className="flex min-w-0 items-start gap-3">
                      <Checkbox aria-label={`Water cooling for ${item.name}`} checked={waterCooling.includes(item.id)} onCheckedChange={(checked) => setWaterCooling((selected) => checked ? [...selected, item.id] : selected.filter((id) => id !== item.id))} />
                      <span>{item.name}{item.qty > 1 && <span className="block text-xs text-muted-foreground">{item.qty} PCs × {gbp(WATER_COOLING_UPGRADE_PRICE)}</span>}</span>
                    </span>
                    <span className="shrink-0 text-muted-foreground">+{gbp(item.price)}</span>
                  </label>
                ))}
              </div>
            </section>
          )}

          <section className="rounded-2xl border p-6">
            <h2 className="text-lg font-semibold">Payment method</h2>
            <RadioGroup value={method} onValueChange={setMethod} className="mt-4 grid gap-3 sm:grid-cols-3">
              {([["card", "Debit / credit card"], ["paypal", "PayPal"], ["google", "Google Pay"]] as const).map(([v, l]) => (
                <label key={v} className="flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-sm">
                  <RadioGroupItem value={v} /> {l}
                </label>
              ))}
            </RadioGroup>
            {method === "card" && (
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-3"><Label>Card number</Label><Input required inputMode="numeric" autoComplete="off" pattern="[0-9 ]{13,23}" placeholder="1234 5678 9012 3456" value={f.card} onChange={set("card")} /></div>
                <div><Label>Expiry</Label><Input required placeholder="MM/YY" pattern="(0[1-9]|1[0-2])/[0-9]{2}" value={f.expiry} onChange={set("expiry")} /></div>
                <div><Label>CVC</Label><Input required inputMode="numeric" autoComplete="off" pattern="[0-9]{3,4}" value={f.cvc} onChange={set("cvc")} /></div>
              </div>
            )}
            <p className="mt-3 text-xs text-muted-foreground">Practice checkout: no money is taken and card details are never saved.</p>
          </section>
        </div>

        <aside className="h-fit rounded-2xl border bg-card p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold">Order summary</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between gap-3"><span>{i.qty} × {i.name}</span><span>{gbp(i.price * i.qty)}</span></li>
            ))}
            {EXTRAS.filter((e) => extras.includes(e.id)).map((e) => (
              <li key={e.id} className="flex justify-between gap-3 text-muted-foreground"><span>{e.name}</span><span>{gbp(e.price)}</span></li>
            ))}
            {selectedCooling.map((item) => (
              <li key={`cooling-${item.id}`} className="flex justify-between gap-3 text-muted-foreground"><span>{item.qty} × Water cooling — {item.name}</span><span className="shrink-0">{gbp(item.price)}</span></li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between border-t pt-4 text-xl font-semibold"><span>Total</span><span>{gbp(grand)}</span></p>
          <Button type="submit" size="lg" className="mt-6 w-full">Place order</Button>
        </aside>
      </form>
    </>
  );
}
