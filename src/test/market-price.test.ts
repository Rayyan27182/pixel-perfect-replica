import { describe, expect, it } from "vitest";
import { components, pcs } from "@/lib/data";
import { componentPricing } from "@/lib/market-prices";

describe("component market pricing", () => {
  it("uses the checked RTX 5070 model price instead of blanket MSRP markup", () => {
    expect(componentPricing("NVIDIA RTX 5070 12GB", "Graphics Cards", 529).price).toBe(770);
  });
  it("allows discounted CPUs below the old reference price", () => {
    expect(componentPricing("AMD Ryzen 7 9800X3D", "Processors", 449).price).toBe(339);
  });
  it("prices complete RTX 5090 builds above the compared GPU cost", () => {
    const flagship = pcs.find((pc) => pc.name === "Flagship Performance PC");
    expect(flagship?.price).toBeGreaterThan(6300);
  });
  it("lists at least 200 extra parts beyond the original 19", () => {
    expect(components.length).toBeGreaterThanOrEqual(219);
  });
});
