import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type SecurityEvent = {
  id: string;
  event_type: string;
  detail: string;
  device_label: string | null;
  created_at: string;
};

const eventDetails = {
  password_changed: "Password changed",
  email_change_requested: "Email address change requested",
  phone_updated: "Phone number updated",
  two_factor_enabled: "Authenticator two-factor authentication enabled",
  two_factor_disabled: "Authenticator two-factor authentication disabled",
  other_sessions_signed_out: "Other sessions signed out",
} as const;

const securityEventSchema = z.object({
  eventType: z.enum([
    "password_changed",
    "email_change_requested",
    "phone_updated",
    "two_factor_enabled",
    "two_factor_disabled",
    "other_sessions_signed_out",
  ]),
});

export const getAccountSecurityEvents = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<SecurityEvent[]> => {
    const { data, error } = await context.supabase
      .from("account_security_events")
      .select("id, event_type, detail, device_label, created_at")
      .order("created_at", { ascending: false })
      .limit(40);
    if (error) throw new Error("Account activity could not be loaded.");
    return data;
  });

export const recordAccountSecurityEvent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(securityEventSchema)
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.from("account_security_events").insert({
      user_id: context.userId,
      event_type: data.eventType,
      detail: eventDetails[data.eventType],
    });
    if (error) throw new Error("The security event could not be recorded.");
    return { recorded: true };
  });

function describeDevice(userAgent: string): string {
  const browser = /Edg\//.test(userAgent)
    ? "Edge"
    : /Firefox\//.test(userAgent)
      ? "Firefox"
      : /Chrome\//.test(userAgent)
        ? "Chrome"
        : /Safari\//.test(userAgent)
          ? "Safari"
          : "Browser";
  const system = /Windows/i.test(userAgent)
    ? "Windows"
    : /Android/i.test(userAgent)
      ? "Android"
      : /iPhone|iPad/i.test(userAgent)
        ? "iOS"
        : /Mac OS X/i.test(userAgent)
          ? "macOS"
          : /Linux/i.test(userAgent)
            ? "Linux"
            : "unknown device";
  return `${browser} on ${system}`;
}

async function hashDevice(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export const recordSignIn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const userAgent = getRequest().headers.get("user-agent")?.slice(0, 300) ?? "Unknown browser";
    const deviceHash = await hashDevice(`${context.userId}:${userAgent}`);
    const deviceLabel = describeDevice(userAgent);
    const { count, error: lookupError } = await context.supabase
      .from("account_security_events")
      .select("id", { count: "exact", head: true })
      .eq("event_type", "signed_in")
      .eq("device_hash", deviceHash);
    if (lookupError) throw new Error("The sign-in device could not be checked.");
    const newDevice = count === 0;
    const { error } = await context.supabase.from("account_security_events").insert({
      user_id: context.userId,
      event_type: newDevice ? "new_device_sign_in" : "signed_in",
      detail: newDevice ? "Sign-in from a new browser or device" : "Successful sign-in",
      device_hash: deviceHash,
      device_label: deviceLabel,
    });
    if (error) throw new Error("The sign-in could not be recorded.");
    return { newDevice };
  });
