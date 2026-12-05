import { describe, expect, it } from 'vitest';
import { ARTIFACT_HELP, nextX, pixelsPerFrame, ROWS, SPEEDS } from '../src/tools/ghosting-test/logic';

describe('pixelsPerFrame', () => {
  it('divides speed by refresh rate', () => {
    expect(pixelsPerFrame(960, 60)).toBe(16);
    expect(pixelsPerFrame(960, 144)).toBeCloseTo(6.667, 3);
    expect(pixelsPerFrame(960, 240)).toBe(4);
  });
  it('rejects zero or negative values', () => {
    expect(pixelsPerFrame(960, 0)).toBeNull();
    expect(pixelsPerFrame(0, 60)).toBeNull();
  });
});

describe('nextX', () => {
  it('moves right by the step', () => {
    expect(nextX(100, 16, 1000, 80)).toBe(116);
  });
  it('wraps fully off-screen after the right edge', () => {
    expect(nextX(995, 16, 1000, 80)).toBe(-80);
  });
});

describe('test data', () => {
  it('has the classic 960 px/s speed and three backgrounds', () => {
    expect(SPEEDS).toContain(960);
    expect(ROWS.map((r) => r.id)).toEqual(['dark', 'mid', 'light']);
  });
  it('describes every artifact', () => {
    for (const k of ['ghosting', 'overshoot', 'smearing', 'blur'] as const) {
      expect(ARTIFACT_HELP[k].looks.length).toBeGreaterThan(10);
      expect(ARTIFACT_HELP[k].fix.length).toBeGreaterThan(10);
    }
  });
});
