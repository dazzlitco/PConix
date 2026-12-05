/** Logic for the monitor ghosting test. Pure functions only. */

/** Speeds offered, in pixels per second. 960 px/s matches the classic Blur Busters UFO test speed. */
export const SPEEDS = [480, 960, 1440, 1920] as const;

/** Pixels the object moves each frame at a given speed and refresh rate. */
export function pixelsPerFrame(speedPxPerSec: number, refreshHz: number): number | null {
  if (!(speedPxPerSec > 0) || !(refreshHz > 0)) return null;
  return speedPxPerSec / refreshHz;
}

/**
 * Next x position of an object moving right, wrapping to the left edge
 * (fully off-screen) once it has passed the right edge.
 */
export function nextX(x: number, step: number, trackWidth: number, objectWidth: number): number {
  const nx = x + step;
  return nx > trackWidth ? -objectWidth : nx;
}

/**
 * Background rows used by the test: dark rows show black smearing on VA panels,
 * mid gray shows typical gray-to-gray ghosting, light shows dark trails on bright scenes.
 * Each row draws an object in two shades so both rise and fall transitions appear.
 */
export const ROWS = [
  { id: 'dark', label: 'Dark background', bg: '#000000', fg: '#787878', accent: '#FFFFFF' },
  { id: 'mid', label: 'Gray background', bg: '#555555', fg: '#B4B4B4', accent: '#000000' },
  { id: 'light', label: 'Light background', bg: '#E6E6E6', fg: '#333333', accent: '#808080' },
] as const;

/** What each artifact looks like and what usually helps; used for the reading guide. */
export type Artifact = 'ghosting' | 'overshoot' | 'smearing' | 'blur';
export const ARTIFACT_HELP: Record<Artifact, { looks: string; fix: string }> = {
  ghosting: { looks: 'A faint copy or trail behind the moving object', fix: 'Raise the overdrive setting one step' },
  overshoot: { looks: 'A bright or dark outline (halo) around the object', fix: 'Lower the overdrive setting one step' },
  smearing: { looks: 'Trails mainly in the dark row', fix: 'Try a different overdrive level, a lower refresh rate or a black equalizer setting' },
  blur: { looks: 'The whole object looks soft at every speed, on both edges', fix: 'Higher refresh rate or a motion blur reduction (strobe) mode' },
};
