/**
 * PSU tier rules (D-019). Tiers come only from three numbers measured by Cybenetics:
 * hold-up time, AC loss to PWR_OK hold-up time, and 12V ripple at full load (115V).
 *
 * Limits are from Intel's "ATX Version 3 Multi Rail Desktop Platform Power Supply Design Guide",
 * document 336521, revision 2.1a (Nov 2023): Table 4-6 (DC output noise/ripple), Table 4-8
 * (voltage hold-up time) and Table 4-10 (power supply timing).
 * The tier A margins (20 ms, 30 mV) are PConix's own choice and are stated on the page.
 */

export type Tier = 'A' | 'B' | 'C' | 'D';

export interface PsuMeasurements {
  holdUpMs: number;
  pwrOkHoldUpMs: number;
  ripple12vMv: number;
}

export const ATX_LIMITS = {
  /** Table 4-6: +12V ripple/noise, mV peak to peak. */
  ripple12vMaxMv: 120,
  /** Table 4-8: hold-up time (T5 + T6) required at full load. */
  holdUpRequiredMs: 12,
  /** Table 4-8: hold-up time recommended at 80% load. */
  holdUpRecommendedMs: 17,
  /** Table 4-10: T5, AC loss to PWR_OK hold-up, required (greater than). */
  pwrOkRequiredMs: 11,
  /** Table 4-10: T5 recommended (greater than). */
  pwrOkRecommendedMs: 16,
} as const;

export const TIER_RULES = {
  /** Tier B and A: ripple at most half the ATX limit. */
  bRippleMaxMv: 60,
  /** Tier A: ripple at most a quarter of the ATX limit. */
  aRippleMaxMv: 30,
  /** Tier A: hold-up time with margin above the recommended 17 ms. */
  aHoldUpMinMs: 20,
} as const;

export function meetsRequired(m: PsuMeasurements): boolean {
  return m.ripple12vMv <= ATX_LIMITS.ripple12vMaxMv && m.holdUpMs >= ATX_LIMITS.holdUpRequiredMs && m.pwrOkHoldUpMs > ATX_LIMITS.pwrOkRequiredMs;
}

export function meetsRecommended(m: PsuMeasurements): boolean {
  return m.holdUpMs >= ATX_LIMITS.holdUpRecommendedMs && m.pwrOkHoldUpMs > ATX_LIMITS.pwrOkRecommendedMs;
}

export function psuTier(m: PsuMeasurements): Tier {
  if (!meetsRequired(m)) return 'D';
  if (!meetsRecommended(m) || m.ripple12vMv > TIER_RULES.bRippleMaxMv) return 'C';
  if (m.holdUpMs >= TIER_RULES.aHoldUpMinMs && m.ripple12vMv <= TIER_RULES.aRippleMaxMv) return 'A';
  return 'B';
}

const ms = (n: number) => `${n.toFixed(1)} ms`;
const mv = (n: number) => `${n.toFixed(1)} mV`;

/** Plain-English reasons the unit is not one tier higher. Empty for tier A. */
export function tierReasons(m: PsuMeasurements): string[] {
  const t = psuTier(m);
  const r: string[] = [];
  if (t === 'D') {
    if (m.ripple12vMv > ATX_LIMITS.ripple12vMaxMv) r.push(`12V ripple ${mv(m.ripple12vMv)}, above the ${ATX_LIMITS.ripple12vMaxMv} mV ATX limit`);
    if (m.holdUpMs < ATX_LIMITS.holdUpRequiredMs) r.push(`hold-up ${ms(m.holdUpMs)}, below the required ${ATX_LIMITS.holdUpRequiredMs} ms`);
    if (m.pwrOkHoldUpMs <= ATX_LIMITS.pwrOkRequiredMs) r.push(`PWR_OK hold-up ${ms(m.pwrOkHoldUpMs)}, not above the required ${ATX_LIMITS.pwrOkRequiredMs} ms`);
  } else if (t === 'C') {
    if (m.holdUpMs < ATX_LIMITS.holdUpRecommendedMs) r.push(`hold-up ${ms(m.holdUpMs)}, below the recommended ${ATX_LIMITS.holdUpRecommendedMs} ms`);
    if (m.pwrOkHoldUpMs <= ATX_LIMITS.pwrOkRecommendedMs) r.push(`PWR_OK hold-up ${ms(m.pwrOkHoldUpMs)}, not above the recommended ${ATX_LIMITS.pwrOkRecommendedMs} ms`);
    if (m.ripple12vMv > TIER_RULES.bRippleMaxMv) r.push(`12V ripple ${mv(m.ripple12vMv)}, above ${TIER_RULES.bRippleMaxMv} mV`);
  } else if (t === 'B') {
    if (m.holdUpMs < TIER_RULES.aHoldUpMinMs) r.push(`hold-up ${ms(m.holdUpMs)}, below ${TIER_RULES.aHoldUpMinMs} ms`);
    if (m.ripple12vMv > TIER_RULES.aRippleMaxMv) r.push(`12V ripple ${mv(m.ripple12vMv)}, above ${TIER_RULES.aRippleMaxMv} mV`);
  }
  return r;
}

const ORDER: Record<Tier, number> = { A: 0, B: 1, C: 2, D: 3 };
/** Sort by tier, then lowest ripple first, then longest hold-up. */
export function compareByTier<T extends PsuMeasurements>(a: T, b: T): number {
  return ORDER[psuTier(a)] - ORDER[psuTier(b)] || a.ripple12vMv - b.ripple12vMv || b.holdUpMs - a.holdUpMs;
}
