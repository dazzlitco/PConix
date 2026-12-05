/** Logic for the mouse DPI test. Pure functions only. */

export type Unit = 'cm' | 'in';

export const CM_PER_INCH = 2.54;

/** Converts a distance to inches. Returns null for non-positive or non-finite input. */
export function toInches(distance: number, unit: Unit): number | null {
  if (!Number.isFinite(distance) || distance <= 0) return null;
  return unit === 'in' ? distance : distance / CM_PER_INCH;
}

/**
 * Measured DPI (counts per inch): the mouse counts reported while moving,
 * divided by the physical distance moved.
 */
export function measuredDpi(counts: number, distance: number, unit: Unit): number | null {
  const inches = toInches(distance, unit);
  if (inches === null || !Number.isFinite(counts)) return null;
  const c = Math.abs(counts);
  if (c === 0) return null;
  return c / inches;
}

/** Percentage difference of the measured DPI from the DPI the maker or software states. */
export function deviationPct(measured: number, claimed: number): number | null {
  if (!Number.isFinite(measured) || !Number.isFinite(claimed) || claimed <= 0) return null;
  return ((measured - claimed) / claimed) * 100;
}

/**
 * How straight the stroke was: movement across the main axis as a share of
 * movement along it. A large share means a curved or diagonal stroke.
 */
export function offAxisPct(alongCounts: number, acrossCounts: number): number | null {
  const a = Math.abs(alongCounts);
  if (!Number.isFinite(a) || a === 0 || !Number.isFinite(acrossCounts)) return null;
  return (Math.abs(acrossCounts) / a) * 100;
}

/**
 * Summary of several runs: average DPI and spread, where spread is the
 * range (max − min) as a percentage of the average.
 */
export function summarizeRuns(dpis: number[]): { mean: number; spreadPct: number; runs: number } | null {
  const v = dpis.filter((x) => Number.isFinite(x) && x > 0);
  if (v.length === 0) return null;
  const mean = v.reduce((s, x) => s + x, 0) / v.length;
  const spreadPct = ((Math.max(...v) - Math.min(...v)) / mean) * 100;
  return { mean, spreadPct, runs: v.length };
}

/** DPI steps most mouse software offers; used only to show the nearest common setting. */
export const COMMON_DPI = [400, 800, 1000, 1200, 1600, 2000, 2400, 3200, 4000, 6400, 8000, 12000, 16000, 26000, 30000];

/** Nearest common DPI setting if the measurement is within the given tolerance (percent). */
export function nearestCommonDpi(measured: number, tolerancePct = 5): number | null {
  if (!Number.isFinite(measured) || measured <= 0) return null;
  let best: number | null = null;
  for (const d of COMMON_DPI) {
    if (Math.abs(d - measured) / d * 100 <= tolerancePct && (best === null || Math.abs(d - measured) < Math.abs(best - measured))) best = d;
  }
  return best;
}
