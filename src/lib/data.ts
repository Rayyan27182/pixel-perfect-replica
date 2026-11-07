import pcWhite from "@/assets/pc-white.jpg";
import pcWater from "@/assets/pc-water.jpg";
import pcHero from "@/assets/hero-pc.jpg";

export const BRAND = "Clearwater Systems";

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

const imgs: string[] = [pcWhite, pcWater, pcHero];

type Raw = [string, Tier, number, string, string, string, string, string, string, number, boolean?];
const raw: Raw[] = [
  ["Starter Gaming PC", "Entry Level", 649, "Ryzen 5 5600", "RTX 3050 6GB", "16GB DDR4", "500GB NVMe", "Air", "Your first proper gaming PC.", 75],
  ["Esports Gaming PC", "Entry Level", 749, "Ryzen 5 7500F", "RX 7600 8GB", "16GB DDR5", "1TB NVMe", "Air", "High frame rates for competitive titles.", 140, true],
  ["Budget Gaming PC", "Entry Level", 599, "Intel Core i3-12100F", "RX 6600 8GB", "16GB DDR4", "500GB NVMe", "Air", "Honest performance at the lowest sensible price.", 70],
  ["Streaming Starter PC", "Entry Level", 829, "Ryzen 5 7600", "RTX 4060 8GB", "32GB DDR5", "1TB NVMe", "Air", "Game and stream without dropped frames.", 95],
  ["RTX 5060 Gaming PC", "Mid Range", 949, "Ryzen 5 7600", "RTX 5060 8GB", "32GB DDR5", "1TB NVMe", "Air", "Smooth 1080p ultra in modern titles.", 110, true],
  ["RTX 5070 Gaming PC", "Mid Range", 1249, "Ryzen 7 7700", "RTX 5070 12GB", "32GB DDR5", "1TB NVMe", "240mm AIO", "The sweet spot for 1440p gaming.", 120, true],
  ["Ryzen Performance PC", "Mid Range", 1149, "Ryzen 7 7800X3D", "RX 9060 XT 16GB", "32GB DDR5", "1TB NVMe", "Air", "Built around the best gaming CPU.", 125],
  ["Competitive Gaming PC", "Mid Range", 1099, "Ryzen 7 7700", "RTX 5060 Ti 16GB", "32GB DDR5", "1TB NVMe", "Air", "Tuned for low latency and high refresh.", 220],
  ["Triple Monitor Ready PC", "Mid Range", 1349, "Ryzen 7 7700", "RX 9070 16GB", "32GB DDR5", "2TB NVMe", "240mm AIO", "Enough outputs and power for sim rigs.", 115],
  ["RTX 5070 Ti Gaming PC", "High End", 1699, "Ryzen 7 9700X", "RTX 5070 Ti 16GB", "32GB DDR5", "2TB NVMe", "360mm AIO", "High-refresh 1440p, comfortable 4K.", 150, true],
  ["RTX 5080 Gaming PC", "High End", 2199, "Ryzen 7 9800X3D", "RTX 5080 16GB", "32GB DDR5", "2TB NVMe", "360mm AIO", "Uncompromising 4K performance.", 135],
  ["1440p Ultra Gaming PC", "High End", 1599, "Ryzen 7 7800X3D", "RX 9070 XT 16GB", "32GB DDR5", "2TB NVMe", "280mm AIO", "Max settings at 1440p, every game.", 145],
  ["High Refresh Rate Gaming PC", "High End", 1899, "Ryzen 7 9800X3D", "RTX 5070 Ti 16GB", "32GB DDR5", "2TB NVMe", "360mm AIO", "Built to feed 240Hz+ monitors.", 260],
  ["Streaming & Gaming PC", "High End", 1999, "Ryzen 9 9900X", "RTX 5070 Ti 16GB", "64GB DDR5", "2TB NVMe", "360mm AIO", "Twelve cores for gaming and encoding.", 140],
  ["4K Gaming PC", "Enthusiast", 2899, "Ryzen 7 9800X3D", "RTX 5080 16GB", "64GB DDR5", "4TB NVMe", "360mm AIO", "Native 4K at high refresh.", 110],
  ["RGB Showcase PC", "Enthusiast", 2499, "Ryzen 7 9800X3D", "RTX 5070 Ti 16GB", "32GB DDR5", "2TB NVMe", "360mm AIO", "Panoramic glass, fully synced lighting.", 150],
  ["Water Cooled Gaming PC", "Enthusiast", 3499, "Ryzen 9 9950X3D", "RTX 5080 16GB", "64GB DDR5", "4TB NVMe", "Custom loop", "Hand-bent hardline custom loop.", 145],
  ["Ultimate Gaming Rig", "Enthusiast", 3999, "Ryzen 7 9800X3D", "RTX 5090 32GB", "64GB DDR5", "4TB NVMe", "420mm AIO", "The fastest gaming PC we can build.", 175],
  ["Flagship Performance PC", "Enthusiast", 4499, "Ryzen 9 9950X3D", "RTX 5090 32GB", "96GB DDR5", "8TB NVMe", "420mm AIO", "Gaming, creating, everything at once.", 170],
  ["Limited Edition Showcase Build", "Enthusiast", 5299, "Ryzen 9 9950X3D", "RTX 5090 32GB", "96GB DDR5", "8TB NVMe", "Custom loop", "One-off showcase, numbered build plate.", 170],
];

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const pcs: PC[] = raw.map(([name, tier, price, cpu, gpu, ram, storage, cooling, tagline, fps], i) => ({
  id: slug(name),
  name,
  tier,
  price,
  image: imgs[i % 3]!,
  tagline,
  bestseller: raw[i]?.[10] ?? false,
  specs: {
    cpu,
    gpu,
    ram,
    storage,
    cooling,
    psu: price > 2500 ? "1000W 80+ Gold" : price > 1300 ? "850W 80+ Gold" : "650W 80+ Bronze",
    case: tier === "Enthusiast" ? "Dual-chamber panoramic glass" : "Airflow mesh mid-tower",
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
  price: number;
  stock: "In stock" | "Low stock" | "Pre-order";
  specs: string[];
}

const c = (name: string, category: string, sub: string, price: number, stock: Component["stock"], specs: string[]): Component => ({
  id: slug(name), name, category, sub, price, stock, specs,
});

export const components: Component[] = [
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
