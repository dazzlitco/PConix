/**
 * Power cost calculator (BUILD_BRIEF §9): cost = watts × hoursPerDay × 365 ÷ 1000 × pricePerKWh.
 * No device wattages are built in: users enter a measured or rated figure (no invented presets).
 */

export function kwhPerYear(watts: number, hoursPerDay: number): number | null {
  if (!(watts >= 0 && hoursPerDay >= 0 && hoursPerDay <= 24)) return null;
  return (watts * hoursPerDay * 365) / 1000;
}

export interface CostResult { kwhYear: number; perYear: number; perMonth: number; perDay: number }

export function powerCost(watts: number, hoursPerDay: number, pricePerKWh: number): CostResult | null {
  const kwh = kwhPerYear(watts, hoursPerDay);
  if (kwh === null || !(pricePerKWh >= 0)) return null;
  const perYear = kwh * pricePerKWh;
  return { kwhYear: kwh, perYear, perMonth: perYear / 12, perDay: perYear / 365 };
}

/** Yearly saving from replacing device A with device B (positive = B is cheaper). */
export function yearlySaving(a: CostResult, b: CostResult): number {
  return a.perYear - b.perYear;
}

/** Years for a saving to pay back a purchase price, or null if it never does. */
export function paybackYears(price: number, savingPerYear: number): number | null {
  if (!(price >= 0) || !(savingPerYear > 0)) return null;
  return price / savingPerYear;
}

export const num = (s: string) => {
  const t = s.trim().replace(',', '.');
  if (t === '') return NaN;
  return Number(t);
};
