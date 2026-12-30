import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/site/Layout";
import { PasswordMeter } from "@/components/site/PasswordMeter";
import { PasswordInput } from "@/components/site/PasswordInput";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { passwordStrength } from "@/lib/password-strength";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [
    { title: "Reset password — KAZ Systems and Services" },
    { name: "description", content: "Choose and confirm a new password for your KAZ Systems and Services account." },
    { property: "og:title", content: "Reset password — KAZ Systems and Services" },
    { property: "og:description", content: "Securely reset your KAZ Systems and Services account password." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: ResetPage,
});

function ResetPage() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((e) => { if (e === "PASSWORD_RECOVERY" || e === "SIGNED_IN") setReady(true); });
    supabase.auth.getSession().then(({ data }) => { if (data.session) setReady(true); });
    return () => data.subscription.unsubscribe();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordStrength(pw).ok) { toast.error("Please choose a stronger password."); return; }
    if (pw !== pw2) { toast.error("The passwords don't match."); return; }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Password changed — you're signed in.");
    navigate({ to: "/" });
  };

  return (
    <>
      <PageHeader eyebrow="Account" title="Choose a new password" />
      <div className="mx-auto max-w-md px-4">
        {!ready ? (
          <p className="text-muted-foreground">Open this page from the reset link in your email. If the link expired, request a new one from the sign-in page.</p>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <div><Label htmlFor="pw">New password</Label><PasswordInput id="pw" required autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} /><PasswordMeter value={pw} /></div>
            <div><Label htmlFor="pw2">Confirm new password</Label><PasswordInput id="pw2" required autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} />
              {pw2 && pw !== pw2 && <p className="mt-1 text-xs text-red-500">Passwords don't match.</p>}</div>
            <Button type="submit" className="w-full" disabled={busy}>Change password</Button>
          </form>
        )}
      </div>
    </>
  );
}
