import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { BadgeCheck, Star } from "lucide-react";
import { PageHeader } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { reviews as seed } from "@/lib/data";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Customer Reviews — KAZ Systems and Services" },
      { name: "description", content: "Verified reviews of our gaming PCs, components, setup consultations and installations." },
      { property: "og:title", content: "Customer Reviews — KAZ Systems and Services" },
      { property: "og:description", content: "Real, verified customer reviews." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Reviews,
});

const types = ["Gaming PCs", "Components", "Setup consultations", "Installation services", "Customer service experiences"];

function Reviews() {
  const [list, setList] = useState(seed);
  const [filter, setFilter] = useState("All");
  const [rating, setRating] = useState(5);
  const shown = filter === "All" ? list : list.filter((r) => r.type === filter);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setList([{ name: String(f.get("name")), type: String(f.get("type")), rating, verified: false, text: String(f.get("text")) }, ...list]);
    e.currentTarget.reset();
    toast.success("Thanks for your review");
  };

  return (
    <>
      <PageHeader eyebrow="Reviews" title="Trust, verified.">Verified purchases are clearly marked.</PageHeader>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="flex flex-wrap gap-2">
            {["All", ...types].map((t) => (
              <button key={t} onClick={() => setFilter(t)} className={`rounded-full border px-3 py-1.5 text-sm ${filter === t ? "border-primary bg-primary text-primary-foreground" : "hover:border-primary/50"}`}>{t}</button>
            ))}
          </div>
          <div className="mt-8 space-y-4">
            {shown.map((r, i) => (
              <article key={i} className="rounded-2xl border bg-card p-6">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-primary">{Array.from({ length: 5 }).map((_, j) => <Star key={j} className={`h-4 w-4 ${j < r.rating ? "fill-current" : "opacity-30"}`} />)}</div>
                  <span className="text-xs text-muted-foreground">{r.type}</span>
                </div>
                <p className="mt-3">{r.text}</p>
                <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                  {r.name} {r.verified && <><BadgeCheck className="h-4 w-4 text-success" /> Verified purchase</>}
                </p>
              </article>
            ))}
          </div>
        </div>
        <form onSubmit={submit} className="h-fit space-y-4 rounded-2xl border p-6 lg:sticky lg:top-24">
          <h2 className="text-xl font-semibold">Leave a review</h2>
          <Input name="name" placeholder="Your name" required />
          <select name="type" required className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm">
            {types.map((t) => <option key={t}>{t}</option>)}
          </select>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} stars`}>
                <Star className={`h-6 w-6 text-primary ${n <= rating ? "fill-current" : "opacity-30"}`} />
              </button>
            ))}
          </div>
          <Textarea name="text" placeholder="Your experience" required />
          <Button type="submit" className="w-full">Submit review</Button>
        </form>
      </div>
    </>
  );
}
