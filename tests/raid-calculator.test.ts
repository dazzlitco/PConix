import { describe, expect, it } from 'vitest';
import { calcRaid, parseSizes, toTiB, fmtTB } from '../src/tools/raid-calculator/logic';

const four = [4, 4, 4, 4];

describe('calcRaid usable capacity', () => {
  it('follows the brief formulas for four 4 TB drives', () => {
    expect(calcRaid('raid0', four).usableTB).toBe(16);
    expect(calcRaid('raid1', four).usableTB).toBe(4);
    expect(calcRaid('raid5', four).usableTB).toBe(12);
    expect(calcRaid('raid6', four).usableTB).toBe(8);
    expect(calcRaid('raid10', four).usableTB).toBe(8);
    expect(calcRaid('raidz1', four).usableTB).toBe(12);
    expect(calcRaid('raidz2', four).usableTB).toBe(8);
    expect(calcRaid('raidz3', four).usableTB).toBe(4);
  });
  it('uses the smallest drive and reports the unused space', () => {
    const r = calcRaid('raid5', [4, 4, 8]);
    expect(r.usableTB).toBe(8);
    expect(r.unusedTB).toBe(4);
    expect(r.redundancyTB).toBe(4);
    expect(r.rawTB).toBe(16);
    expect(r.efficiencyPct).toBe(50);
  });
  it('reports fault tolerance', () => {
    expect(calcRaid('raid0', four).survives).toBe(0);
    expect(calcRaid('raid1', [2, 2, 2]).survives).toBe(2);
    expect(calcRaid('raid6', four).survives).toBe(2);
    expect(calcRaid('raidz3', [1, 1, 1, 1, 1]).survives).toBe(3);
    expect(calcRaid('raid10', [1, 1, 1, 1, 1, 1]).tolerance).toContain('up to 3');
  });
});

describe('calcRaid limits', () => {
  it('enforces minimum drives (Dell table; RAIDZ = parity + 1)', () => {
    expect(calcRaid('raid5', [4, 4]).ok).toBe(false);
    expect(calcRaid('raid6', [4, 4, 4]).ok).toBe(false);
    expect(calcRaid('raidz1', [4, 4]).ok).toBe(true);
    expect(calcRaid('raidz3', [4, 4, 4]).ok).toBe(false);
    expect(calcRaid('raidz3', four).ok).toBe(true);
  });
  it('needs an even drive count for RAID 10', () => {
    expect(calcRaid('raid10', [4, 4, 4, 4, 4]).error).toMatch(/even/);
  });
});

describe('helpers', () => {
  it('parses drive lists', () => {
    expect(parseSizes('4, 4,8')).toEqual([4, 4, 8]);
    expect(parseSizes('4 4 0')).toBeNull();
    expect(parseSizes('')).toBeNull();
    expect(parseSizes('4, x')).toBeNull();
  });
  it('converts TB to TiB', () => {
    expect(toTiB(1)).toBeCloseTo(0.9095, 4);
    expect(fmtTB(12)).toBe('12 TB');
  });
});
