/** Logic for the dead pixel, refresh rate and double click tests. Pure functions only. */

/** Colors cycled by the dead pixel test, in order. */
export const DEAD_PIXEL_COLORS = [
  { name: 'Red', hex: '#FF0000' },
  { name: 'Green', hex: '#00FF00' },
  { name: 'Blue', hex: '#0000FF' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Black', hex: '#000000' },
  { name: 'Gray', hex: '#808080' },
  { name: 'Cyan', hex: '#00FFFF' },
  { name: 'Magenta', hex: '#FF00FF' },
  { name: 'Yellow', hex: '#FFFF00' },
] as const;

/** Next index in a cycle of length n, wrapping in both directions. */
export const cycle = (i: number, step: number, n: number) => ((i + step) % n + n) % n;

/** Refresh rates commonly sold on monitors and laptop screens (Hz). */
export const COMMON_RATES = [30, 50, 60, 75, 90, 100, 120, 144, 165, 170, 175, 180, 200, 240, 280, 300, 360, 480, 500, 540];

export function median(values: number[]): number | null {
  const v = values.filter(Number.isFinite).slice().sort((a, b) => a - b);
  if (v.length === 0) return null;
  const mid = Math.floor(v.length / 2);
  return v.length % 2 ? v[mid]! : (v[mid - 1]! + v[mid]!) / 2;
}

/**
 * Estimates refresh rate from frame intervals (ms between animation frames).
 * Uses the median so dropped frames do not drag the result down.
 * Returns the measured Hz and the nearest common rate if within 3%.
 */
export function estimateRefreshRate(intervalsMs: number[]): { hz: number; nearest: number | null } | null {
  const m = median(intervalsMs.filter((x) => x > 0 && x < 1000));
  if (m === null || m <= 0) return null;
  const hz = 1000 / m;
  let best: number | null = null;
  for (const r of COMMON_RATES) if (Math.abs(r - hz) / r <= 0.03 && (best === null || Math.abs(r - hz) < Math.abs(best - hz))) best = r;
  return { hz, nearest: best };
}

export interface ClickStats {
  clicks: number;
  /** Gap between the last two clicks, ms. */
  lastGap: number | null;
  shortestGap: number | null;
  /** Number of gaps shorter than the threshold. */
  suspect: number;
}

/**
 * Summarises click timestamps (ms) for one mouse button.
 * Gaps under `thresholdMs` are flagged as possible unintended double clicks.
 */
export function clickStats(timestamps: number[], thresholdMs: number): ClickStats {
  const t = timestamps.slice().sort((a, b) => a - b);
  const gaps = t.slice(1).map((x, i) => x - t[i]!);
  return {
    clicks: t.length,
    lastGap: gaps.length ? gaps[gaps.length - 1]! : null,
    shortestGap: gaps.length ? Math.min(...gaps) : null,
    suspect: gaps.filter((g) => g < thresholdMs).length,
  };
}
