import { describe, expect, it } from 'vitest';
import { cellAt, cellsAlong, coveragePct, ghostVerdict, gridSize, multiVerdict, touchSupportText } from '../src/tools/touch-screen-test/logic';

describe('gridSize', () => {
  it('fits roughly 40 px tiles and never returns zero', () => {
    expect(gridSize(800, 400)).toEqual({ cols: 20, rows: 10 });
    expect(gridSize(10, 10)).toEqual({ cols: 1, rows: 1 });
    expect(gridSize(NaN, -5)).toEqual({ cols: 1, rows: 1 });
  });
});

describe('cellAt', () => {
  it('maps points to cells and rejects points outside', () => {
    expect(cellAt(0, 0, 800, 400, 20, 10)).toBe(0);
    expect(cellAt(799, 399, 800, 400, 20, 10)).toBe(199);
    expect(cellAt(45, 41, 800, 400, 20, 10)).toBe(21);
    expect(cellAt(800, 10, 800, 400, 20, 10)).toBe(-1);
    expect(cellAt(-1, 10, 800, 400, 20, 10)).toBe(-1);
  });
});

describe('cellsAlong', () => {
  it('fills every cell a fast swipe crosses', () => {
    expect(cellsAlong(5, 5, 795, 5, 800, 400, 20, 10)).toEqual(Array.from({ length: 20 }, (_, i) => i));
  });
  it('returns one cell for a tap', () => {
    expect(cellsAlong(45, 41, 45, 41, 800, 400, 20, 10)).toEqual([21]);
  });
});

describe('coveragePct', () => {
  it('rounds and clamps', () => {
    expect(coveragePct(50, 200)).toBe(25);
    expect(coveragePct(300, 200)).toBe(100);
    expect(coveragePct(1, 0)).toBe(0);
  });
});

describe('texts', () => {
  it('describes touch support', () => {
    expect(touchSupportText(10)).toBe('10 touches');
    expect(touchSupportText(1)).toBe('1 touch');
    expect(touchSupportText(0)).toBe('No touch reported');
    expect(touchSupportText(undefined)).toBe('Not reported');
  });
  it('flags ghost touches', () => {
    expect(ghostVerdict(0, 15).ok).toBe(true);
    expect(ghostVerdict(2, 15)).toEqual({ ok: false, text: '2 touches in 15 s with hands off: possible ghost touch' });
  });
  it('compares fingers seen with the reported maximum', () => {
    expect(multiVerdict(0, 10)).toBe('Put fingers on the test area');
    expect(multiVerdict(5, 5)).toBe('5 at once: the full 5 your device reports');
    expect(multiVerdict(3, 10)).toBe('3 at once of 10 reported');
    expect(multiVerdict(2, 0)).toBe('2 at once');
  });
});
