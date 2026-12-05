import { describe, expect, it } from "vitest";
import { passwordStrength } from "@/lib/password-strength";

describe("password strength", () => {
  it("rejects short or simple passwords", () => {
    expect(passwordStrength("abc").ok).toBe(false);
    expect(passwordStrength("password").ok).toBe(false);
  });
  it("accepts mixed passwords of 8+ characters", () => {
    expect(passwordStrength("Clear2water").ok).toBe(true);
    expect(passwordStrength("Clear-Water-2026!").label).toBe("Strong");
  });
});
