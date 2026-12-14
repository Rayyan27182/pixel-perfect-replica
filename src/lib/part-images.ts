import cases from "@/assets/part-cases.jpg.asset.json";
import cooling from "@/assets/part-cooling.jpg.asset.json";
import gpu from "@/assets/part-graphics-cards.jpg.asset.json";
import memory from "@/assets/part-memory.jpg.asset.json";
import boards from "@/assets/part-motherboards.jpg.asset.json";
import psu from "@/assets/part-power-supplies.jpg.asset.json";
import cpu from "@/assets/part-processors.jpg.asset.json";
import storage from "@/assets/part-storage.jpg.asset.json";

const byCategory: Record<string, string> = {
  Cases: cases.url, Cooling: cooling.url, "Graphics Cards": gpu.url, Memory: memory.url,
  Motherboards: boards.url, "Power Supplies": psu.url, Processors: cpu.url, Storage: storage.url,
};

/** Product photo for a component, shared by catalogue cards and detail pages. */
export const partImage = (category: string) => byCategory[category] ?? cases.url;
