import { describe, expect, it } from 'vitest';
import { channelGains, delayVerdict, estimateDelay, formatHz, sweepFrequency, sweepTimeFor } from '../src/tools/headphone-test/logic';

describe('channelGains', () => {
  it('isolates one side or plays both', () => {
    expect(channelGains('left')).toEqual({ left: 1, right: 0 });
    expect(channelGains('right')).toEqual({ left: 0, right: 1 });
    expect(channelGains('both')).toEqual({ left: 1, right: 1 });
  });
});

describe('sweepFrequency', () => {
  it('starts at 20 Hz, ends at 20 kHz and passes 632 Hz halfway', () => {
    expect(sweepFrequency(0, 20)).toBe(20);
    expect(sweepFrequency(20, 20)).toBeCloseTo(20000, 6);
    // Geometric mean of 20 and 20,000 = sqrt(400,000) ≈ 632.46
    expect(sweepFrequency(10, 20)).toBeCloseTo(632.456, 2);
  });
  it('clamps outside the sweep', () => {
    expect(sweepFrequency(-5, 20)).toBe(20);
    expect(sweepFrequency(99, 20)).toBeCloseTo(20000, 6);
  });
  it('is inverted by sweepTimeFor', () => {
    for (const f of [50, 440, 8000, 15000]) expect(sweepFrequency(sweepTimeFor(f, 20), 20)).toBeCloseTo(f, 6);
  });
});

describe('formatHz', () => {
  it('uses Hz below 10 kHz and kHz above', () => {
    expect(formatHz(440)).toBe('440 Hz');
    expect(formatHz(1234.4)).toBe('1,234 Hz');
    expect(formatHz(15200)).toBe('15.2 kHz');
  });
});

describe('estimateDelay', () => {
  const beats = Array.from({ length: 12 }, (_, i) => 1000 + i * 600);
  it('returns the median offset of taps after their beats', () => {
    const taps = beats.map((b, i) => b + 200 + (i % 2 ? 10 : -10));
    const r = estimateDelay(beats, taps)!;
    expect(r.delayMs).toBe(200);
    expect(r.spreadMs).toBe(10);
    expect(r.used).toBe(12);
  });
  it('ignores one wild tap', () => {
    const taps = beats.map((b) => b + 50);
    taps[3] = beats[3]! + 280;
    expect(estimateDelay(beats, taps)!.delayMs).toBe(50);
  });
  it('ignores taps far from any beat and handles no data', () => {
    expect(estimateDelay(beats, [99999])).toBeNull();
    expect(estimateDelay([1000], [1050])).toBeNull();
    expect(estimateDelay(beats, [])).toBeNull();
  });
});

describe('delayVerdict', () => {
  it('maps delay to perception bands', () => {
    expect(delayVerdict(10)).toMatch(/^Not noticeable/);
    expect(delayVerdict(50)).toMatch(/^Low/);
    expect(delayVerdict(120)).toMatch(/^Moderate/);
    expect(delayVerdict(300)).toMatch(/^High/);
  });
});
