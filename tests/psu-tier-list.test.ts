import { describe, expect, it } from 'vitest';
import { psuTier, tierReasons, meetsRequired, meetsRecommended, compareByTier } from '../src/tools/psu-tier-list/logic';
import psus from '../src/data/psus.json';

const m = (holdUpMs: number, pwrOkHoldUpMs: number, ripple12vMv: number) => ({ holdUpMs, pwrOkHoldUpMs, ripple12vMv });

describe('psuTier', () => {
  it('gives A only with hold-up ≥ 20 ms, PWR_OK > 16 ms and ripple ≤ 30 mV', () => {
    expect(psuTier(m(20, 16.1, 30))).toBe('A');
    expect(psuTier(m(19.9, 18, 20))).toBe('B');
    expect(psuTier(m(24, 18, 30.1))).toBe('B');
  });
  it('treats the PWR_OK recommendation as strictly greater than 16 ms', () => {
    expect(meetsRecommended(m(17, 16, 20))).toBe(false);
    expect(psuTier(m(17.2, 16.0, 30.17))).toBe('C');
    expect(psuTier(m(17, 16.1, 25))).toBe('B');
  });
  it('drops to C above 60 mV ripple even with long hold-up', () => {
    expect(psuTier(m(25, 22, 60))).toBe('B');
    expect(psuTier(m(25, 22, 60.1))).toBe('C');
  });
  it('gives D when a required ATX limit is missed', () => {
    expect(meetsRequired(m(12, 11.1, 120))).toBe(true);
    expect(psuTier(m(11.6, 8.8, 29.5))).toBe('D');
    expect(psuTier(m(20, 18, 121))).toBe('D');
    expect(psuTier(m(20, 11, 20))).toBe('D');
  });
  it('explains what holds a unit back, and nothing for tier A', () => {
    expect(tierReasons(m(25, 20, 20))).toEqual([]);
    expect(tierReasons(m(18, 14.7, 28.9))).toEqual(['PWR_OK hold-up 14.7 ms, not above the recommended 16 ms']);
    expect(tierReasons(m(18.6, 16.6, 39.4))).toEqual(['hold-up 18.6 ms, below 20 ms', '12V ripple 39.4 mV, above 30 mV']);
  });
  it('sorts by tier, then ripple', () => {
    const list = [m(17, 15, 20), m(25, 20, 25), m(25, 20, 18)];
    expect(list.sort(compareByTier).map((x) => x.ripple12vMv)).toEqual([18, 25, 20]);
  });
});

describe('psus.json', () => {
  it('has unique ids, a Cybenetics source and plausible measurements on every record', () => {
    const ids = new Set(psus.map((p) => p.id));
    expect(ids.size).toBe(psus.length);
    for (const p of psus) {
      expect(p.source).toMatch(/^https:\/\/www\.cybenetics\.com\/evaluations\/psus\/\d+\//);
      expect(p.holdUpMs).toBeGreaterThan(p.pwrOkHoldUpMs);
      expect(p.ripple12vMv).toBeGreaterThan(0);
      expect(p.avgEfficiency115).toBeGreaterThan(80);
      expect(p.avgEfficiency115).toBeLessThan(100);
    }
  });
});
