import { readEmailConfirmationAction } from "@/lib/auth-callback";

it("reads a PKCE confirmation code", () => {
  expect(readEmailConfirmationAction("?code=abc123", "")).toEqual({ kind: "code", code: "abc123" });
});

it("reads a sign-up token hash", () => {
  expect(readEmailConfirmationAction("?token_hash=hash123&type=signup", "")).toEqual({
    kind: "otp",
    tokenHash: "hash123",
    type: "signup",
  });
});

it("reads tokens from the URL fragment", () => {
  expect(readEmailConfirmationAction("", "#access_token=access&refresh_token=refresh")).toEqual({
    kind: "hash",
    accessToken: "access",
    refreshToken: "refresh",
  });
});

it("passes through an email-link error", () => {
  expect(readEmailConfirmationAction("?error=access_denied&error_description=Link+expired", "")).toEqual({
    kind: "error",
    message: "Link expired",
  });
});

it("rejects an unsupported token type", () => {
  expect(readEmailConfirmationAction("?token_hash=hash123&type=recovery", "").kind).toBe("error");
});

it("returns none when there is no confirmation data", () => {
  expect(readEmailConfirmationAction("", "").kind).toBe("none");
});
