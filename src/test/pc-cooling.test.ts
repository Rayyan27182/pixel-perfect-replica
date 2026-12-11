import { describe, expect, it } from "vitest";
import { pcs } from "@/lib/data";
import { coolingOptions, coolingTotal } from "@/lib/cooling";
import entryPhoto from "@/assets/realistic-pc-entry.jpg.asset.json";
import midPhoto from "@/assets/realistic-pc-mid.jpg.asset.json";
import highPhoto from "@/assets/realistic-pc-high-air.jpg.asset.json";
import enthusiastPhoto from "@/assets/realistic-pc-enthusiast-air.jpg.asset.json";
import waterPhoto from "@/assets/realistic-custom-loop.jpg.asset.json";

describe("PC cooling", () => {
  it("matches all 20 PC photos to their tier and standard cooling", () => {
    const photos = { "Entry Level": entryPhoto.url, "Mid Range": midPhoto.url, "High End": highPhoto.url, "Enthusiast": enthusiastPhoto.url };
    expect(pcs).toHaveLength(20);
    for (const pc of pcs) {
      expect(pc.image).toBe(pc.specs.cooling === "Custom loop" ? waterPhoto.url : photos[pc.tier]);
    }
    expect(pcs.filter((pc) => pc.image === waterPhoto.url).map((pc) => pc.name)).toEqual(["Water Cooled Gaming PC", "Limited Edition Showcase Build"]);
  });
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