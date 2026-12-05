/** Logic for the mouse button test. Pure functions only. */

/**
 * MouseEvent.button values and the button they usually mean (MDN, MouseEvent.button):
 * 0 main (left), 1 auxiliary (wheel/middle), 2 secondary (right),
 * 3 fourth (usually Back), 4 fifth (usually Forward).
 */
export const BUTTONS = [
  { code: 0, id: 'left', name: 'Left' },
  { code: 1, id: 'middle', name: 'Middle (wheel click)' },
  { code: 2, id: 'right', name: 'Right' },
  { code: 3, id: 'back', name: 'Back (side)' },
  { code: 4, id: 'forward', name: 'Forward (side)' },
] as const;

export type ButtonId = (typeof BUTTONS)[number]['id'];
export type CheckId = ButtonId | 'wheel-up' | 'wheel-down';

export const CHECKS: { id: CheckId; name: string }[] = [
  ...BUTTONS.map((b) => ({ id: b.id as CheckId, name: b.name })),
  { id: 'wheel-up', name: 'Scroll up' },
  { id: 'wheel-down', name: 'Scroll down' },
];

/** Button id for a MouseEvent.button code, or null for codes beyond 4. */
export function buttonFor(code: number): ButtonId | null {
  return BUTTONS.find((b) => b.code === code)?.id ?? null;
}

/** Wheel direction from a WheelEvent deltaY: negative is up (away from you). */
export function wheelDirection(deltaY: number): 'wheel-up' | 'wheel-down' | null {
  if (!Number.isFinite(deltaY) || deltaY === 0) return null;
  return deltaY < 0 ? 'wheel-up' : 'wheel-down';
}

/** How many of the checks have been seen at least once. */
export function progress(seen: Partial<Record<CheckId, number>>): { done: number; total: number; missing: CheckId[] } {
  const missing = CHECKS.map((c) => c.id).filter((id) => !(seen[id]! > 0));
  return { done: CHECKS.length - missing.length, total: CHECKS.length, missing };
}

/** Hold time in ms between press and release; null if the release came before the press or is missing. */
export function holdTime(downAt: number | undefined, upAt: number): number | null {
  if (downAt === undefined || !Number.isFinite(downAt) || !Number.isFinite(upAt) || upAt < downAt) return null;
  return upAt - downAt;
}
