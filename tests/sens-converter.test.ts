import { describe, expect, it } from 'vitest';
import { cm360, convertSens, edpi, parseInput } from '../src/tools/sens-converter/logic';

// Yaw values below are test inputs only. Live values come from src/data/games.json with sources.
const VAL = 0.07;
const CS2 = 0.022;
const OW2 = 0.0066;

describe('convertSens', () => {
  it('converts between games by yaw ratio', () => {
    expect(convertSens(0.35, VAL, CS2)).toBeCloseTo(1.1136, 4);
    expect(convertSens(0.35, VAL, OW2)).toBeCloseTo(3.7121, 4);
  });
  it('round-trips back to the original value', () => {
    const there = convertSens(0.35, VAL, CS2)!;
    expect(convertSens(there, CS2, VAL)).toBeCloseTo(0.35, 10);
  });
  it('returns the same value for the same game', () => {
    expect(convertSens(1.25, CS2, CS2)).toBe(1.25);
  });
  it('rejects zero, negative and non-numeric input', () => {
    expect(convertSens(0, VAL, CS2)).toBeNull();
    expect(convertSens(-1, VAL, CS2)).toBeNull();
    expect(convertSens(NaN, VAL, CS2)).toBeNull();
    expect(convertSens(1, 0, CS2)).toBeNull();
    expect(convertSens(1, VAL, 0)).toBeNull();
    expect(convertSens(Infinity, VAL, CS2)).toBeNull();
  });
  it('handles very large and very small values without overflow', () => {
    expect(convertSens(1e6, VAL, CS2)).toBeCloseTo(3181818.18, 1);
    expect(convertSens(1e-6, VAL, CS2)).toBeCloseTo(3.18e-6, 8);
  });
});

describe('cm360', () => {
  it('matches the worked example in the template (800 DPI, 0.35 Valorant)', () => {
    expect(cm360(800, 0.35, VAL)).toBeCloseTo(46.65, 2);
  });
  it('is identical before and after a conversion', () => {
    const cs = convertSens(0.35, VAL, CS2)!;
    expect(cm360(800, cs, CS2)).toBeCloseTo(cm360(800, 0.35, VAL)!, 10);
  });
  it('rejects invalid input', () => {
    expect(cm360(0, 0.35, VAL)).toBeNull();
    expect(cm360(800, -1, VAL)).toBeNull();
    expect(cm360(NaN, 0.35, VAL)).toBeNull();
  });
});

describe('edpi', () => {
  it('multiplies DPI by sensitivity', () => {
    expect(edpi(800, 0.35)).toBe(280);
  });
  it('rejects invalid input', () => {
    expect(edpi(0, 1)).toBeNull();
    expect(edpi(800, 0)).toBeNull();
  });
});

describe('parseInput', () => {
  it('reads dots and commas as decimals', () => {
    expect(parseInput('0.35')).toBe(0.35);
    expect(parseInput(' 0,35 ')).toBe(0.35);
  });
  it('returns NaN for empty or junk input', () => {
    expect(parseInput('')).toBeNaN();
    expect(parseInput('abc')).toBeNaN();
  });
});

describe('games.json cross-checks', () => {
  it('matches the CS2 → Fortnite example in the cited csdb.gg table (CS2 1.5 = Fortnite 5.94)', async () => {
    const games: { id: string; yaw: number }[] = (await import('../src/data/games.json')).default;
    const y = Object.fromEntries(games.map((g) => [g.id, g.yaw]));
    expect(convertSens(1.5, y.cs2, y.fortnite)).toBeCloseTo(5.94, 2);
  });
  it('matches the mouse-sensitivity.com Fortnite range (400 DPI: 5.1 to 20.6 for 80 to 20 cm/360)', async () => {
    const games: { id: string; yaw: number }[] = (await import('../src/data/games.json')).default;
    const fn = games.find((g) => g.id === 'fortnite')!.yaw;
    // The source rounds its range to one decimal, so allow 1 cm either way.
    expect(Math.abs(cm360(400, 5.1, fn)! - 80)).toBeLessThan(1);
    expect(Math.abs(cm360(400, 20.6, fn)! - 20)).toBeLessThan(1);
  });
});

import { sensForCm360 } from '../src/tools/sens-converter/logic';
describe('sensForCm360', () => {
  it('is the inverse of cm360', () => {
    const cm = cm360(800, 0.4, 0.07)!;
    expect(sensForCm360(cm, 800, 0.07)).toBeCloseTo(0.4, 10);
    expect(sensForCm360(40.82, 800, 0.07)).toBeCloseTo(0.4, 3);
  });
  it('rejects bad input', () => {
    expect(sensForCm360(0, 800, 0.07)).toBeNull();
    expect(sensForCm360(30, -1, 0.07)).toBeNull();
  });
});
