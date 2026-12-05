import { describe, expect, it } from 'vitest';
import { BLEED_PATTERNS, grayHex, hintColor, step } from '../src/tools/backlight-bleed-test/logic';

describe('grayHex', () => {
  it('maps percentages to grays and clamps', () => {
    expect(grayHex(0)).toBe('#000000');
    expect(grayHex(100)).toBe('#ffffff');
    expect(grayHex(10)).toBe('#1a1a1a');
    expect(grayHex(5)).toBe('#0d0d0d');
    expect(grayHex(-3)).toBe('#000000');
    expect(grayHex(NaN)).toBe('#000000');
  });
});

describe('patterns', () => {
  it('start with pure black and get lighter', () => {
    expect(BLEED_PATTERNS[0].level).toBe(0);
    const levels = BLEED_PATTERNS.map((p) => p.level);
    expect([...levels].sort((a, b) => a - b)).toEqual(levels);
  });
});

describe('step and hintColor', () => {
  it('wraps both ways', () => {
    expect(step(4, 1, 5)).toBe(0);
    expect(step(0, -1, 5)).toBe(4);
    expect(step(0, 1, 0)).toBe(0);
  });
  it('keeps the hint readable', () => {
    expect(hintColor(0)).toBe('#ffffff');
    expect(hintColor(90)).toBe('#000000');
  });
});
