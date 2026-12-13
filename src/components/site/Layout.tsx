import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { Menu, ShoppingBag, X, Droplets, LogOut, User as UserIcon } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { useBasket } from "@/lib/basket";
import { BRAND } from "@/lib/data";

const nav = [
  { to: "/", label: "Home" },
  { to: "/prebuilt", label: "Prebuilt PCs" },
  { to: "/custom-orders", label: "Custom Orders" },
  { to: "/components", label: "Components" },
  { to: "/consultation", label: "Setup Consultation" },
  { to: "/reviews", label: "Reviews" },
  { to: "/faqs", label: "FAQs" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
] as const;

export function Header() {
  const { count } = useBasket();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    toast.success("Signed out");
    await navigate({ to: "/auth", replace: true });
  };

  return (
    <header className="glass sticky top-0 z-50 border-x-0 border-t-0">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-medium">
          <Droplets className="h-5 w-5 text-primary" /> {BRAND}
        </Link>
        <nav className="hidden items-center gap-1 xl:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-foreground"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link to="/account" className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm hover:bg-secondary" title={user.email ?? ""}>
                <UserIcon className="h-4 w-4" /> Account
              </Link>
              <button onClick={signOut} className="rounded-full p-2 hover:bg-secondary" aria-label="Sign out" title="Sign out">
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <Link to="/auth" className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground">
              <UserIcon className="h-4 w-4" /> Sign in
            </Link>
          )}
          <Link to="/basket" className="relative rounded-full p-2 transition-colors hover:bg-secondary" aria-label="Basket">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs font-semibold text-primary-foreground">
                {count}
              </span>
            )}
          </Link>
          <button className="rounded-full p-2 hover:bg-secondary xl:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col border-t px-4 py-3 xl:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 text-muted-foreground data-[status=active]:text-primary" activeOptions={{ exact: n.to === "/" }}>
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <p className="flex items-center gap-2 font-display text-lg font-medium"><Droplets className="h-5 w-5 text-primary" /> {BRAND}</p>
          <p className="mt-3 text-sm text-muted-foreground">Honest pricing. Transparent builds. A personal experience from first visit to long after delivery.</p>
        </div>
        {([
          { h: "Shop", l:  [["/prebuilt", "Prebuilt PCs"], ["/components", "Components"], ["/custom-orders", "Custom Orders"]] },
          { h: "Services", l: [["/consultation", "Setup Consultation"], ["/contact", "Special Orders"], ["/contact", "Product Support"]] },
          { h: "Company", l: [["/about", "About Us"], ["/reviews", "Reviews"], ["/faqs", "FAQs"]] },
        ] as { h: string; l: [string, string][] }[]).map((col) => (
          <div key={col.h}>
            <p className="text-sm font-semibold">{col.h}</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {col.l.map(([to, label]) => (
                <li key={label}><Link to={to} className="hover:text-primary">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="pb-8 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} {BRAND}. Prices reflect current market and supplier costs.</p>
    </footer>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 pt-16 animate-rise">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold md:text-6xl">{title}</h1>
      {children && <div className="mt-4 max-w-2xl text-lg text-muted-foreground">{children}</div>}
    </section>
  );
}
