import { describe, expect, it } from 'vitest';
import { clickStats, cycle, DEAD_PIXEL_COLORS, estimateRefreshRate, median } from '../src/tools/screen-tests/logic';

describe('cycle', () => {
  it('wraps forwards and backwards', () => {
    const n = DEAD_PIXEL_COLORS.length;
    expect(cycle(n - 1, 1, n)).toBe(0);
    expect(cycle(0, -1, n)).toBe(n - 1);
    expect(cycle(3, 1, n)).toBe(4);
  });
});

describe('median', () => {
  it('handles odd, even and empty lists', () => {
    expect(median([3, 1, 2])).toBe(2);
    expect(median([4, 1, 3, 2])).toBe(2.5);
    expect(median([])).toBeNull();
  });
});

describe('estimateRefreshRate', () => {
  const frames = (hz: number, n = 120) => Array.from({ length: n }, () => 1000 / hz);
  it('detects common rates', () => {
    const r60 = estimateRefreshRate(frames(60))!;
    expect(r60.hz).toBeCloseTo(60, 6);
    expect(r60.nearest).toBe(60);
    expect(estimateRefreshRate(frames(144))!.nearest).toBe(144);
    expect(estimateRefreshRate(frames(240))!.nearest).toBe(240);
  });
  it('ignores dropped frames thanks to the median', () => {
    const f = frames(144);
    f[10] = 1000 / 72; f[50] = 1000 / 48;
    expect(estimateRefreshRate(f)!.nearest).toBe(144);
  });
  it('returns no nearest rate for unusual values', () => {
    const r = estimateRefreshRate(frames(130))!;
    expect(r.hz).toBeCloseTo(130, 5);
    expect(r.nearest).toBeNull();
  });
  it('returns null with no usable data', () => {
    expect(estimateRefreshRate([])).toBeNull();
    expect(estimateRefreshRate([0, -5, 5000])).toBeNull();
  });
});

describe('clickStats', () => {
  it('counts clicks and gaps', () => {
    const s = clickStats([0, 300, 700], 80);
    expect(s).toEqual({ clicks: 3, lastGap: 400, shortestGap: 300, suspect: 0 });
  });
  it('flags gaps under the threshold', () => {
    const s = clickStats([0, 20, 500, 530], 80);
    expect(s.suspect).toBe(2);
    expect(s.shortestGap).toBe(20);
  });
  it('handles zero and one click', () => {
    expect(clickStats([], 80)).toEqual({ clicks: 0, lastGap: null, shortestGap: null, suspect: 0 });
    expect(clickStats([100], 80).lastGap).toBeNull();
  });
});
