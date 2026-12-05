/** Logic for the screen resolution checker. Pure functions only. */

/** Common display resolutions and their usual names (width × height in pixels, landscape). */
export const COMMON_RESOLUTIONS = [
  { w: 1280, h: 720, name: 'HD (720p)' },
  { w: 1366, h: 768, name: 'HD (1366 × 768)' },
  { w: 1440, h: 900, name: 'WXGA+' },
  { w: 1600, h: 900, name: 'HD+' },
  { w: 1920, h: 1080, name: 'Full HD (1080p)' },
  { w: 1920, h: 1200, name: 'WUXGA' },
  { w: 2560, h: 1080, name: 'Ultrawide Full HD' },
  { w: 2560, h: 1440, name: 'QHD (1440p)' },
  { w: 2560, h: 1600, name: 'WQXGA' },
  { w: 2880, h: 1800, name: '2880 × 1800 (Retina class)' },
  { w: 3440, h: 1440, name: 'Ultrawide QHD' },
  { w: 3840, h: 2160, name: '4K UHD' },
  { w: 5120, h: 1440, name: 'Dual QHD (super ultrawide)' },
  { w: 5120, h: 2880, name: '5K' },
  { w: 7680, h: 4320, name: '8K UHD' },
] as const;

/** Common aspect ratios as [label, value]. */
export const ASPECT_RATIOS: [string, number][] = [
  ['4:3', 4 / 3], ['3:2', 3 / 2], ['16:10', 16 / 10], ['16:9', 16 / 9],
  ['19.5:9', 19.5 / 9], ['20:9', 20 / 9], ['21:9', 64 / 27], ['32:9', 32 / 9], ['5:4', 5 / 4],
];

/**
 * Physical (native) resolution estimate: CSS pixels × devicePixelRatio, rounded.
 * The browser reports screen size in CSS pixels; with display scaling (or Retina) the real pixel count is larger.
 * Always reported landscape (longer side first) so phones held upright still match common names.
 */
export function physicalResolution(cssW: number, cssH: number, dpr: number): { w: number; h: number } | null {
  if (![cssW, cssH, dpr].every((x) => Number.isFinite(x) && x > 0)) return null;
  const a = Math.round(cssW * dpr);
  const b = Math.round(cssH * dpr);
  return { w: Math.max(a, b), h: Math.min(a, b) };
}

/** Name of a common resolution, allowing a 2-pixel rounding difference. */
export function resolutionName(w: number, h: number): string | null {
  const [W, H] = [Math.max(w, h), Math.min(w, h)];
  const hit = COMMON_RESOLUTIONS.find((r) => Math.abs(r.w - W) <= 2 && Math.abs(r.h - H) <= 2);
  return hit ? hit.name : null;
}

/** Nearest common aspect ratio label (within 2%), or the reduced ratio if none is close. */
export function aspectRatio(w: number, h: number): string | null {
  if (!(w > 0 && h > 0)) return null;
  const [W, H] = [Math.max(w, h), Math.min(w, h)];
  const r = W / H;
  let best: [string, number] | null = null;
  for (const a of ASPECT_RATIOS) if (Math.abs(a[1] - r) / a[1] <= 0.02 && (!best || Math.abs(a[1] - r) < Math.abs(best[1] - r))) best = a;
  if (best) return best[0];
  const g = gcd(Math.round(W), Math.round(H));
  return `${Math.round(W) / g}:${Math.round(H) / g}`;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

/** Display scaling as a percentage (devicePixelRatio × 100), e.g. 1.25 → 125. */
export const scalingPercent = (dpr: number) => (Number.isFinite(dpr) && dpr > 0 ? Math.round(dpr * 100) : null);
