import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import setup from "@/assets/setup-room.jpg";
import { PageHeader } from "@/components/site/Layout";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { gbp } from "@/lib/data";
import { consultationPrice } from "@/lib/pricing";

export const Route = createFileRoute("/consultation")({
  head: () => ({
    meta: [
      { title: "Gaming Setup Consultation & Home Visits — KAZ Systems and Services" },
      { name: "description", content: "A specialist visits your home to design your ultimate gaming room. £100 including standard travel, £0.50 per extra mile." },
      { property: "og:title", content: "Gaming Setup Consultation — KAZ Systems and Services" },
      { property: "og:description", content: "Expert home visits and a complete setup blueprint." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Consultation,
});

const evaluate = ["Room dimensions", "Available space", "Desk placement", "Monitor positioning", "Lighting conditions", "Airflow", "Internet connectivity", "Power outlet locations", "Cable routing", "Streaming requirements", "Future upgrades"];
const blueprint = ["Gaming PC", "Desk", "Gaming chair", "Monitors", "Monitor arms", "Keyboards", "Mice", "Audio", "Microphones", "Webcams", "RGB lighting", "Wall decor", "Storage", "Shelving", "Cable management", "Networking"];
const installs = [
  { t: "Self-Setup", d: "Receive your equipment and setup plan, and install it yourself.", l: [] as string[] },
  { t: "Assisted Installation", d: "A technician helps with the essentials.", l: ["Desk assembly", "Monitor installation", "Peripheral setup", "Basic cable management", "Initial configuration"] },
  { t: "Premium Full Installation", d: "Sit down and play. We handle everything.", l: ["Delivery coordination", "Desk & monitor assembly", "Monitor arm installation", "PC setup", "Cable concealment", "RGB configuration", "Drivers & software", "Network & streaming setup", "Performance optimisation", "Stress testing", "Final walkthrough"] },
];

function Consultation() {
  const [miles, setMiles] = useState(0);
  return (
    <>
      <PageHeader eyebrow="Setup Consultation & Home Visits" title="Your ultimate gaming room, designed in person.">
        More than a PC — expert advice on your entire gaming environment.
      </PageHeader>
      <div className="mx-auto max-w-7xl space-y-20 px-4">
        <img src={setup} alt="Finished gaming room setup" width={1600} height={912} className="w-full rounded-3xl border" />

        <section className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border bg-card p-8 shadow-glow">
            <p className="text-sm text-primary">Home visit pricing</p>
            <p className="mt-2 font-display text-5xl font-medium">£100</p>
            <ul className="mt-6 space-y-2 text-muted-foreground">
              {["Travel within the standard service area", "Room assessment", "Budget planning", "Setup design recommendations", "Personal consultation", "Written proposal"].map((x) => <li key={x}>✓ {x}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl border p-8">
            <p className="font-semibold">Travel cost calculator</p>
            <p className="mt-1 text-sm text-muted-foreground">Beyond our standard area, travel is £0.50 per mile. Shown before you book.</p>
            <Label htmlFor="miles" className="mt-6 block">Miles beyond standard service area</Label>
            <Input id="miles" type="number" min={0} value={miles} onChange={(e) => setMiles(Number(e.target.value) || 0)} className="mt-2" />
            <div className="mt-6 space-y-1 text-sm">
              <p className="flex justify-between"><span>Consultation</span><span>£100</span></p>
              <p className="flex justify-between"><span>Extra travel</span><span>{gbp(consultationPrice(miles) - 100)}</span></p>
              <p className="flex justify-between border-t pt-2 text-lg font-semibold"><span>Total</span><span>{new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(consultationPrice(miles))}</span></p>
            </div>
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold">What happens during the visit?</h2>
            <p className="mt-3 text-muted-foreground">A Gaming Setup Specialist evaluates your space and talks through your budget, habits, favourite games, streaming goals and style.</p>
            <div className="mt-6 flex flex-wrap gap-2">{evaluate.map((e) => <span key={e} className="rounded-full border px-3 py-1 text-sm">{e}</span>)}</div>
          </div>
          <div>
            <h2 className="text-3xl font-semibold">Personalised setup blueprint</h2>
            <p className="mt-3 text-muted-foreground">A complete proposal with a budget breakdown explaining exactly where every pound goes.</p>
            <div className="mt-6 flex flex-wrap gap-2">{blueprint.map((e) => <span key={e} className="rounded-full bg-secondary px-3 py-1 text-sm">{e}</span>)}</div>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-semibold">Installation options</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {installs.map((i) => (
              <div key={i.t} className="rounded-2xl border bg-card p-6 transition-colors hover:border-primary/40">
                <h3 className="text-xl font-semibold">{i.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{i.d}</p>
                <ul className="mt-4 space-y-1 text-sm">{i.l.map((x) => <li key={x}>• {x}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-6 text-3xl font-semibold">Book a consultation</h2>
          <EnquiryForm
            submitLabel="Request booking"
            success="Booking request received"
            fields={[
              { name: "name", label: "Name", required: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "postcode", label: "Postcode", required: true },
              { name: "install", label: "Installation preference", type: "select", options: installs.map((i) => i.t) },
              { name: "notes", label: "Tell us about your space and goals", type: "textarea" },
            ]}
          />
        </section>
      </div>
    </>
  );
}
