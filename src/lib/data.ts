import pcEntry from "@/assets/realistic-pc-entry.jpg.asset.json";
import pcMid from "@/assets/realistic-pc-mid.jpg.asset.json";
import pcHigh from "@/assets/realistic-pc-high-air.jpg.asset.json";
import pcEnthusiast from "@/assets/realistic-pc-enthusiast-air.jpg.asset.json";
import pcWater from "@/assets/realistic-custom-loop.jpg.asset.json";
import { componentPricing, completePcPrice, type PriceBasis } from "@/lib/market-prices";

export const BRAND = "KAZ Systems and Services";

export type Tier = "Entry Level" | "Mid Range" | "High End" | "Enthusiast";

export interface PC {
  id: string;
  name: string;
  tier: Tier;
  price: number;
  image: string;
  tagline: string;
  specs: { cpu: string; gpu: string; ram: string; storage: string; cooling: string; psu: string; case: string };
  benchmarks: { game: string; res: string; fps: number }[];
  delivery: string;
  bestseller: boolean;
}

const tierImages: Record<Tier, string> = {
  "Entry Level": pcEntry.url, "Mid Range": pcMid.url, "High End": pcHigh.url, "Enthusiast": pcEnthusiast.url,
};

type Raw = [string, Tier, number, string, string, string, string, string, string, number, boolean?];
const raw: Raw[] = [
  ["Starter Gaming PC", "Entry Level", 649, "Ryzen 5 5600", "RTX 3050 6GB", "16GB DDR4", "500GB NVMe", "Air", "Your first proper gaming PC.", 75],
  ["Esports Gaming PC", "Entry Level", 749, "Ryzen 5 7500F", "RX 7600 8GB", "16GB DDR5", "1TB NVMe", "Air", "High frame rates for competitive titles.", 140, true],
  ["Budget Gaming PC", "Entry Level", 599, "Intel Core i3-12100F", "RX 6600 8GB", "16GB DDR4", "500GB NVMe", "Air", "Honest performance at the lowest sensible price.", 70],
  ["Streaming Starter PC", "Entry Level", 829, "Ryzen 5 7600", "RTX 4060 8GB", "32GB DDR5", "1TB NVMe", "Air", "Game and stream without dropped frames.", 95],
  ["RTX 5060 Gaming PC", "Mid Range", 949, "Ryzen 5 7600", "RTX 5060 8GB", "32GB DDR5", "1TB NVMe", "Air", "Smooth 1080p ultra in modern titles.", 110, true],
  ["RTX 5070 Gaming PC", "Mid Range", 1249, "Ryzen 7 7700", "RTX 5070 12GB", "32GB DDR5", "1TB NVMe", "Air", "The sweet spot for 1440p gaming.", 120, true],
  ["Ryzen Performance PC", "Mid Range", 1149, "Ryzen 7 7800X3D", "RX 9060 XT 16GB", "32GB DDR5", "1TB NVMe", "Air", "Built around the best gaming CPU.", 125],
  ["Competitive Gaming PC", "Mid Range", 1099, "Ryzen 7 7700", "RTX 5060 Ti 16GB", "32GB DDR5", "1TB NVMe", "Air", "Tuned for low latency and high refresh.", 220],
  ["Triple Monitor Ready PC", "Mid Range", 1349, "Ryzen 7 7700", "RX 9070 16GB", "32GB DDR5", "2TB NVMe", "Air", "Enough outputs and power for sim rigs.", 115],
  ["RTX 5070 Ti Gaming PC", "High End", 1699, "Ryzen 7 9700X", "RTX 5070 Ti 16GB", "32GB DDR5", "2TB NVMe", "Air", "High-refresh 1440p, comfortable 4K.", 150, true],
  ["RTX 5080 Gaming PC", "High End", 2199, "Ryzen 7 9800X3D", "RTX 5080 16GB", "32GB DDR5", "2TB NVMe", "Air", "Uncompromising 4K performance.", 135],
  ["1440p Ultra Gaming PC", "High End", 1599, "Ryzen 7 7800X3D", "RX 9070 XT 16GB", "32GB DDR5", "2TB NVMe", "Air", "Max settings at 1440p, every game.", 145],
  ["High Refresh Rate Gaming PC", "High End", 1899, "Ryzen 7 9800X3D", "RTX 5070 Ti 16GB", "32GB DDR5", "2TB NVMe", "Air", "Built to feed 240Hz+ monitors.", 260],
  ["Streaming & Gaming PC", "High End", 1999, "Ryzen 9 9900X", "RTX 5070 Ti 16GB", "64GB DDR5", "2TB NVMe", "Air", "Twelve cores for gaming and encoding.", 140],
  ["4K Gaming PC", "Enthusiast", 2899, "Ryzen 7 9800X3D", "RTX 5080 16GB", "64GB DDR5", "4TB NVMe", "Air", "Native 4K at high refresh.", 110],
  ["RGB Showcase PC", "Enthusiast", 2499, "Ryzen 7 9800X3D", "RTX 5070 Ti 16GB", "32GB DDR5", "2TB NVMe", "Air", "Panoramic glass, fully synced lighting.", 150],
  ["Water Cooled Gaming PC", "Enthusiast", 3499, "Ryzen 9 9950X3D", "RTX 5080 16GB", "64GB DDR5", "4TB NVMe", "Custom loop", "Hand-bent hardline custom loop.", 145],
  ["Ultimate Gaming Rig", "Enthusiast", 3999, "Ryzen 7 9800X3D", "RTX 5090 32GB", "64GB DDR5", "4TB NVMe", "Air", "The fastest gaming PC we can build.", 175],
  ["Flagship Performance PC", "Enthusiast", 4499, "Ryzen 9 9950X3D", "RTX 5090 32GB", "96GB DDR5", "8TB NVMe", "Air", "Gaming, creating, everything at once.", 170],
  ["Limited Edition Showcase Build", "Enthusiast", 5299, "Ryzen 9 9950X3D", "RTX 5090 32GB", "96GB DDR5", "8TB NVMe", "Custom loop", "One-off showcase, numbered build plate.", 170],
];

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const pcs: PC[] = raw.map(([name, tier, price, cpu, gpu, ram, storage, cooling, tagline, fps], i) => ({
  id: slug(name),
  name,
  tier,
  price: completePcPrice(cpu, gpu, ram, storage, tier, cooling === "Custom loop", 125, gpu === "RTX 3050 6GB" ? 169 : gpu === "RTX 4060 8GB" ? 279 : gpu === "RX 6600 8GB" ? 199 : price * 0.4),
  image: cooling === "Custom loop" ? pcWater.url : tierImages[tier],
  tagline,
  bestseller: raw[i]?.[10] ?? false,
  specs: {
    cpu,
    gpu,
    ram,
    storage,
    cooling,
    psu: price > 2500 ? "1000W 80+ Gold" : price > 1300 ? "850W 80+ Gold" : "650W 80+ Bronze",
    case: "Airflow mesh mid-tower",
  },
  benchmarks: [
    { game: "Fortnite (Performance)", res: "1080p", fps: Math.round(fps * 1.9) },
    { game: "Cyberpunk 2077 (High)", res: tier === "Enthusiast" ? "4K" : tier === "High End" ? "1440p" : "1080p", fps: Math.round(fps * 0.6) },
    { game: "Counter-Strike 2", res: "1080p", fps: Math.round(fps * 2.6) },
  ],
  delivery: tier === "Enthusiast" ? "7–10 working days" : "3–5 working days",
}));

