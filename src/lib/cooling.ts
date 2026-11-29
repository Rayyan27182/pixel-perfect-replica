import { pcs } from "@/lib/data";
import type { BasketItem } from "@/lib/basket";

// £69.98 comparable 360mm cooler plus fitting/testing, rounded to £99.
export const WATER_COOLING_UPGRADE_PRICE = 99;
export function coolingOptions(items: BasketItem[]) {
  return items.flatMap((item) => {
    const pcId = item.id.split("|")[0];
    const pc = pcs.find((product) => product.id === pcId);
    if (!pc || pc.specs.cooling === "Custom loop") return [];
    return [{ id: item.id, name: item.name, qty: item.qty, price: WATER_COOLING_UPGRADE_PRICE * item.qty }];
  });
}
export function coolingTotal(items: BasketItem[], selectedIds: string[]) {
  return coolingOptions(items).filter((item) => selectedIds.includes(item.id)).reduce((sum, item) => sum + item.price, 0);
}