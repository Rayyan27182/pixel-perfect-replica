/** UK retail snapshot, checked 29 November 2026. Not a live supplier feed. */
export const PRICE_CHECKED_ON = "29 November 2026";
export const PRICE_SOURCES = {
  gpu: "https://www.specprice.co.uk/gpus/",
  cpu: "https://www.specprice.co.uk/cpu/",
  ram: "https://www.specprice.co.uk/ram/",
  ssd: "https://www.specprice.co.uk/ssd/",
  cooling: "https://www.scan.co.uk/products/arctic-liquid-freezer-iii-pro-360-black",
};

// Model-level comparisons: board partner, retailer and warranty may differ.
const modelPrices: Record<string, number> = {
  "Ryzen 5 5600": 124.99, "Ryzen 5 5600X": 136.95,
  "Ryzen 5 7500F": 181.62, "Ryzen 5 7600": 169.99, "Ryzen 5 7600X": 139.99,
  "Ryzen 5 9600X": 164.99, "Ryzen 7 7700": 244.99, "Ryzen 7 7700X": 247.04,
  "Ryzen 7 7800X3D": 259.99, "Ryzen 7 9700X": 244.99, "Ryzen 7 9800X3D": 338.99,
  "Ryzen 9 9900X": 289.98, "Ryzen 9 9950X": 449.99, "Ryzen 9 9950X3D": 499.99,
  "Core i3-12100F": 90.95, "Core i5-14600K": 239.99, "Core Ultra 7 265K": 299.99,
  "RTX 5060 8GB": 431.99, "RTX 5060 Ti 8GB": 448.99,
  "RTX 5060 Ti 16GB": 699.98, "RTX 5070 12GB": 769.99,
  "RTX 5070 Ti 16GB": 1199.99, "RTX 5080 16GB": 1559.99, "RTX 5090 32GB": 6299.99,
  "RX 7600 8GB": 359.99, "RX 9060 XT 8GB": 449.99,
  "RX 9060 XT 16GB": 649.99, "RX 9070 16GB": 767.99, "RX 9070 XT 16GB": 827.99,
  "RX 7900 XTX 24GB": 991.48, "Arc B570 10GB": 299.99, "Arc B580 12GB": 499.99,
};

export type PriceBasis = "Model comparison" | "Market estimate";
export function componentPricing(name: string, category: string, reference: number): { price: number; basis: PriceBasis; source?: string } {
  const model = name.replace(/^(AMD |NVIDIA |Intel )/, "").replace(/^Radeon /, "");
  const quote = modelPrices[model];
  if (quote !== undefined) return { price: Math.round(quote), basis: "Model comparison", source: category === "Processors" ? PRICE_SOURCES.cpu : PRICE_SOURCES.gpu };
  if (category === "Memory") {
    const capacity = Number(name.match(/(\d+)GB/)?.[1] ?? 32);
    // Comparable kits, not claims of exact SKU quotes. DDR5 32GB £449.99;
    // DDR4 16GB £99.95 / 32GB £199.99 / 64GB £439.99.
    const rate = name.includes("DDR5") ? 449.99 / 32 : capacity >= 64 ? 439.99 / 64 : 199.99 / 32;
    return { price: Math.round(capacity * rate), basis: "Market estimate", source: PRICE_SOURCES.ram };
  }
  if (category === "Storage" && name.includes("NVMe")) {
    const tb = Number(name.match(/(\d+)TB/)?.[1] ?? 0.5);
    const premium = name.includes("990 Pro") || name.includes("SN850X") || name.includes("T500");
    const price = premium ? (tb === 1 ? 226 : tb === 2 ? 400 : 650) : (tb <= 0.5 ? 90 : tb === 1 ? 130 : tb === 2 ? 235 : 440);
    return { price, basis: "Market estimate", source: PRICE_SOURCES.ssd };
  }
  if (name === "Arctic Liquid Freezer III 360mm AIO") return { price: 70, basis: "Model comparison", source: PRICE_SOURCES.cooling };
  return { price: reference, basis: "Market estimate" };
}

export function completePcPrice(cpu: string, gpu: string, ram: string, storage: string, tier: string, customLoop: boolean, cpuFallback: number, gpuFallback: number) {
  const parts = componentPricing(cpu, "Processors", cpuFallback).price
    + componentPricing(gpu, "Graphics Cards", gpuFallback).price
    + componentPricing(ram, "Memory", 100).price
    + componentPricing(storage, "Storage", 100).price;
  // Motherboard, PSU, case, air cooler plus assembly/testing; custom loops extra.
  const chassis = tier === "Entry Level" ? 240 : tier === "Mid Range" ? 350 : tier === "High End" ? 470 : 600;
  return Math.ceil((parts + chassis + 150 + (customLoop ? 650 : 0)) / 50) * 50 - 1;
}