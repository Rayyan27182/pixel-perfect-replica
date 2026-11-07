export const CONSULTATION_FEE = 100;
export const EXTRA_MILE_RATE = 0.5;

/** Home visit total: flat fee plus a per-mile charge for miles beyond the standard area. */
export function consultationPrice(extraMiles: number) {
  return CONSULTATION_FEE + Math.max(0, extraMiles) * EXTRA_MILE_RATE;
}
