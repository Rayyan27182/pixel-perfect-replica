import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — Clearwater Systems" },
      { name: "description", content: "Sign in or create your Clearwater Systems account." },
      { property: "og:title", content: "Sign in — Clearwater Systems" },
      { property: "og:description", content: "Sign in or create your account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: "", email: "", password: "", phone: "", address: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    if (mode === "up") {
      const { error } = await supabase.auth.signUp({
        email: f.email.trim(),
        password: f.password,
        options: {
          emailRedirectTo: window.location.origin,
          data: { full_name: f.name.trim(), phone: f.phone.trim(), address: f.address.trim() },
        },
      });
      setBusy(false);
      if (error) { toast.error(error.message); return; }
      setSent(true);
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email: f.email.trim(), password: f.password });
      setBusy(false);
      if (error) { toast.error(error.message); return; }
      toast.success("Signed in");
      navigate({ to: "/" });
    }
  };

  const google = async () => {
    const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (r.error) { toast.error("Google sign-in failed"); return; }
    if (r.redirected) return;
    navigate({ to: "/" });
  };

  if (sent)
    return (
      <>
        <PageHeader eyebrow="Account" title="Check your email" />
        <p className="mx-auto max-w-md px-4 text-muted-foreground">
          We've sent a confirmation email to <b>{f.email}</b>. Click the link inside to finish creating your account.
        </p>
      </>
    );

  return (
    <>
      <PageHeader eyebrow="Account" title={mode === "in" ? "Sign in" : "Create your account"} />
      <div className="mx-auto max-w-md px-4">
        <button
          type="button"
          onClick={google}
          className="flex h-10 w-full items-center justify-center gap-[10px] rounded-md border border-[#747775] bg-[#FFFFFF] px-3 text-sm font-medium text-[#1F1F1F]"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.730-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.770 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
          Continue with Google
        </button>
        <p className="my-6 text-center text-xs text-muted-foreground">or with email</p>
        <form onSubmit={submit} className="space-y-4">
          {mode === "up" && (
            <>
              <div><Label>Full name</Label><Input required maxLength={100} value={f.name} onChange={set("name")} /></div>
              <div><Label>Phone</Label><Input type="tel" maxLength={30} value={f.phone} onChange={set("phone")} /></div>
              <div><Label>Address</Label><Input maxLength={300} value={f.address} onChange={set("address")} /></div>
            </>
          )}
          <div><Label>Email</Label><Input type="email" required value={f.email} onChange={set("email")} /></div>
          <div><Label>Password</Label><Input type="password" required minLength={6} value={f.password} onChange={set("password")} /></div>
          <Button type="submit" className="w-full" disabled={busy}>{mode === "in" ? "Sign in" : "Create account"}</Button>
        </form>
        <button className="mt-4 w-full text-sm text-primary" onClick={() => setMode(mode === "in" ? "up" : "in")}>
          {mode === "in" ? "New here? Create an account" : "Already have an account? Sign in"}
        </button>
      </div>
    </>
  );
}
