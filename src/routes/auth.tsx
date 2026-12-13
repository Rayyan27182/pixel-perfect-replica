import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { PasswordMeter } from "@/components/site/PasswordMeter";
import { passwordStrength } from "@/lib/password-strength";
import { EMAIL_RE, POSTCODE_RE, emailDomainExists, isValidUkPhone, postcodeExists } from "@/lib/signup-validation";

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
  const [unconfirmed, setUnconfirmed] = useState(false);
  const [mfa, setMfa] = useState<{ factorId: string; challengeId: string } | null>(null);
  const [mfaCode, setMfaCode] = useState("");
  const [f, setF] = useState({ name: "", email: "", password: "", phone: "", address: "", postcode: "" });
  const set = (key: keyof typeof f) => (event: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [key]: event.target.value });

  const finishSignIn = async () => {
    toast.success("Signed in");
    await navigate({ to: "/account" });
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    const email = f.email.trim();
    const fail = (message: string) => { setBusy(false); toast.error(message); };
    if (!EMAIL_RE.test(email)) return fail("Please enter a valid email address.");
    if (mode === "up") {
      if (!passwordStrength(f.password).ok) return fail("Please meet every password requirement below.");
      if (f.phone.trim() && !isValidUkPhone(f.phone)) return fail("Use a valid UK phone number, or leave the optional phone field empty.");
      if (f.address.trim().length < 5) return fail("Please enter your street address.");
      if (!POSTCODE_RE.test(f.postcode.trim())) return fail("Please enter a valid UK postcode.");
      const [emailOk, postcodeOk] = await Promise.all([emailDomainExists(email), postcodeExists(f.postcode)]);
      if (!emailOk) return fail("That email address doesn't exist — its domain can't receive mail.");
      if (!postcodeOk) return fail("That postcode doesn't exist. Please check your address.");
      const { data, error } = await supabase.auth.signUp({
        email,
        password: f.password,
        options: {
          emailRedirectTo: window.location.origin,
          data: { full_name: f.name.trim(), phone: f.phone.trim() || null, address: `${f.address.trim()}, ${f.postcode.trim().toUpperCase()}` },
        },
      });
      setBusy(false);
      if (error) { toast.error(error.message); return; }
      if (data.user && data.user.identities?.length === 0) {
        toast.error("An account with this email already exists. Please sign in instead.");
        setMode("in");
        return;
      }
      setSent(true);
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password: f.password });
      if (error) {
        setBusy(false);
        if (/not confirmed/i.test(error.message)) {
          setUnconfirmed(true);
          toast.error("Your account exists but isn't confirmed yet. Check your email for the link.");
        } else if (/invalid login/i.test(error.message)) {
          toast.error("No account matches that email and password.");
        } else toast.error(error.message);
        return;
      }
      const { data: assurance, error: assuranceError } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      if (assuranceError) {
        setBusy(false);
        toast.error(assuranceError.message);
        return;
      }
      if (assurance.nextLevel === "aal2" && assurance.currentLevel !== "aal2") {
        const { data: factors, error: factorsError } = await supabase.auth.mfa.listFactors();
        const factor = factors?.totp.find((item) => item.status === "verified");
        if (factorsError || !factor) {
          setBusy(false);
          toast.error("Your authenticator setup could not be found. Please contact support.");
          return;
        }
        const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({ factorId: factor.id });
        setBusy(false);
        if (challengeError) {
          toast.error(challengeError.message);
          return;
        }
        setMfa({ factorId: factor.id, challengeId: challenge.id });
        return;
      }
      setBusy(false);
      await finishSignIn();
    }
  };

  const verifyMfa = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!mfa) return;
    setBusy(true);
    const { error } = await supabase.auth.mfa.verify({
      factorId: mfa.factorId,
      challengeId: mfa.challengeId,
      code: mfaCode,
    });
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    setMfa(null);
    setMfaCode("");
    await finishSignIn();
  };

  const cancelMfa = async () => {
    await supabase.auth.signOut();
    setMfa(null);
    setMfaCode("");
  };

  const forgot = async () => {
    const email = f.email.trim();
    if (!EMAIL_RE.test(email)) { toast.error("Enter your email above first."); return; }
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    if (error) toast.error(error.message); else toast.success("If that account exists, we've emailed a link to reset your password.");
  };

  const resend = async () => {
    const { error } = await supabase.auth.resend({ type: "signup", email: f.email.trim(), options: { emailRedirectTo: window.location.origin } });
    if (error) toast.error(error.message); else toast.success("Confirmation email sent again — check your inbox and spam.");
  };

  const google = async () => {
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (result.error) { toast.error("Google sign-in failed"); return; }
    if (result.redirected) return;
    await finishSignIn();
  };

  if (sent) {
    return (
      <>
        <PageHeader eyebrow="Account" title="Check your email" />
        <p className="mx-auto max-w-md px-4 text-muted-foreground">
          We've sent a confirmation email to <b>{f.email}</b>. Click the link inside to finish creating your account. Your account stays inactive until then.
        </p>
      </>
    );
  }

  if (mfa) {
    return (
      <>
        <PageHeader eyebrow="Account security" title="Enter your authenticator code">
          Your password was accepted. Enter the six-digit code from your authenticator app to finish signing in.
        </PageHeader>
        <form onSubmit={verifyMfa} className="mx-auto max-w-md space-y-4 px-4">
          <div>
            <Label htmlFor="mfa-code">Six-digit code</Label>
            <Input id="mfa-code" autoFocus inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={mfaCode} onChange={(event) => setMfaCode(event.target.value.replace(/\D/g, ""))} />
          </div>
          <Button type="submit" className="w-full" disabled={busy}>Verify and sign in</Button>
          <Button type="button" variant="ghost" className="w-full" onClick={cancelMfa}>Cancel sign-in</Button>
        </form>
      </>
    );
  }

  return (
    <>
      <PageHeader eyebrow="Account" title={mode === "in" ? "Sign in" : "Create your account"} />
      <div className="mx-auto max-w-md px-4">
        <button
          type="button"
          onClick={google}
          className="flex h-10 w-full items-center justify-center gap-[10px] rounded-md border border-input bg-card px-3 text-sm font-medium text-card-foreground"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.730-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.770 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
          Continue with Google
        </button>
        <p className="my-6 text-center text-xs text-muted-foreground">or with email</p>
        <form onSubmit={submit} className="space-y-4">
          {mode === "up" && (
            <>
              <div><Label>Full name</Label><Input required maxLength={100} value={f.name} onChange={set("name")} /></div>
              <div><Label>Phone (optional)</Label><Input type="tel" maxLength={30} value={f.phone} onChange={set("phone")} /></div>
              <div><Label>Street address</Label><Input required maxLength={300} value={f.address} onChange={set("address")} /></div>
              <div><Label>Postcode</Label><Input required maxLength={10} value={f.postcode} onChange={set("postcode")} /></div>
            </>
          )}
          <div><Label>Email</Label><Input type="email" required value={f.email} onChange={set("email")} /></div>
          <div><Label>Password</Label><Input type="password" required minLength={mode === "up" ? 16 : 6} autoComplete={mode === "up" ? "new-password" : "current-password"} value={f.password} onChange={set("password")} />{mode === "up" && <PasswordMeter value={f.password} />}</div>
          {mode === "in" && <button type="button" onClick={forgot} className="text-sm text-primary underline">Forgot password? Email me a reset link</button>}
          <Button type="submit" className="w-full" disabled={busy}>{mode === "in" ? "Sign in" : "Create account"}</Button>
        </form>
        {unconfirmed && mode === "in" && (
          <button type="button" className="mt-3 w-full text-sm underline" onClick={resend}>Resend confirmation email</button>
        )}
        <button className="mt-4 w-full text-sm text-primary" onClick={() => setMode(mode === "in" ? "up" : "in")}>
          {mode === "in" ? "New here? Create an account" : "Already have an account? Sign in"}
        </button>
      </div>
    </>
  );
}
