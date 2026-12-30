import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/realistic-air-cooled-wide.jpg.asset.json";
import { PageHeader } from "@/components/site/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — KAZ Systems and Services" },
      { name: "description", content: "We're not simply selling PCs. We build systems and gaming environments around honesty, transparency and customer experience." },
      { property: "og:title", content: "About KAZ Systems and Services" },
      { property: "og:description", content: "Honesty, transparency and customer experience." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const values = [
  { t: "Honesty", d: "Every recommendation and quotation is made with your needs first — never upselling for its own sake." },
  { t: "Transparency", d: "Prices reflect current market conditions, real supplier costs and genuine availability, not unrealistic MSRP figures." },
  { t: "Customer experience", d: "Premium, personal and professional from your first visit to long after your system is delivered." },
];

function About() {
  return (
    <>
      <PageHeader eyebrow="About Us" title="We're not simply selling PCs.">
        We help customers create systems and gaming environments that genuinely suit their needs.
      </PageHeader>
      <div className="mx-auto max-w-7xl px-4">
        <img src={hero.url} alt="KAZ Systems and Services air-cooled gaming PC in a black mesh case" loading="lazy" width={1792} height={1008} className="h-80 w-full rounded-3xl border object-cover object-right" />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <div key={v.t} className="rounded-2xl border bg-card p-8">
              <p className="font-display text-5xl font-medium text-gradient">0{i + 1}</p>
              <h2 className="mt-4 text-2xl font-semibold">{v.t}</h2>
              <p className="mt-3 text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 grid gap-6 text-lg md:grid-cols-2">
          <p><span className="font-semibold text-primary">Gaming PCs</span> should be simple to browse and purchase.</p>
          <p><span className="font-semibold text-primary">Professional workstations</span> should be designed through consultation.</p>
        </div>
      </div>
    </>
  );
}
