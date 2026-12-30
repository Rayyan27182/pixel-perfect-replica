import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Headphones, Scale, Wrench, Star, Tag } from "lucide-react";
import hero from "@/assets/realistic-air-cooled-wide.jpg.asset.json";
import setup from "@/assets/setup-room.jpg";
import { Button } from "@/components/ui/button";
import { PcCard } from "@/components/site/PcCard";
import { pcs, reviews } from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KAZ Systems and Services — Honest Custom Gaming PCs" },
      { name: "description", content: "Premium prebuilt and custom gaming PCs with transparent, real-world pricing and personal support." },
      { property: "og:title", content: "KAZ Systems and Services — Honest Custom Gaming PCs" },
      { property: "og:description", content: "Premium gaming PCs, honest pricing, personal service." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const reasons = [
  { icon: Scale, t: "Honest pricing", d: "Prices follow real supplier costs — never inflated MSRPs or fake discounts." },
  { icon: Wrench, t: "Balanced builds", d: "We recommend what suits you, not the most expensive parts." },
  { icon: BadgeCheck, t: "Stress tested", d: "Every system is benchmarked and burn-in tested before it ships." },
  { icon: Headphones, t: "Fast support", d: "Real people for orders, troubleshooting and upgrades." },
];

function Index() {
  const featured = pcs.filter((p) => p.bestseller).slice(0, 4);
  const recent = [pcs[16], pcs[15], pcs[19]].filter((p): p is (typeof pcs)[number] => !!p);
  return (
    <>
      <section className="relative -mt-16 flex min-h-[92vh] items-end overflow-hidden">
        <img src={hero.url} alt="Realistic black mesh gaming PC with a tower air cooler and subtle white fan lighting" width={1792} height={1008} className="absolute inset-0 h-full w-full object-cover object-right" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-fade)" }} />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-40 animate-rise">
          <p className="text-sm font-semibold tracking-wide text-primary">Premium custom gaming PCs</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-medium leading-[1.02] md:text-7xl">
            Built with clarity. <span className="text-gradient">Priced with honesty.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">Gaming systems designed around how you actually play — with prices that reflect the real market, not outdated launch numbers.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link to="/prebuilt">Shop gaming PCs <ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/custom-orders">Request a custom build</Link></Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-primary">Best sellers</p>
            <h2 className="mt-2 text-3xl font-semibold md:text-4xl">Featured gaming PCs</h2>
          </div>
          <Link to="/prebuilt" className="text-sm text-primary hover:underline">View all →</Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((pc) => <PcCard key={pc.id} pc={pc} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-3xl border bg-card p-10 md:p-16 shadow-glow">
          <Scale className="h-10 w-10 text-primary" />
          <h2 className="mt-6 max-w-3xl text-3xl font-semibold md:text-5xl">Transparency, not misleading discounts.</h2>
          <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
            We believe customers deserve honest pricing based on real-world component costs and availability. Prices displayed on our website reflect current market conditions and supplier pricing rather than outdated launch MSRPs.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-24 md:grid-cols-4">
        {reasons.map((r) => (
          <div key={r.t} className="rounded-2xl border p-6 transition-colors hover:border-primary/40">
            <r.icon className="h-6 w-6 text-primary" />
            <h3 className="mt-4 font-semibold">{r.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{r.d}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4">
        <div className="flex items-center gap-3 rounded-2xl border border-primary/30 bg-accent p-6">
          <Tag className="h-6 w-6 shrink-0 text-primary" />
          <p><span className="font-semibold">Current offer:</span> free Wi‑Fi 7 upgrade on every High End and Enthusiast PC this month.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24">
        <h2 className="text-3xl font-semibold md:text-4xl">Recently completed builds</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {recent.map((pc) => <PcCard key={pc.id} pc={pc} />)}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:grid-cols-2">
        <img src={setup} alt="Complete gaming room with triple monitors" loading="lazy" width={1600} height={912} className="rounded-3xl border" />
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-primary">Home visits</p>
          <h2 className="mt-2 text-3xl font-semibold md:text-4xl">Design the whole room, not just the PC.</h2>
          <p className="mt-4 text-muted-foreground">A Gaming Setup Specialist visits your home, assesses the space and delivers a written blueprint with every pound accounted for. From £100.</p>
          <Button asChild className="mt-6"><Link to="/consultation">Book a consultation</Link></Button>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24">
        <h2 className="text-3xl font-semibold md:text-4xl">What customers say</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.slice(0, 3).map((r) => (
            <figure key={r.name} className="rounded-2xl border bg-card p-6">
              <div className="flex gap-0.5 text-primary">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <blockquote className="mt-4">“{r.text}”</blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">{r.name} · {r.verified ? "Verified purchase" : "Customer"}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-4 rounded-2xl border p-6">
          <Headphones className="h-6 w-6 text-primary" />
          <p className="flex-1">Need help fast? Our support team answers order, delivery and technical questions.</p>
          <Button asChild variant="outline"><Link to="/contact">Contact support</Link></Button>
        </div>
      </section>
    </>
  );
}
