/**
 * Sensitivity converter math (docs/BUILD_BRIEF.md section 9).
 * Valid only for games with linear sensitivity (sensType: "linear").
 * yaw = degrees the camera turns per mouse count at sensitivity 1.
 */

export interface GameYaw { id: string; name: string; yaw: number }

/** newSens = oldSens × yaw(from) ÷ yaw(to). Returns null for invalid input. */
export function convertSens(sens: number, fromYaw: number, toYaw: number): number | null {
  if (!Number.isFinite(sens) || !Number.isFinite(fromYaw) || !Number.isFinite(toYaw)) return null;
  if (sens <= 0 || fromYaw <= 0 || toYaw <= 0) return null;
  return (sens * fromYaw) / toYaw;
}

/** Centimeters of mouse travel for a full 360° turn: 360 ÷ (dpi × sens × yaw) × 2.54. */
export function cm360(dpi: number, sens: number, yaw: number): number | null {
  if (![dpi, sens, yaw].every(Number.isFinite)) return null;
  if (dpi <= 0 || sens <= 0 || yaw <= 0) return null;
  return (360 / (dpi * sens * yaw)) * 2.54;
}

/** Sensitivity that gives a target cm/360 in a game: the inverse of cm360(). */
export function sensForCm360(cm: number, dpi: number, yaw: number): number | null {
  if (![cm, dpi, yaw].every(Number.isFinite)) return null;
  if (cm <= 0 || dpi <= 0 || yaw <= 0) return null;
  return (360 * 2.54) / (dpi * yaw * cm);
}

/** eDPI = dpi × sens. */
export function edpi(dpi: number, sens: number): number | null {
  if (!Number.isFinite(dpi) || !Number.isFinite(sens) || dpi <= 0 || sens <= 0) return null;
  return dpi * sens;
}

/** Parses a user-typed number; accepts a comma as the decimal mark. */
export function parseInput(raw: string): number {
  const cleaned = raw.trim().replace(',', '.');
  if (cleaned === '') return NaN;
  return Number(cleaned);
}
