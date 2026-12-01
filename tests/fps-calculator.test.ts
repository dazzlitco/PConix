import { describe, expect, it } from 'vitest';
import { groupByGpu, vendorOf, percentOfTop, refreshTarget, nearestCards, type BenchRow } from '../src/tools/fps-calculator/logic';
import benchmarks from '../src/data/benchmarks.json';

const modern = benchmarks.filter((b) => b.game.includes('11-game'));
const rows = modern as unknown as BenchRow[];
const list = groupByGpu(rows);

describe('benchmarks.json', () => {
  it('has all three resolutions for every GPU, and unique ids', () => {
    expect(list.length * 3).toBe(modern.length);
    expect(new Set(benchmarks.map((b) => b.id)).size).toBe(benchmarks.length);
  });
  it('matches spot-checked rows from the cited Tom\'s Hardware table', () => {
    const b580 = list.find((g) => g.gpu === 'Intel Arc B580')!;
    expect(b580.fps).toEqual({ '1080p': 71.5, '1440p': 50.7, '4k': 27.6 });
    expect(list.find((g) => g.gpu === 'GeForce RTX 5090')!.fps['1080p']).toBe(203.8);
  });
  it('every record cites the source and has positive FPS', () => {
    for (const b of modern) {
      expect(b.source).toMatch(/^https:\/\/www\.tomshardware\.com\//);
      expect(b.avgFps).toBeGreaterThan(0);
    }
  });
});

describe('fps logic', () => {
  it('names vendors', () => {
    expect(vendorOf('GeForce RTX 4060')).toBe('NVIDIA');
    expect(vendorOf('Radeon RX 7600')).toBe('AMD');
    expect(vendorOf('Intel Arc B570')).toBe('Intel');
  });
  it('gives the top card 100% and others a share', () => {
    expect(percentOfTop(list, 'GeForce RTX 5090', '4k')).toBe(100);
    expect(percentOfTop(list, 'GeForce RTX 4090', '1080p')).toBeCloseTo((183.6 / 203.8) * 100, 5);
    expect(percentOfTop(list, 'Not a GPU', '4k')).toBeNull();
  });
  it('picks the highest refresh target reached', () => {
    expect(refreshTarget(59.9)).toBeNull();
    expect(refreshTarget(60)).toBe(60);
    expect(refreshTarget(150)).toBe(144);
    expect(refreshTarget(240)).toBe(240);
  });
  it('finds nearby cards, excluding the card itself', () => {
    const near = nearestCards(list, 'GeForce RTX 4060', '1080p', 3);
    expect(near).toHaveLength(3);
    expect(near.map((g) => g.gpu)).not.toContain('GeForce RTX 4060');
    expect(near.map((g) => g.gpu)).toContain('Intel Arc B580');
  });
});
