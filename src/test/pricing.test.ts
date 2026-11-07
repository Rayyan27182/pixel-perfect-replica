import { describe, expect, it } from "vitest";
import { consultationPrice } from "@/lib/pricing";

describe("consultation pricing", () => {
  it("costs £100 within the standard area", () => {
    expect(consultationPrice(0)).toBe(100);
  });
  it("adds £0.50 per mile beyond the standard area", () => {
    expect(consultationPrice(30)).toBe(115);
  });
});
