import { describe, expect, it } from 'vitest';
import { deviationPct, measuredDpi, nearestCommonDpi, offAxisPct, summarizeRuns, toInches } from '../src/tools/mouse-dpi-test/logic';

describe('toInches', () => {
  it('converts centimeters and passes inches through', () => {
    expect(toInches(2.54, 'cm')).toBeCloseTo(1, 10);
    expect(toInches(10, 'in')).toBe(10);
  });
  it('rejects zero, negative and non-numbers', () => {
    expect(toInches(0, 'cm')).toBeNull();
    expect(toInches(-5, 'in')).toBeNull();
    expect(toInches(Number.NaN, 'cm')).toBeNull();
  });
});

describe('measuredDpi', () => {
  it('divides counts by inches moved', () => {
    expect(measuredDpi(8000, 10, 'in')).toBe(800);
    // 800 DPI over 25.4 cm (10 inches) = 8000 counts.
    expect(measuredDpi(8000, 25.4, 'cm')).toBeCloseTo(800, 10);
  });
  it('ignores the direction of movement', () => {
    expect(measuredDpi(-16000, 10, 'in')).toBe(1600);
  });
  it('returns null with no movement or no distance', () => {
    expect(measuredDpi(0, 10, 'in')).toBeNull();
    expect(measuredDpi(500, 0, 'cm')).toBeNull();
  });
});

describe('deviationPct', () => {
  it('is positive when the mouse reports more counts than claimed', () => {
    expect(deviationPct(840, 800)).toBeCloseTo(5, 10);
    expect(deviationPct(760, 800)).toBeCloseTo(-5, 10);
  });
  it('needs a positive claimed DPI', () => {
    expect(deviationPct(800, 0)).toBeNull();
  });
});

describe('offAxisPct', () => {
  it('measures sideways drift against the main movement', () => {
    expect(offAxisPct(8000, 400)).toBe(5);
    expect(offAxisPct(-8000, -400)).toBe(5);
    expect(offAxisPct(0, 10)).toBeNull();
  });
});

describe('summarizeRuns', () => {
  it('averages runs and reports the range as a share of the mean', () => {
    const s = summarizeRuns([790, 800, 810])!;
    expect(s.mean).toBe(800);
    expect(s.spreadPct).toBeCloseTo(2.5, 10);
    expect(s.runs).toBe(3);
  });
  it('skips invalid values and handles no runs', () => {
    expect(summarizeRuns([800, Number.NaN, -1])!.runs).toBe(1);
    expect(summarizeRuns([])).toBeNull();
  });
});

describe('nearestCommonDpi', () => {
  it('snaps to a common setting within tolerance', () => {
    expect(nearestCommonDpi(812)).toBe(800);
    expect(nearestCommonDpi(1585)).toBe(1600);
  });
  it('returns null when nothing is close', () => {
    expect(nearestCommonDpi(1400)).toBeNull();
  });
});
