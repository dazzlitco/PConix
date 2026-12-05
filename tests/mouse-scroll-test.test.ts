import { describe, expect, it } from 'vitest';
import { commonStep, gestures, peakRate, reversedFlags, sign, summarize, unitFor, verdict, type WheelStep } from '../src/tools/mouse-scroll-test/logic';

const run = (dys: number[], start = 0, gap = 50): WheelStep[] => dys.map((dy, i) => ({ t: start + i * gap, dy, dx: 0 }));

describe('unitFor and sign', () => {
  it('maps deltaMode as MDN lists it', () => {
    expect(unitFor(0)).toBe('pixels');
    expect(unitFor(1)).toBe('lines');
    expect(unitFor(2)).toBe('pages');
  });
  it('treats negative as up and ignores zero or NaN', () => {
    expect(sign(-3)).toBe(-1);
    expect(sign(100)).toBe(1);
    expect(sign(0)).toBe(0);
    expect(sign(NaN)).toBe(0);
  });
});

describe('gestures', () => {
  it('counts a stray step back inside one steady scroll', () => {
    const g = gestures(run([100, 100, -100, 100, 100]));
    expect(g).toEqual([{ dir: 1, steps: 5, reversed: 1 }]);
  });
  it('splits scrolls separated by a pause, so changing direction is not a jump', () => {
    const steps = [...run([100, 100, 100]), ...run([-100, -100], 1000)];
    expect(gestures(steps)).toEqual([
      { dir: 1, steps: 3, reversed: 0 },
      { dir: -1, steps: 2, reversed: 0 },
    ]);
  });
  it('ignores horizontal-only steps', () => {
    expect(gestures([{ t: 0, dy: 0, dx: 50 }])).toEqual([]);
  });
});

describe('peakRate', () => {
  it('finds the busiest one-second window', () => {
    expect(peakRate([0, 100, 200, 1500, 1600])).toBe(3);
    expect(peakRate([0, 999])).toBe(2);
    expect(peakRate([0, 1000])).toBe(1);
    expect(peakRate([])).toBe(0);
  });
});

describe('commonStep', () => {
  it('returns the repeating step size, or null when none repeats', () => {
    expect(commonStep([100, -100, 100, 53])).toBe(100);
    expect(commonStep([4.01, 3.98, 4])).toBe(4);
    expect(commonStep([1, 2, 3])).toBeNull();
  });
});

describe('summarize and verdict', () => {
  it('counts directions and gives a plain verdict', () => {
    const s = summarize([...run([100, 100]), { t: 2000, dy: 0, dx: -30 }]);
    expect([s.up, s.down, s.left, s.right, s.reversed]).toEqual([0, 2, 1, 0, 0]);
    expect(verdict(s).text).toBe('Now scroll up too');
  });
  it('flags reversed steps first', () => {
    expect(verdict(summarize(run([100, -100, 100]))).level).toBe('warn');
  });
  it('passes after enough clean steps both ways', () => {
    const s = summarize([...run(Array(25).fill(100)), ...run(Array(25).fill(-100), 5000)]);
    expect(verdict(s)).toEqual({ level: 'ok', text: 'No jumps in 50 steps' });
  });
});

describe('reversedFlags', () => {
  it('marks only the stray step', () => {
    expect(reversedFlags(run([100, 100, -100, 100]))).toEqual([false, false, true, false]);
  });
});
