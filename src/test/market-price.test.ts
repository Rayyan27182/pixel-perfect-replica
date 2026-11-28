import { describe, expect, it } from "vitest";
import { components, marketPrice } from "@/lib/data";

describe("component market pricing", () => {
  it("charges 18% above launch MSRP", () => {
    expect(marketPrice(100)).toBe(118);
  });
  it("lists at least 200 extra parts beyond the original 19", () => {
    expect(components.length).toBeGreaterThanOrEqual(219);
  });
});