export const tiers: Tier[] = ["Entry Level", "Mid Range", "High End", "Enthusiast"];

export const upgrades = [
  { name: "Double the RAM", price: 79 },
  { name: "+2TB NVMe storage", price: 119 },
  { name: "Wi‑Fi 7 card", price: 45 },
  { name: "3-year collect & return warranty", price: 99 },
];

export interface Component {
  id: string;
  name: string;
  category: string;
  sub: string;
  /** Legacy reference used only where no current comparison exists. */
  msrp: number;
  priceBasis: PriceBasis;
  priceSource?: string;
  /** Catalogue price based on comparisons or labelled estimates. */
  price: number;
  stock: "In stock" | "Low stock" | "Pre-order";
  specs: string[];
}

const c = (name: string, category: string, sub: string, msrp: number, stock: Component["stock"], specs: string[]): Component => {
  const pricing = componentPricing(name, category, msrp);
  return {
    id: slug(name), name, category, sub, msrp, stock, specs,
    price: pricing.price, priceBasis: pricing.basis,
    ...(pricing.source ? { priceSource: pricing.source } : {}),
  };
};

const baseComponents: Component[] = [
  c("AMD Ryzen 7 9800X3D", "Processors", "AMD Ryzen", 449, "Low stock", ["8 cores / 16 threads", "AM5 socket", "96MB L3 cache", "120W TDP"]),
  c("AMD Ryzen 5 7600", "Processors", "AMD Ryzen", 169, "In stock", ["6 cores / 12 threads", "AM5 socket", "65W TDP"]),
  c("Intel Core Ultra 7 265K", "Processors", "Intel Core", 299, "In stock", ["20 cores", "LGA1851 socket", "125W TDP"]),
  c("Intel Core i5-14600K", "Processors", "Intel Core", 219, "In stock", ["14 cores / 20 threads", "LGA1700 socket"]),
  c("NVIDIA RTX 5080 16GB", "Graphics Cards", "NVIDIA", 999, "Low stock", ["16GB GDDR7", "DLSS 4", "360W TBP", "16-pin power"]),
  c("NVIDIA RTX 5070 12GB", "Graphics Cards", "NVIDIA", 529, "In stock", ["12GB GDDR7", "DLSS 4", "250W TBP"]),
  c("AMD Radeon RX 9070 XT 16GB", "Graphics Cards", "AMD Radeon", 599, "In stock", ["16GB GDDR6", "FSR 4", "304W TBP"]),
  c("AMD Radeon RX 9060 XT 16GB", "Graphics Cards", "AMD Radeon", 329, "In stock", ["16GB GDDR6", "FSR 4"]),
  c("32GB DDR5-6000 CL30 Kit", "Memory", "DDR5", 109, "In stock", ["2 × 16GB", "AMD EXPO / Intel XMP"]),
  c("16GB DDR4-3200 CL16 Kit", "Memory", "DDR4", 39, "In stock", ["2 × 8GB", "XMP 2.0"]),
  c("2TB PCIe 4.0 NVMe SSD", "Storage", "NVMe SSDs", 119, "In stock", ["7,000 MB/s read", "M.2 2280"]),
  c("1TB SATA SSD", "Storage", "SATA SSDs", 59, "In stock", ["560 MB/s read", "2.5-inch"]),
  c("4TB 7200rpm Hard Drive", "Storage", "Hard Drives", 89, "In stock", ["3.5-inch", "256MB cache"]),
  c("Dual-tower Air Cooler", "Cooling", "Air Coolers", 59, "In stock", ["Twin 120mm fans", "AM5 / LGA1851 ready"]),
  c("360mm AIO Liquid Cooler", "Cooling", "AIO Liquid Coolers", 119, "Low stock", ["3 × 120mm ARGB fans", "6-year warranty"]),
  c("850W 80+ Gold ATX 3.1 PSU", "Power Supplies", "Power Supplies", 109, "In stock", ["Fully modular", "Native 16-pin cable"]),
  c("Panoramic Glass Mid-Tower", "Cases", "Cases", 129, "In stock", ["Dual chamber", "Up to 10 fans"]),
  c("B650 Wi‑Fi Motherboard", "Motherboards", "Motherboards", 159, "In stock", ["AM5", "Wi‑Fi 6E", "PCIe 5.0 M.2"]),
  c("Z890 Wi‑Fi Motherboard", "Motherboards", "Motherboards", 249, "Pre-order", ["LGA1851", "Wi‑Fi 7", "Thunderbolt 4"]),
];

