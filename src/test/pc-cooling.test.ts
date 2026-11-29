import { describe, expect, it } from "vitest";
import { pcs } from "@/lib/data";
import { coolingOptions, coolingTotal } from "@/lib/cooling";

describe("PC cooling", () => {
  it("includes water cooling only on the two water-cooled PCs", () => {
    expect(pcs.filter((pc) => pc.specs.cooling === "Custom loop").map((pc) => pc.name)).toEqual(["Water Cooled Gaming PC", "Limited Edition Showcase Build"]);
    expect(pcs.filter((pc) => pc.specs.cooling !== "Custom loop").every((pc) => pc.specs.cooling === "Air")).toBe(true);
  });
  it("offers cooling for PCs, not individual parts or already water-cooled PCs", () => {
    const items = [
      { id: "rtx-5070-gaming-pc|", name: "PC", price: 2000, qty: 1 },
      { id: "water-cooled-gaming-pc|", name: "Water PC", price: 4000, qty: 1 },
      { id: "nvidia-rtx-5070-12gb", name: "GPU", price: 770, qty: 1 },
    ];
    expect(coolingOptions(items).map((item) => item.id)).toEqual(["rtx-5070-gaming-pc|"]);
  });
  it("charges the selected upgrade per PC and removes it when unselected", () => {
    const items = [{ id: "rtx-5070-gaming-pc|", name: "PC", price: 2000, qty: 2 }];
    expect(coolingTotal(items, ["rtx-5070-gaming-pc|"])).toBe(198);
    expect(coolingTotal(items, [])).toBe(0);
  });
});