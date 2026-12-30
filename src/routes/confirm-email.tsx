import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/site/Layout";
import { supabase } from "@/integrations/supabase/client";
import { readEmailConfirmationAction } from "@/lib/auth-callback";

export const Route = createFileRoute("/confirm-email")({
  head: () => ({
    meta: [
      { title: "Confirm your email — KAZ Systems and Services" },
      { name: "description", content: "Complete your KAZ Systems and Services email confirmation." },
      { property: "og:title", content: "Confirm your email — KAZ Systems and Services" },
      { property: "og:description", content: "Complete your KAZ Systems and Services email confirmation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ConfirmEmailPage,
});

function ConfirmEmailPage() {
  const navigate = useNavigate();
  const started = useRef(false);
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("Confirming your email…");

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const completeConfirmation = async () => {
      try {
        const action = readEmailConfirmationAction(window.location.search, window.location.hash);
        if (action.kind === "error") throw new Error(action.message);

        // getSession also lets Supabase finish its automatic URL detection first.
        const { data: existing, error: sessionError } = await supabase.auth.getSession();
        if (sessionError) throw sessionError;

        if (!existing.session) {
          if (action.kind === "code") {
            const { error } = await supabase.auth.exchangeCodeForSession(action.code);
            if (error) throw error;
          } else if (action.kind === "otp") {
            const { error } = await supabase.auth.verifyOtp({ token_hash: action.tokenHash, type: action.type });
            if (error) throw error;
          } else if (action.kind === "hash") {
            const { error } = await supabase.auth.setSession({
              access_token: action.accessToken,
              refresh_token: action.refreshToken,
            });
            if (error) throw error;
          } else {
            throw new Error("This link is missing its confirmation code. Please request a new confirmation email.");
          }
        }

        const { data, error } = await supabase.auth.getUser();
        if (error) throw error;
        if (!data.user) throw new Error("Your email could not be confirmed. Please request a new confirmation email.");

        window.history.replaceState(null, "", "/confirm-email");
        setStatus("success");
        setMessage("Your email is confirmed and you're signed in. Taking you to your account…");
        toast.success("Email confirmed — you're signed in.");
        await navigate({ to: "/account", replace: true });
      } catch (error) {
        setStatus("error");
        setMessage(error instanceof Error && error.message
          ? `We couldn't confirm your email: ${error.message}`
          : "This confirmation link is invalid, expired, or has already been used. Please request a new one.");
      }
    };

    void completeConfirmation();
  }, [navigate]);

  return (
    <>
      <PageHeader eyebrow="Account" title={status === "error" ? "Email confirmation needs another link" : "Confirm your email"} />
      <div className="mx-auto max-w-md px-4">
        <p aria-live="polite" className="text-muted-foreground">{message}</p>
        {status === "error" && (
          <Link
            to="/auth"
            className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Back to sign in
          </Link>
        )}
      </div>
    </>
  );
}
