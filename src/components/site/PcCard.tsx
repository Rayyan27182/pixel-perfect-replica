import { Link } from "@tanstack/react-router";
import { gbp, type PC } from "@/lib/data";

export function PcCard({ pc }: { pc: PC }) {
  return (
    <Link
      to="/prebuilt/$id"
      params={{ id: pc.id }}
      className="group overflow-hidden rounded-2xl border bg-card transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow"
    >
      <div className="aspect-square overflow-hidden bg-muted">
        <img src={pc.image} alt={pc.name} loading="lazy" width={1024} height={1024} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-primary">{pc.tier}</span>
          {pc.bestseller && <span className="rounded-full bg-secondary px-2 py-0.5">Best seller</span>}
        </div>
        <h3 className="mt-2 text-lg font-semibold">{pc.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{pc.specs.cpu} · {pc.specs.gpu}</p>
        <p className="mt-4 font-display text-2xl font-medium">{gbp(pc.price)}</p>
      </div>
    </Link>
  );
}
