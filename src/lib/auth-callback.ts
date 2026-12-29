export type EmailConfirmationAction =
  | { kind: "code"; code: string }
  | { kind: "otp"; tokenHash: string; type: "signup" | "email" }
  | { kind: "hash"; accessToken: string; refreshToken: string }
  | { kind: "error"; message: string }
  | { kind: "none" };

/** Read the different URL shapes Supabase uses for email confirmation links. */
export function readEmailConfirmationAction(search: string, hash: string): EmailConfirmationAction {
  const query = new URLSearchParams(search);
  const fragment = new URLSearchParams(hash.startsWith("#") ? hash.slice(1) : hash);
  const error = query.get("error") ?? fragment.get("error");
  if (error) {
    return {
      kind: "error",
      message: query.get("error_description") ?? fragment.get("error_description") ?? error,
    };
  }

  const code = query.get("code");
  if (code) return { kind: "code", code };

  const tokenHash = query.get("token_hash");
  if (tokenHash) {
    const type = query.get("type");
    if (type !== "signup" && type !== "email") {
      return { kind: "error", message: "This email confirmation link is not supported." };
    }
    return { kind: "otp", tokenHash, type };
  }

  const accessToken = fragment.get("access_token");
  const refreshToken = fragment.get("refresh_token");
  if (accessToken && refreshToken) return { kind: "hash", accessToken, refreshToken };

  return { kind: "none" };
}
