/** Logic for the headphone test. Pure functions only. */

export type Channel = 'left' | 'right' | 'both';

/** Gain for the left and right output channel when testing one side or both. */
export function channelGains(channel: Channel): { left: number; right: number } {
  if (channel === 'left') return { left: 1, right: 0 };
  if (channel === 'right') return { left: 0, right: 1 };
  return { left: 1, right: 1 };
}

/** Lower and upper limits of normal human hearing, in Hz (OpenStax College Physics 2e, 17.6). */
export const HEARING_MIN_HZ = 20;
export const HEARING_MAX_HZ = 20000;

/**
 * Frequency of a logarithmic sweep at time t (seconds) of a sweep lasting `duration`
 * seconds from f0 to f1. A log sweep spends equal time on each octave.
 */
export function sweepFrequency(t: number, duration: number, f0 = HEARING_MIN_HZ, f1 = HEARING_MAX_HZ): number {
  if (!(duration > 0) || !(f0 > 0) || !(f1 > 0)) return f0;
  const x = Math.min(1, Math.max(0, t / duration));
  return f0 * Math.pow(f1 / f0, x);
}

/** Time in seconds at which a log sweep reaches frequency f. Inverse of sweepFrequency. */
export function sweepTimeFor(f: number, duration: number, f0 = HEARING_MIN_HZ, f1 = HEARING_MAX_HZ): number {
  if (!(f > 0) || !(f0 > 0) || !(f1 > 0) || f0 === f1) return 0;
  const x = Math.log(f / f0) / Math.log(f1 / f0);
  return Math.min(1, Math.max(0, x)) * duration;
}

/** Formats a frequency for display: 1,234 Hz below 10 kHz, 12.3 kHz above. */
export function formatHz(f: number): string {
  if (!Number.isFinite(f)) return '—';
  if (f >= 10000) return `${(f / 1000).toFixed(1)} kHz`;
  return `${Math.round(f).toLocaleString('en-US')} Hz`;
}

function median(v: number[]): number {
  const s = v.slice().sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m]! : (s[m - 1]! + s[m]!) / 2;
}

/**
 * Estimates audio delay from a tap-along test.
 * beats: times (ms) the clicks were scheduled to play; taps: times (ms) the listener tapped.
 * Each tap is matched to the nearest beat; its offset (tap − beat) is how late the
 * listener heard the click. The median offset is the delay; spread is the median
 * absolute deviation, a measure of how steady the tapping was.
 * Taps more than half a beat interval from any beat are ignored.
 */
export function estimateDelay(beats: number[], taps: number[]): { delayMs: number; spreadMs: number; used: number } | null {
  if (beats.length < 2 || taps.length === 0) return null;
  const sorted = beats.slice().sort((a, b) => a - b);
  const intervals = sorted.slice(1).map((b, i) => b - sorted[i]!);
  const interval = median(intervals);
  const offsets: number[] = [];
  for (const t of taps) {
    let best: number | null = null;
    for (const b of sorted) {
      const d = t - b;
      if (best === null || Math.abs(d) < Math.abs(best)) best = d;
    }
    if (best !== null && Math.abs(best) <= interval / 2) offsets.push(best);
  }
  if (offsets.length === 0) return null;
  const delayMs = median(offsets);
  const spreadMs = median(offsets.map((o) => Math.abs(o - delayMs)));
  return { delayMs, spreadMs, used: offsets.length };
}

/** Plain-language reading of a measured delay, using the perception bands SoundGuys gives. */
export function delayVerdict(ms: number): string {
  if (!Number.isFinite(ms)) return '';
  if (ms < 20) return 'Not noticeable';
  if (ms < 80) return 'Low: many people will not notice it';
  if (ms < 150) return 'Moderate: may be noticed in games and lip sync';
  return 'High: quite noticeable, common with Bluetooth';
}