const stocks: Component["stock"][] = ["In stock", "In stock", "In stock", "Low stock", "In stock", "Pre-order"];
const P = (s: string): [string, number, string[]] => { const [n, p, sp] = s.split("|"); return [n ?? "", Number(p), (sp ?? "").split(",")]; };
const families: [string, string, string, string[]][] = [
  ["Processors", "AMD Ryzen", "AMD ", ["Ryzen 5 5500|89|6 cores / 12 threads,AM4 socket", "Ryzen 5 5600X|129|6 cores / 12 threads,AM4 socket", "Ryzen 7 5700X|159|8 cores / 16 threads,AM4 socket", "Ryzen 7 5800X3D|299|8 cores / 16 threads,AM4 socket,3D V-Cache", "Ryzen 5 7500F|149|6 cores / 12 threads,AM5 socket", "Ryzen 5 7600X|199|6 cores / 12 threads,AM5 socket", "Ryzen 7 7700|249|8 cores / 16 threads,AM5 socket", "Ryzen 7 7700X|269|8 cores / 16 threads,AM5 socket", "Ryzen 7 7800X3D|399|8 cores / 16 threads,AM5 socket,3D V-Cache", "Ryzen 9 7900X|349|12 cores / 24 threads,AM5 socket", "Ryzen 9 7950X|499|16 cores / 32 threads,AM5 socket", "Ryzen 5 9600X|229|6 cores / 12 threads,AM5 socket", "Ryzen 7 9700X|299|8 cores / 16 threads,AM5 socket", "Ryzen 9 9900X|429|12 cores / 24 threads,AM5 socket", "Ryzen 9 9950X|599|16 cores / 32 threads,AM5 socket", "Ryzen 9 9950X3D|699|16 cores / 32 threads,AM5 socket,3D V-Cache"]],
  ["Processors", "Intel Core", "Intel ", ["Core i3-12100F|79|4 cores / 8 threads,LGA1700 socket", "Core i5-12400F|119|6 cores / 12 threads,LGA1700 socket", "Core i5-13400F|169|10 cores / 16 threads,LGA1700 socket", "Core i5-14400F|189|10 cores / 16 threads,LGA1700 socket", "Core i7-14700K|379|20 cores / 28 threads,LGA1700 socket", "Core i9-14900K|529|24 cores / 32 threads,LGA1700 socket", "Core Ultra 5 245K|289|14 cores,LGA1851 socket", "Core Ultra 9 285K|579|24 cores,LGA1851 socket"]],
  ["Graphics Cards", "NVIDIA", "NVIDIA ", ["RTX 3050 6GB|169|6GB GDDR6,DLSS", "RTX 4060 8GB|279|8GB GDDR6,DLSS 3", "RTX 4060 Ti 16GB|399|16GB GDDR6,DLSS 3", "RTX 5060 8GB|269|8GB GDDR7,DLSS 4", "RTX 5060 Ti 8GB|349|8GB GDDR7,DLSS 4", "RTX 5060 Ti 16GB|399|16GB GDDR7,DLSS 4", "RTX 5070 Ti 16GB|729|16GB GDDR7,DLSS 4", "RTX 5090 32GB|1939|32GB GDDR7,DLSS 4,575W TBP"]],
  ["Graphics Cards", "AMD Radeon", "AMD ", ["Radeon RX 6600 8GB|199|8GB GDDR6,FSR", "Radeon RX 7600 8GB|249|8GB GDDR6,FSR 3", "Radeon RX 7600 XT 16GB|299|16GB GDDR6,FSR 3", "Radeon RX 7700 XT 12GB|399|12GB GDDR6,FSR 3", "Radeon RX 7800 XT 16GB|479|16GB GDDR6,FSR 3", "Radeon RX 7900 GRE 16GB|529|16GB GDDR6,FSR 3", "Radeon RX 7900 XTX 24GB|899|24GB GDDR6,FSR 3", "Radeon RX 9060 XT 8GB|279|8GB GDDR6,FSR 4", "Radeon RX 9070 16GB|529|16GB GDDR6,FSR 4"]],
  ["Graphics Cards", "Intel Arc", "Intel ", ["Arc B570 10GB|209|10GB GDDR6,XeSS 2", "Arc B580 12GB|249|12GB GDDR6,XeSS 2"]],
];
const sizes = (cat: string, sub: string, items: [string, number, string][]) => items.map(([n, p, sp]) => [cat, sub, "", [`${n}|${p}|${sp}`]] as [string, string, string, string[]]);
for (const [mt, brand] of [["DDR5", ["Corsair Vengeance", "G.Skill Trident Z5", "Kingston Fury Beast", "Crucial Pro", "TeamGroup T-Force Delta"]], ["DDR4", ["Corsair Vengeance LPX", "G.Skill Ripjaws V", "Kingston Fury Beast"]]] as [string, string[]][]) {
  for (const b of brand) {
    const kits: [string, number][] = mt === "DDR5" ? [["32GB (2×16GB) DDR5-6000 CL30", 105], ["64GB (2×32GB) DDR5-6000 CL30", 189], ["32GB (2×16GB) DDR5-6400 CL32", 119], ["96GB (2×48GB) DDR5-6400 CL32", 289]] : [["16GB (2×8GB) DDR4-3200 CL16", 39], ["32GB (2×16GB) DDR4-3600 CL18", 69], ["64GB (2×32GB) DDR4-3200 CL16", 129]];
    families.push(...sizes("Memory", mt, kits.map(([k, p]) => [`${b} ${k}`, p + (b.length % 3) * 4, mt === "DDR5" ? "AMD EXPO / Intel XMP 3.0,Heat spreader" : "Intel XMP 2.0,Low profile"])));
  }
}
for (const b of ["Samsung 990 Pro", "WD Black SN850X", "Crucial T500", "Kingston KC3000", "Samsung 990 EVO Plus", "Crucial P3 Plus", "WD Blue SN5000"]) {
  for (const [cap, p] of [["1TB", 69], ["2TB", 119], ["4TB", 229]] as [string, number][]) families.push(...sizes("Storage", "NVMe SSDs", [[`${b} ${cap} NVMe SSD`, p + (b.length % 4) * 8, "M.2 2280,PCIe 4.0"]]));
}
for (const b of ["Samsung 870 EVO", "Crucial MX500"]) for (const [cap, p] of [["500GB", 45], ["1TB", 69], ["2TB", 129], ["4TB", 239]] as [string, number][]) families.push(...sizes("Storage", "SATA SSDs", [[`${b} ${cap}`, p, "2.5-inch,560 MB/s read"]]));
for (const b of ["Seagate BarraCuda", "WD Blue", "Seagate IronWolf"]) for (const [cap, p] of [["2TB", 59], ["4TB", 89], ["8TB", 159]] as [string, number][]) families.push(...sizes("Storage", "Hard Drives", [[`${b} ${cap} Hard Drive`, p + (b.includes("Iron") ? 20 : 0), "3.5-inch,7200rpm"]]));
for (const [n, p] of [["Thermalright Peerless Assassin 120", 39], ["Noctua NH-D15 G2", 139], ["Noctua NH-U12A", 119], ["be quiet! Dark Rock Pro 5", 89], ["DeepCool AK620", 59], ["Arctic Freezer 36", 35], ["Cooler Master Hyper 212", 29], ["be quiet! Pure Rock 2", 39], ["Scythe Fuma 3", 55], ["DeepCool AK400", 35]] as [string, number][]) families.push(...sizes("Cooling", "Air Coolers", [[n, p, "AM5 / LGA1700 / LGA1851,Tower cooler"]]));
for (const b of ["Arctic Liquid Freezer III", "NZXT Kraken", "Corsair iCUE Link H-Series", "Lian Li Galahad II", "DeepCool LT", "be quiet! Light Loop"]) for (const [sz, p] of [["240mm", 89], ["280mm", 109], ["360mm", 129]] as [string, number][]) families.push(...sizes("Cooling", "AIO Liquid Coolers", [[`${b} ${sz} AIO`, p + (b.length % 5) * 10, `${sz} radiator,ARGB fans`]]));
for (const b of ["Corsair RM", "Seasonic Focus GX-", "be quiet! Pure Power 12 M ", "MSI MAG A", "Cooler Master MWE Gold ", "Lian Li Edge EG"]) for (const [w, p] of [["650W", 79], ["750W", 95], ["850W", 115], ["1000W", 159]] as [string, number][]) families.push(...sizes("Power Supplies", "Power Supplies", [[`${b}${w.replace("W", "")}${b.endsWith(" ") || b.endsWith("-") ? "" : "x"} ${w} 80+ Gold`.replace(/\s+/g, " "), p + (b.length % 3) * 5, "ATX 3.1,Fully modular"]]));
for (const [n, p] of [["Lian Li O11 Dynamic EVO", 149], ["Lian Li Lancool 216", 99], ["Lian Li O11 Vision", 129], ["NZXT H5 Flow", 89], ["NZXT H9 Flow", 159], ["Fractal Design North", 139], ["Fractal Design Pop Air", 79], ["Fractal Design Torrent", 189], ["Corsair 4000D Airflow", 94], ["Corsair 6500X", 199], ["Phanteks NV7", 199], ["Phanteks XT Pro", 79], ["Montech King 95 Pro", 149], ["Montech Air 903 Max", 89], ["be quiet! Pure Base 501", 99], ["Hyte Y60", 189], ["Hyte Y70", 239], ["Cooler Master MasterBox TD500", 99], ["Antec C8", 129], ["Jonsbo D41", 109], ["Sama Neview 4561", 119], ["Thermaltake View 380", 109], ["Cooler Master NR200P", 99]] as [string, number][]) families.push(...sizes("Cases", "Cases", [[n, p, "ATX mid-tower,Tempered glass"]]));
for (const [n, p, sp] of [["MSI B650 Tomahawk Wi-Fi", 199, "AM5,Wi-Fi 6E"], ["ASUS TUF B650-Plus Wi-Fi", 179, "AM5,Wi-Fi 6"], ["Gigabyte B650 Aorus Elite AX", 189, "AM5,Wi-Fi 6E"], ["ASRock B650M Pro RS", 129, "AM5,Micro-ATX"], ["MSI X870 Tomahawk Wi-Fi", 289, "AM5,Wi-Fi 7"], ["ASUS ROG Strix X870E-E", 469, "AM5,Wi-Fi 7"], ["Gigabyte X870 Aorus Elite", 269, "AM5,Wi-Fi 7"], ["ASRock B850 Steel Legend", 219, "AM5,Wi-Fi 7"], ["MSI B850 Gaming Plus", 179, "AM5,Wi-Fi 7"], ["MSI B760 Gaming Plus Wi-Fi", 149, "LGA1700,Wi-Fi 6E"], ["ASUS Prime B760M-A", 119, "LGA1700,Micro-ATX"], ["Gigabyte Z790 Aorus Elite", 249, "LGA1700,Wi-Fi 7"], ["ASUS ROG Strix Z890-F", 439, "LGA1851,Wi-Fi 7"], ["MSI Z890 Tomahawk", 329, "LGA1851,Wi-Fi 7"], ["ASRock B860 Pro RS", 149, "LGA1851,Wi-Fi 6E"], ["MSI B550 Tomahawk", 139, "AM4,2.5G LAN"], ["ASUS TUF B550-Plus", 129, "AM4,PCIe 4.0"]] as [string, number, string][]) families.push(...sizes("Motherboards", "Motherboards", [[n, p, sp]]));

