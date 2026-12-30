import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { KeyRound, Mail, Phone, ShieldCheck, Smartphone, LogOut, Save } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/site/Layout";
import { PasswordMeter } from "@/components/site/PasswordMeter";
import { PasswordInput } from "@/components/site/PasswordInput";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { passwordStrength } from "@/lib/password-strength";
import { EMAIL_RE, isValidUkPhone } from "@/lib/signup-validation";
import {
  getAccountSecurityEvents,
  recordAccountSecurityEvent,
  type SecurityEvent,
} from "@/lib/account-security.functions";

export const Route = createFileRoute("/_authenticated/account")({
  head: () => ({
    meta: [
      { title: "Account settings — KAZ Systems and Services" },
      { name: "description", content: "Manage your KAZ Systems and Services sign-in, contact details and account security." },
      { property: "og:title", content: "Account settings — KAZ Systems and Services" },
      { property: "og:description", content: "Manage your account details and security settings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AccountPage,
});

type Factor = { id: string; friendly_name?: string; status: string };

const eventNames: Record<string, string> = {
  signed_in: "Signed in",
  new_device_sign_in: "New device sign-in",
  profile_updated: "Profile updated",
  password_changed: "Password changed",
  email_change_requested: "Email change requested",
  phone_updated: "Phone number updated",
  two_factor_enabled: "Two-factor authentication enabled",
  two_factor_disabled: "Two-factor authentication disabled",
  other_sessions_signed_out: "Other sessions signed out",
};

function AccountPage() {
  const { user, ready } = useAuth();
  const [profile, setProfile] = useState({ full_name: "", phone: "", address: "" });
  const [originalPhone, setOriginalPhone] = useState("");
  const [events, setEvents] = useState<SecurityEvent[]>([]);
  const [factors, setFactors] = useState<Factor[]>([]);
  const [newEmail, setNewEmail] = useState("");
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [enrolment, setEnrolment] = useState<{ factorId: string; secret: string; code: string } | null>(null);
  const [disableCode, setDisableCode] = useState("");
  const [busy, setBusy] = useState("");

  const loadEvents = async () => {
    try {
      setEvents(await getAccountSecurityEvents());
    } catch {
      toast.error("Account activity could not be loaded.");
    }
  };

  const loadFactors = async () => {
    const { data, error } = await supabase.auth.mfa.listFactors();
    if (!error) setFactors(data.totp);
  };

  useEffect(() => {
    if (!user) return;
    let active = true;
    void supabase.from("profiles").select("full_name, phone, address").eq("id", user.id).maybeSingle().then(({ data, error }) => {
      if (!active) return;
      if (error) {
        toast.error("Your profile could not be loaded.");
        return;
      }
      const next = { full_name: data?.full_name ?? "", phone: data?.phone ?? "", address: data?.address ?? "" };
      setProfile(next);
      setOriginalPhone(next.phone);
    });
    setNewEmail(user.email ?? "");
    void loadEvents();
    void loadFactors();
    return () => { active = false; };
  }, [user?.id]);

  if (!ready || !user) return <div className="mx-auto max-w-5xl px-4 py-20 text-muted-foreground">Loading your account…</div>;

  const verifiedFactor = factors.find((factor) => factor.status === "verified");

  const log = async (eventType: "password_changed" | "email_change_requested" | "phone_updated" | "two_factor_enabled" | "two_factor_disabled" | "other_sessions_signed_out") => {
    try {
      await recordAccountSecurityEvent({ data: { eventType } });
      await loadEvents();
    } catch {
      toast.error("The change succeeded, but its activity entry could not be saved.");
    }
  };

  const saveProfile = async (event: React.FormEvent) => {
    event.preventDefault();
    if (profile.phone && !isValidUkPhone(profile.phone)) {
      toast.error("Use a valid UK phone number, or leave the phone field empty.");
      return;
    }
    if (profile.address.trim().length < 5) {
      toast.error("Please enter your delivery address.");
      return;
    }
    setBusy("profile");
    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      full_name: profile.full_name.trim(),
      phone: profile.phone.trim() || null,
      address: profile.address.trim(),
    });
    setBusy("");
    if (error) {
      toast.error(error.message);
      return;
    }
    if (originalPhone !== profile.phone.trim()) {
      await log("phone_updated");
      setOriginalPhone(profile.phone.trim());
    }
    toast.success("Account details saved.");
    await loadEvents();
  };

  const changeEmail = async (event: React.FormEvent) => {
    event.preventDefault();
    const email = newEmail.trim();
    if (!EMAIL_RE.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setBusy("email");
    const { error } = await supabase.auth.updateUser({ email });
    setBusy("");
    if (error) {
      toast.error(error.message);
      return;
    }
    await log("email_change_requested");
    toast.success("Check your email to confirm the address change.");
  };

  const changePassword = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!passwordStrength(passwords.next).ok) {
      toast.error("Please meet every new-password requirement.");
      return;
    }
    if (passwords.next !== passwords.confirm) {
      toast.error("The new passwords do not match.");
      return;
    }
    setBusy("password");
    const { error } = await supabase.auth.updateUser({
      password: passwords.next,
      current_password: passwords.current,
    });
    if (error) {
      setBusy("");
      toast.error(error.message);
      return;
    }
    await supabase.auth.signOut({ scope: "others" });
    setBusy("");
    setPasswords({ current: "", next: "", confirm: "" });
    await log("password_changed");
    await log("other_sessions_signed_out");
    toast.success("Password changed. Your other sessions have been signed out.");
  };

  const startEnrolment = async () => {
    setBusy("enrol");
    const { data, error } = await supabase.auth.mfa.enroll({
      factorType: "totp",
      friendlyName: "KAZ Systems and Services",
    });
    setBusy("");
    if (error) {
      toast.error(error.message);
      return;
    }
    setEnrolment({ factorId: data.id, secret: data.totp.secret, code: "" });
  };

  const verifyEnrolment = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!enrolment) return;
    setBusy("verify-enrolment");
    const { error } = await supabase.auth.mfa.challengeAndVerify({
      factorId: enrolment.factorId,
      code: enrolment.code,
    });
    setBusy("");
    if (error) {
      toast.error(error.message);
      return;
    }
    setEnrolment(null);
    await loadFactors();
    await log("two_factor_enabled");
    toast.success("Two-factor authentication is now on.");
  };

  const disableTwoFactor = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!verifiedFactor) return;
    setBusy("disable-two-factor");
    const { error: verificationError } = await supabase.auth.mfa.challengeAndVerify({
      factorId: verifiedFactor.id,
      code: disableCode,
    });
    if (verificationError) {
      setBusy("");
      toast.error(verificationError.message);
      return;
    }
    const { error } = await supabase.auth.mfa.unenroll({ factorId: verifiedFactor.id });
    setBusy("");
    if (error) {
      toast.error(error.message);
      return;
    }
    setDisableCode("");
    await loadFactors();
    await log("two_factor_disabled");
    toast.success("Two-factor authentication is now off.");
  };

  const signOutOthers = async () => {
    setBusy("sessions");
    const { error } = await supabase.auth.signOut({ scope: "others" });
    setBusy("");
    if (error) {
      toast.error(error.message);
      return;
    }
    await log("other_sessions_signed_out");
    toast.success("Other sessions have been signed out.");
  };

  return (
    <>
      <PageHeader eyebrow="Your account" title="Account settings">
        Manage your contact details, password and sign-in protection. Your password is never stored or shown in this account page.
      </PageHeader>
      <div className="mx-auto grid max-w-6xl gap-6 px-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Mail className="h-5 w-5 text-primary" /> Sign-in details</CardTitle>
            <CardDescription>Your email address and securely hidden password.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <Label>Email address</Label>
                <Badge variant={user.email_confirmed_at ? "secondary" : "outline"}>{user.email_confirmed_at ? "Verified" : "Unverified"}</Badge>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{user.email}</p>
            </div>
            <form onSubmit={changeEmail} className="space-y-3">
              <Label htmlFor="new-email">Change email address</Label>
              <Input id="new-email" type="email" required maxLength={255} value={newEmail} onChange={(event) => setNewEmail(event.target.value)} />
              <Button type="submit" variant="outline" disabled={busy === "email"}>Request email change</Button>
            </form>
            <div className="border-t pt-5">
              <Label htmlFor="hidden-password">Password</Label>
              <Input id="hidden-password" readOnly value="****************" className="mt-2 tracking-[0.3em]" aria-label="Password hidden" />
              <p className="mt-2 text-xs text-muted-foreground">Your password cannot be viewed. Set a new one below instead.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Phone className="h-5 w-5 text-primary" /> Contact and delivery</CardTitle>
            <CardDescription>Phone is optional and is used as a contact number, not for sign-in.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
              Phone status: <Badge variant="outline">{profile.phone ? (user.phone_confirmed_at ? "Verified" : "Unverified contact number") : "Not added"}</Badge>
            </div>
            <form onSubmit={saveProfile} className="space-y-4">
              <div><Label htmlFor="account-name">Full name</Label><Input id="account-name" required maxLength={100} value={profile.full_name} onChange={(event) => setProfile({ ...profile, full_name: event.target.value })} /></div>
              <div><Label htmlFor="account-phone">Phone (optional)</Label><Input id="account-phone" type="tel" maxLength={30} value={profile.phone} onChange={(event) => setProfile({ ...profile, phone: event.target.value })} /></div>
              <div><Label htmlFor="account-address">Delivery address</Label><Input id="account-address" required maxLength={300} value={profile.address} onChange={(event) => setProfile({ ...profile, address: event.target.value })} /></div>
              <Button type="submit" disabled={busy === "profile"}><Save className="mr-2 h-4 w-4" /> Save details</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><KeyRound className="h-5 w-5 text-primary" /> Change password</CardTitle>
            <CardDescription>Confirm your current password. Changing it signs out your other sessions.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={changePassword} className="space-y-4">
              <div><Label htmlFor="current-password">Current password</Label><PasswordInput id="current-password" required autoComplete="current-password" value={passwords.current} onChange={(event) => setPasswords({ ...passwords, current: event.target.value })} /></div>
              <div><Label htmlFor="new-password">New password</Label><PasswordInput id="new-password" required minLength={16} autoComplete="new-password" value={passwords.next} onChange={(event) => setPasswords({ ...passwords, next: event.target.value })} /><PasswordMeter value={passwords.next} /></div>
              <div><Label htmlFor="confirm-new-password">Confirm new password</Label><PasswordInput id="confirm-new-password" required minLength={16} autoComplete="new-password" value={passwords.confirm} onChange={(event) => setPasswords({ ...passwords, confirm: event.target.value })} /></div>
              <Button type="submit" disabled={busy === "password"}>Change password securely</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-primary" /> Two-factor authentication</CardTitle>
            <CardDescription>Add a six-digit authenticator-app code after your password when signing in.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Badge variant={verifiedFactor ? "secondary" : "outline"}>{verifiedFactor ? "Enabled" : "Not enabled"}</Badge>
            {!verifiedFactor && !enrolment && (
              <div>
                <p className="mb-4 text-sm text-muted-foreground">Use an authenticator app such as Google Authenticator, Microsoft Authenticator or 1Password.</p>
                <Button type="button" onClick={startEnrolment} disabled={busy === "enrol"}><Smartphone className="mr-2 h-4 w-4" /> Set up authenticator</Button>
              </div>
            )}
            {enrolment && (
              <form onSubmit={verifyEnrolment} className="space-y-4 rounded-lg border p-4">
                <p className="text-sm text-muted-foreground">In your authenticator app, choose manual setup and enter this key:</p>
                <code className="block break-all rounded-md bg-secondary p-3 text-sm tracking-wider">{enrolment.secret}</code>
                <div><Label htmlFor="enrolment-code">Six-digit code</Label><Input id="enrolment-code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={enrolment.code} onChange={(event) => setEnrolment({ ...enrolment, code: event.target.value.replace(/\D/g, "") })} /></div>
                <div className="flex flex-wrap gap-2"><Button type="submit" disabled={busy === "verify-enrolment"}>Verify and turn on</Button><Button type="button" variant="ghost" onClick={() => setEnrolment(null)}>Cancel</Button></div>
              </form>
            )}
            {verifiedFactor && (
              <form onSubmit={disableTwoFactor} className="space-y-3">
                <p className="text-sm text-muted-foreground">Enter a current authenticator code to turn off this protection.</p>
                <Label htmlFor="disable-code">Six-digit code</Label>
                <Input id="disable-code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required value={disableCode} onChange={(event) => setDisableCode(event.target.value.replace(/\D/g, ""))} />
                <Button type="submit" variant="outline" disabled={busy === "disable-two-factor"}>Turn off two-factor authentication</Button>
              </form>
            )}
            <div className="border-t pt-4">
              <Button type="button" variant="outline" onClick={signOutOthers} disabled={busy === "sessions"}><LogOut className="mr-2 h-4 w-4" /> Sign out other sessions</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Security activity</CardTitle>
            <CardDescription>Your latest sign-ins and account-security changes. Only you can see this history.</CardDescription>
          </CardHeader>
          <CardContent>
            {events.length === 0 ? (
              <p className="text-sm text-muted-foreground">No security activity has been recorded yet.</p>
            ) : (
              <ul className="divide-y">
                {events.map((item) => (
                  <li key={item.id} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-medium">{eventNames[item.event_type] ?? "Account activity"}</p>
                      <p className="text-xs text-muted-foreground">{item.device_label ?? item.detail}</p>
                    </div>
                    <time className="text-xs text-muted-foreground" dateTime={item.created_at}>
                      {new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(item.created_at))}
                    </time>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
