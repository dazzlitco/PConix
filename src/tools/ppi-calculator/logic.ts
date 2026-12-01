/**
 * PPI calculator (BUILD_BRIEF §9): PPI = √(widthPx² + heightPx²) ÷ diagonalInches.
 * Viewing distance: the distance at which one pixel spans 1 arcminute, the minimum angle of resolution
 * of an ideal eye with 20/20 vision (AAO EyeWiki, "Visual Acuity Testing in Adults").
 */

export function ppi(widthPx: number, heightPx: number, diagonalIn: number): number | null {
  if (!(widthPx > 0 && heightPx > 0 && diagonalIn > 0)) return null;
  return Math.hypot(widthPx, heightPx) / diagonalIn;
}

/** Physical size of one pixel, mm. */
export const dotPitchMm = (p: number) => 25.4 / p;

/** Screen width and height in inches from the diagonal and pixel aspect. */
export function screenSize(widthPx: number, heightPx: number, diagonalIn: number) {
  const d = Math.hypot(widthPx, heightPx);
  return { widthIn: (diagonalIn * widthPx) / d, heightIn: (diagonalIn * heightPx) / d };
}

const ONE_ARCMIN_RAD = Math.PI / 180 / 60;

/** Distance (inches) beyond which a 20/20 eye can no longer pick out single pixels. */
export const pixelBlendDistanceIn = (p: number) => 1 / (p * Math.tan(ONE_ARCMIN_RAD));

function gcd(a: number, b: number): number { return b ? gcd(b, a % b) : a; }

/** Simplified aspect ratio, e.g. 2560×1440 → "16:9". 3440×1440 reduces to "43:18", shown as "21.5:9". */
export function aspectRatio(w: number, h: number): string {
  if (!(Number.isInteger(w) && Number.isInteger(h) && w > 0 && h > 0)) return '';
  const g = gcd(w, h);
  const a = w / g, b = h / g;
  if (b <= 10) return `${a}:${b}`;
  return `${Number(((w / h) * 9).toFixed(2))}:9`;
}

export const RESOLUTION_PRESETS = [
  { label: '1080p', w: 1920, h: 1080 },
  { label: '1440p', w: 2560, h: 1440 },
  { label: '4K', w: 3840, h: 2160 },
  { label: 'Ultrawide 1440p', w: 3440, h: 1440 },
  { label: '1200p', w: 1920, h: 1200 },
] as const;