const generated: Component[] = families.flatMap(([cat, sub, prefix, items]) => items.map(P).map(([n, p, sp]) => c(prefix + n, cat, sub, p, "In stock", sp)));
const seen = new Set(baseComponents.map((x) => x.id));
export const components: Component[] = [...baseComponents, ...generated.filter((x) => !seen.has(x.id) && (seen.add(x.id), true))]
  .map((x, i) => (i < baseComponents.length ? x : { ...x, stock: stocks[i % stocks.length] ?? "In stock" }));

export const componentCategories = Array.from(new Set(components.map((x) => x.category)));

export const reviews = [
  { name: "Jamie R.", type: "Gaming PCs", rating: 5, verified: true, text: "They talked me out of a GPU I didn't need and saved me £300. The PC is silent and fast." },
  { name: "Priya S.", type: "Setup consultations", rating: 5, verified: true, text: "The home visit was worth every penny. The written proposal broke down every pound." },
  { name: "Tom H.", type: "Installation services", rating: 5, verified: true, text: "Premium install was flawless. Cables hidden, drivers done, I just sat down and played." },
  { name: "Aisha K.", type: "Components", rating: 4, verified: true, text: "Prices matched what I saw elsewhere, no fake 'was £999' nonsense. Quick delivery." },
  { name: "Daniel M.", type: "Customer service experiences", rating: 5, verified: false, text: "Had a driver issue at 9pm, support walked me through it the same evening." },
  { name: "Chloe W.", type: "Gaming PCs", rating: 5, verified: true, text: "RTX 5070 build runs everything at 1440p. Updates during the build were a nice touch." },
];

