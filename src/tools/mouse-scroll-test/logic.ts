/** Logic for the mouse scroll wheel test. Pure functions only. */

/** WheelEvent.deltaMode values (MDN): 0 pixels, 1 lines, 2 pages. */
export type DeltaUnit = 'pixels' | 'lines' | 'pages';

export function unitFor(deltaMode: number): DeltaUnit {
  return deltaMode === 1 ? 'lines' : deltaMode === 2 ? 'pages' : 'pixels';
}

/** One wheel event: time in ms and its vertical and horizontal deltas. */
export interface WheelStep {
  t: number;
  dy: number;
  dx: number;
}

/** Steps further apart than this start a new scroll (a new gesture). */
export const GESTURE_GAP_MS = 300;

/** -1 for up (or left), 1 for down (or right), 0 for no movement. */
export function sign(d: number): -1 | 0 | 1 {
  if (!Number.isFinite(d) || d === 0) return 0;
  return d < 0 ? -1 : 1;
}

export interface Gesture {
  /** Direction most of the steps went: -1 up, 1 down. */
  dir: -1 | 1;
  /** Vertical steps in the gesture. */
  steps: number;
  /** Steps that went the opposite way to the rest of the gesture. */
  reversed: number;
}

/**
 * Split vertical steps into gestures and count the steps in each one that went
 * the "wrong" way. A worn or dirty wheel encoder often sends a stray step back
 * while you scroll steadily in one direction.
 */
export function gestures(steps: WheelStep[], gapMs = GESTURE_GAP_MS): Gesture[] {
  const out: Gesture[] = [];
  let run: number[] = [];
  let last = -Infinity;
  const flush = () => {
    if (!run.length) return;
    const up = run.filter((s) => s < 0).length;
    const down = run.length - up;
    const dir: -1 | 1 = up === down ? (run[0] < 0 ? -1 : 1) : up > down ? -1 : 1;
    out.push({ dir, steps: run.length, reversed: dir === -1 ? down : up });
    run = [];
  };
  for (const s of steps) {
    const v = sign(s.dy);
    if (v === 0) continue;
    if (s.t - last > gapMs) flush();
    run.push(v);
    last = s.t;
  }
  flush();
  return out;
}

/** Most wheel steps seen inside any window of `windowMs` (default one second). */
export function peakRate(times: number[], windowMs = 1000): number {
  let best = 0;
  let start = 0;
  for (let end = 0; end < times.length; end++) {
    while (times[end] - times[start] >= windowMs) start++;
    best = Math.max(best, end - start + 1);
  }
  return best;
}

/**
 * The step size that repeats most often (absolute value, rounded to 0.1).
 * Notched wheels usually repeat one size; smooth or high-resolution wheels do not.
 * Returns null when no size repeats.
 */
export function commonStep(deltas: number[]): number | null {
  const counts = new Map<number, number>();
  for (const d of deltas) {
    if (!Number.isFinite(d) || d === 0) continue;
    const k = Math.round(Math.abs(d) * 10) / 10;
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  let best: number | null = null;
  let n = 1;
  for (const [k, c] of counts) if (c > n) { best = k; n = c; }
  return best;
}

export interface Summary {
  up: number;
  down: number;
  left: number;
  right: number;
  reversed: number;
  gestures: Gesture[];
}

export function summarize(steps: WheelStep[], gapMs = GESTURE_GAP_MS): Summary {
  const g = gestures(steps, gapMs);
  return {
    up: steps.filter((s) => sign(s.dy) < 0).length,
    down: steps.filter((s) => sign(s.dy) > 0).length,
    left: steps.filter((s) => sign(s.dx) < 0).length,
    right: steps.filter((s) => sign(s.dx) > 0).length,
    reversed: g.reduce((a, x) => a + x.reversed, 0),
    gestures: g,
  };
}

/** Plain-language verdict for the summary. */
export function verdict(s: Summary): { level: 'start' | 'more' | 'ok' | 'warn'; text: string } {
  const vertical = s.up + s.down;
  if (vertical === 0) return { level: 'start', text: 'Scroll the wheel inside the box' };
  if (s.reversed > 0) {
    return { level: 'warn', text: `${s.reversed} step${s.reversed === 1 ? '' : 's'} jumped the wrong way` };
  }
  if (s.up === 0 || s.down === 0) return { level: 'more', text: `Now scroll ${s.up === 0 ? 'up' : 'down'} too` };
  if (vertical < 40) return { level: 'more', text: 'No jumps so far. Keep scrolling slowly both ways' };
  return { level: 'ok', text: `No jumps in ${vertical} steps` };
}

/** For each vertical step (in order), whether it went against the rest of its gesture. */
export function reversedFlags(steps: WheelStep[], gapMs = GESTURE_GAP_MS): boolean[] {
  const flags: boolean[] = [];
  const vertical = steps.filter((s) => sign(s.dy) !== 0);
  let i = 0;
  for (const g of gestures(vertical, gapMs)) {
    for (let k = 0; k < g.steps; k++, i++) flags.push(sign(vertical[i].dy) !== g.dir);
  }
  return flags;
}
