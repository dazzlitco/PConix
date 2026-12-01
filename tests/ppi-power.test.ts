import { describe, expect, it } from 'vitest';
import { ppi, dotPitchMm, screenSize, pixelBlendDistanceIn, aspectRatio } from '../src/tools/ppi-calculator/logic';
import { kwhPerYear, powerCost, yearlySaving, paybackYears, num } from '../src/tools/power-cost/logic';

describe('ppi', () => {
  it('follows √(w² + h²) ÷ diagonal', () => {
    expect(ppi(1920, 1080, 24)).toBeCloseTo(91.79, 2);
    expect(ppi(2560, 1440, 27)).toBeCloseTo(108.79, 2);
    expect(ppi(3840, 2160, 27)).toBeCloseTo(163.18, 2);
    expect(ppi(1920, 1080, 0)).toBeNull();
  });
  it('derives pitch, size and viewing distance', () => {
    expect(dotPitchMm(100)).toBeCloseTo(0.254, 6);
    const s = screenSize(1920, 1080, 24);
    expect(Math.hypot(s.widthIn, s.heightIn)).toBeCloseTo(24, 6);
    expect(pixelBlendDistanceIn(100)).toBeCloseTo(34.38, 2);
  });
  it('simplifies aspect ratios', () => {
    expect(aspectRatio(1920, 1080)).toBe('16:9');
    expect(aspectRatio(1920, 1200)).toBe('8:5');
    expect(aspectRatio(3440, 1440)).toBe('21.5:9');
  });
});

describe('power cost', () => {
  it('follows watts × hours × 365 ÷ 1000 × price', () => {
    expect(kwhPerYear(100, 24)).toBe(876);
    const r = powerCost(10, 24, 0.2)!;
    expect(r.kwhYear).toBeCloseTo(87.6, 6);
    expect(r.perYear).toBeCloseTo(17.52, 6);
    expect(r.perMonth).toBeCloseTo(1.46, 6);
    expect(powerCost(10, 25, 0.2)).toBeNull();
    expect(powerCost(-1, 5, 0.2)).toBeNull();
  });
  it('compares devices and payback', () => {
    const a = powerCost(100, 24, 0.3)!, b = powerCost(10, 24, 0.3)!;
    expect(yearlySaving(a, b)).toBeCloseTo(236.52, 2);
    expect(paybackYears(200, 100)).toBe(2);
    expect(paybackYears(200, 0)).toBeNull();
  });
  it('parses comma decimals and rejects blanks', () => {
    expect(num('0,25')).toBe(0.25);
    expect(Number.isNaN(num(' '))).toBe(true);
  });
});
