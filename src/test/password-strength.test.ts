import { describe, expect, it } from "vitest";
import { passwordStrength } from "@/lib/password-strength";

const valid = "ABCDEfg---12$*!@";

describe("password requirements", () => {
  it("accepts a password meeting every rule and labels it Military Grade", () => {
    expect(passwordStrength(valid)).toMatchObject({ ok: true, label: "Military Grade", score: 4 });
  });
  it("requires at least 16 characters", () => {
    expect(passwordStrength("ABCDEf--12$*!").unmet.map((rule) => rule.id)).toContain("length");
  });
  it("requires five uppercase letters", () => {
    expect(passwordStrength("ABCDefghi---12$*!").unmet.map((rule) => rule.id)).toContain("uppercase");
  });
  it("requires two lowercase letters", () => {
    expect(passwordStrength("ABCDEfG---12$*!").unmet.map((rule) => rule.id)).toContain("lowercase");
  });
  it("requires three dashes", () => {
    expect(passwordStrength("ABCDEfg--12$*!").unmet.map((rule) => rule.id)).toContain("dashes");
  });
  it("requires two numbers", () => {
    expect(passwordStrength("ABCDEfg---1a$*!").unmet.map((rule) => rule.id)).toContain("numbers");
  });
  it("requires three special characters separate from dashes", () => {
    expect(passwordStrength("ABCDEfg---12$*a").unmet.map((rule) => rule.id)).toContain("special");
  });
  it("reports unmet rules live and rejects incomplete passwords", () => {
    const result = passwordStrength("password");
    expect(result.ok).toBe(false);
    expect(result.unmet.length).toBeGreaterThan(1);
    expect(result.label).toBe("Weak");
  });
});
