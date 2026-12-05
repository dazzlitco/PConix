/** Logic for the touch screen test. Pure functions only. */

/** Columns and rows for a grid of roughly `tile`-pixel squares covering w × h. */
export function gridSize(w: number, h: number, tile = 40): { cols: number; rows: number } {
  const safe = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);
  return { cols: Math.max(1, Math.round(safe(w) / tile)), rows: Math.max(1, Math.round(safe(h) / tile)) };
}

/** Index of the grid cell under (x, y), or -1 when the point is outside the area. */
export function cellAt(x: number, y: number, w: number, h: number, cols: number, rows: number): number {
  if (!(x >= 0 && y >= 0 && x < w && y < h)) return -1;
  const c = Math.min(cols - 1, Math.floor((x / w) * cols));
  const r = Math.min(rows - 1, Math.floor((y / h) * rows));
  return r * cols + c;
}

/**
 * Every cell crossed by the straight line from (x0, y0) to (x1, y1).
 * A fast swipe sends points far apart; this fills the cells between them.
 */
export function cellsAlong(x0: number, y0: number, x1: number, y1: number, w: number, h: number, cols: number, rows: number): number[] {
  const step = Math.min(w / cols, h / rows) / 2;
  const dist = Math.hypot(x1 - x0, y1 - y0);
  const n = Math.max(1, Math.ceil(dist / step));
  const out = new Set<number>();
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const c = cellAt(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, w, h, cols, rows);
    if (c >= 0) out.add(c);
  }
  return [...out];
}

/** Share of cells touched, as a whole-number percentage. */
export function coveragePct(covered: number, total: number): number {
  if (!(total > 0)) return 0;
  return Math.round((Math.min(covered, total) / total) * 100);
}

/** Plain text for Navigator.maxTouchPoints: the most simultaneous touches the device reports. */
export function touchSupportText(maxTouchPoints: number | undefined): string {
  if (maxTouchPoints === undefined || !Number.isFinite(maxTouchPoints)) return 'Not reported';
  if (maxTouchPoints <= 0) return 'No touch reported';
  return `${maxTouchPoints} touch${maxTouchPoints === 1 ? '' : 'es'}`;
}

/** Verdict for the hands-off ghost touch watch. */
export function ghostVerdict(count: number, seconds: number): { ok: boolean; text: string } {
  if (count <= 0) return { ok: true, text: `No touches in ${seconds} s with hands off` };
  return { ok: false, text: `${count} touch${count === 1 ? '' : 'es'} in ${seconds} s with hands off: possible ghost touch` };
}

/** Verdict for multi-touch: compare the most fingers seen with what the device reports. */
export function multiVerdict(peak: number, maxTouchPoints: number | undefined): string {
  if (peak <= 0) return 'Put fingers on the test area';
  if (!maxTouchPoints || maxTouchPoints <= 1) return `${peak} at once`;
  if (peak >= maxTouchPoints) return `${peak} at once: the full ${maxTouchPoints} your device reports`;
  return `${peak} at once of ${maxTouchPoints} reported`;
}