export const faqs: { group: string; q: string; a: string }[] = [
  { group: "Delivery times", q: "How long does delivery take?", a: "Most prebuilt PCs ship within 3–5 working days. Enthusiast builds take 7–10 working days because of extra testing." },
  { group: "Warranty coverage", q: "What warranty do I get?", a: "Every PC includes a 2-year parts and labour warranty, with an optional 3-year collect and return upgrade." },
  { group: "Returns", q: "Can I return my PC?", a: "Yes. You have 14 days from delivery to return any prebuilt system in its original packaging." },
  { group: "Finance options", q: "Do you offer finance?", a: "We can offer spread-the-cost options at checkout, subject to status. Ask our team for details." },
  { group: "Build times", q: "How long does a custom build take?", a: "Once your specification is approved, custom builds usually take 5–10 working days including stress testing." },
  { group: "Special orders", q: "Can I buy a workstation directly?", a: "No. Workstations are always designed through a consultation so they suit your software and workload." },
  { group: "Home consultations", q: "How much is a home consultation?", a: "£100, including travel within our standard service area. Beyond that, travel is £0.50 per mile, shown before you book." },
  { group: "Installation services", q: "What installation options are there?", a: "Self-Setup, Assisted Installation, or Premium Full Installation, which covers everything from desk assembly to stress testing." },
];

export const gbp = (n: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(n);
