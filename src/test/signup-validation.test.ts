import { describe, expect, it } from "vitest";
import { isValidUkPhone, POSTCODE_RE } from "@/lib/signup-validation";

describe("sign-up validation", () => {
  it("accepts real UK phone formats", () => {
    expect(isValidUkPhone("07700 900123")).toBe(true);
    expect(isValidUkPhone("+44 7700 900123")).toBe(true);
    expect(isValidUkPhone("020 7946 0958")).toBe(true);
  });
  it("rejects fake phone numbers", () => {
    expect(isValidUkPhone("12345")).toBe(false);
    expect(isValidUkPhone("0900000000000")).toBe(false);
  });
  it("checks postcode shape", () => {
    expect(POSTCODE_RE.test("SW1A 1AA")).toBe(true);
    expect(POSTCODE_RE.test("hello")).toBe(false);
  });
});
