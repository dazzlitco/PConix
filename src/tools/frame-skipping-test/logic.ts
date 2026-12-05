/** Logic for the frame skipping test. Pure functions only. */
import { median, estimateRefreshRate } from '../screen-tests/logic';

/** Gaps longer than this (ms) are treated as a pause (tab hidden, window moved), not as dropped frames. */
export const PAUSE_MS = 250;

/** Shutter time the camera check is built around (seconds), as TestUFO and Corsair suggest. */
export const SHUTTER_S = 0.1;

export interface FrameStats {
  /** Frames timed (intervals counted). */
  frames: number;
  /** Refresh rate from the median frame time, Hz. */
  hz: number | null;
  /** Median frame time, ms. */
  periodMs: number | null;
  /** Refreshes with no new frame, summed over all long gaps. */
  dropped: number;
  /** dropped / (frames + dropped), 0..1. */
  dropRate: number;
  /** Longest frame time counted, ms. */
  longestMs: number | null;
}

/**
 * Counts dropped frames from intervals (ms between animation frames).
 * An interval of about k frame times means k - 1 refreshes passed with no new frame.
 * Only gaps over 1.5 frame times count, so normal timer jitter is ignored.
 */
export function frameStats(intervalsMs: number[]): FrameStats {
  const v = intervalsMs.filter((x) => Number.isFinite(x) && x > 0 && x < PAUSE_MS);
  const est = estimateRefreshRate(v);
  const period = median(v);
  let dropped = 0;
  if (period) for (const d of v) if (d > period * 1.5) dropped += Math.round(d / period) - 1;
  return {
    frames: v.length,
    hz: est ? est.hz : null,
    periodMs: period,
    dropped,
    dropRate: v.length + dropped > 0 ? dropped / (v.length + dropped) : 0,
    longestMs: v.length ? Math.max(...v) : null,
  };
}

/** Frame time in ms for a refresh rate. */
export const frameTimeMs = (hz: number) => 1000 / hz;

/**
 * How many squares the camera pattern needs so one exposure of `shutterS`
 * lights a run of squares without wrapping round: refreshes in the exposure plus 4, between 8 and 64.
 */
export function cellCount(hz: number, shutterS = SHUTTER_S): number {
  if (!Number.isFinite(hz) || hz <= 0) return 12;
  return Math.min(64, Math.max(8, Math.ceil(hz * shutterS) + 4));
}

/** Which square is lit on a given frame. */
export const litCell = (frame: number, cells: number) => ((frame % cells) + cells) % cells;
