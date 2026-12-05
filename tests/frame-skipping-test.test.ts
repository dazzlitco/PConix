import { describe, it, expect } from 'vitest';
import { frameStats, cellCount, litCell, frameTimeMs } from '../src/tools/frame-skipping-test/logic';

describe('frame skipping test', () => {
  it('reports no drops for steady 144 Hz frames', () => {
    const s = frameStats(Array(300).fill(1000 / 144));
    expect(s.dropped).toBe(0);
    expect(s.hz).toBeCloseTo(144, 5);
    expect(s.dropRate).toBe(0);
  });
  it('counts a double-length and a triple-length gap as 1 and 2 drops', () => {
    const p = 1000 / 60;
    const s = frameStats([...Array(100).fill(p), 2 * p, 3 * p]);
    expect(s.dropped).toBe(3);
    expect(s.frames).toBe(102);
    expect(s.dropRate).toBeCloseTo(3 / 105, 6);
    expect(s.longestMs).toBeCloseTo(3 * p, 6);
  });
  it('ignores jitter under 1.5 frame times and pauses over 250 ms', () => {
    const p = 1000 / 60;
    const s = frameStats([...Array(50).fill(p), p * 1.4, 500, 0, NaN]);
    expect(s.dropped).toBe(0);
    expect(s.frames).toBe(51);
  });
  it('handles no data', () => {
    const s = frameStats([]);
    expect(s.hz).toBeNull();
    expect(s.dropped).toBe(0);
  });
  it('sizes the camera pattern and wraps lit squares', () => {
    expect(cellCount(60)).toBe(10);
    expect(cellCount(144)).toBe(19);
    expect(cellCount(240)).toBe(28);
    expect(cellCount(1000)).toBe(64);
    expect(cellCount(0)).toBe(12);
    expect(cellCount(30)).toBe(8);
    expect(litCell(25, 10)).toBe(5);
    expect(litCell(-1, 10)).toBe(9);
    expect(frameTimeMs(240)).toBeCloseTo(4.1667, 3);
  });
});
