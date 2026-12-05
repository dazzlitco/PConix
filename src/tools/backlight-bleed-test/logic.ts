/** Logic for the backlight bleed test. Pure functions only. */

/** A gray as a hex color, from 0 (black) to 100 (white) percent. */
export function grayHex(percent: number): string {
  const p = Math.min(100, Math.max(0, Number.isFinite(percent) ? percent : 0));
  const v = Math.round((p / 100) * 255).toString(16).padStart(2, '0');
  return `#${v}${v}${v}`;
}

export interface BleedPattern {
  id: string;
  name: string;
  /** Background gray level in percent. */
  level: number;
  /** Draw a thin center cross, to give your eyes a fixed point to look past. */
  cross?: boolean;
}

export const BLEED_PATTERNS: BleedPattern[] = [
  { id: 'black', name: 'Black', level: 0 },
  { id: 'black-cross', name: 'Black with center cross', level: 0, cross: true },
  { id: 'gray-5', name: 'Very dark gray (5%)', level: 5 },
  { id: 'gray-10', name: 'Dark gray (10%)', level: 10 },
  { id: 'gray-25', name: 'Gray (25%)', level: 25 },
];

/** Next or previous index, wrapping around. */
export function step(i: number, dir: 1 | -1, n: number): number {
  if (n <= 0) return 0;
  return (((i + dir) % n) + n) % n;
}

/** Hint text color that stays readable on the given gray. */
export function hintColor(level: number): string {
  return level > 50 ? '#000000' : '#ffffff';
}
