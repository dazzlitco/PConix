/** Logic for the HDR test. Pure functions only. */

/**
 * SMPTE ST 2084 (PQ) inverse EOTF: absolute luminance in cd/m² (nits) to a signal value 0–1.
 * HDR10 video encodes brightness this way, up to 10,000 nits.
 */
export function pqEncode(nits: number): number {
  const m1 = 2610 / 16384;
  const m2 = (2523 / 4096) * 128;
  const c1 = 3424 / 4096;
  const c2 = (2413 / 4096) * 32;
  const c3 = (2392 / 4096) * 32;
  const y = Math.min(1, Math.max(0, (Number.isFinite(nits) ? nits : 0) / 10000));
  const p = Math.pow(y, m1);
  return Math.pow((c1 + c2 * p) / (1 + c3 * p), m2);
}

/** PQ EOTF: signal value 0–1 back to nits. */
export function pqDecode(signal: number): number {
  const m1 = 2610 / 16384;
  const m2 = (2523 / 4096) * 128;
  const c1 = 3424 / 4096;
  const c2 = (2413 / 4096) * 32;
  const c3 = (2392 / 4096) * 32;
  const e = Math.pow(Math.min(1, Math.max(0, signal)), 1 / m2);
  return 10000 * Math.pow(Math.max(e - c1, 0) / (c2 - c3 * e), 1 / m1);
}

/** Brightness steps shown in the HDR test clip, in nits. 203 nits is the ITU reference level for HDR "paper white". */
export const HDR_STEPS = [100, 203, 400, 600, 1000, 2000, 4000] as const;

export interface HdrSupport {
  /** CSS dynamic-range: high */
  dynamicRange: boolean;
  /** CSS video-dynamic-range: high */
  videoDynamicRange: boolean;
  /** Widest CSS color-gamut matched: 'rec2020', 'p3', 'srgb' or null */
  gamut: 'rec2020' | 'p3' | 'srgb' | null;
}

/** Plain-language summary of what the browser reports. */
export function summarize(s: HdrSupport): { level: 'hdr' | 'wcg' | 'sdr'; text: string } {
  if (s.dynamicRange || s.videoDynamicRange) {
    return { level: 'hdr', text: 'Your browser reports an HDR-capable screen' };
  }
  if (s.gamut === 'p3' || s.gamut === 'rec2020') {
    return { level: 'wcg', text: 'Wide color gamut, but no HDR reported' };
  }
  return { level: 'sdr', text: 'Standard dynamic range (SDR) reported' };
}
