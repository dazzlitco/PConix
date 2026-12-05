import { describe, expect, it } from 'vitest';
import { HDR_STEPS, pqDecode, pqEncode, summarize } from '../src/tools/hdr-test/logic';

describe('PQ (SMPTE ST 2084)', () => {
  it('maps the ends of the range', () => {
    expect(pqEncode(0)).toBeCloseTo(0, 5);
    expect(pqEncode(10000)).toBeCloseTo(1, 6);
  });
  it('matches published PQ code values', () => {
    // Widely published: 100 nits ≈ 0.508, 203 nits ≈ 0.58, 1000 nits ≈ 0.752
    expect(pqEncode(100)).toBeCloseTo(0.508, 3);
    expect(pqEncode(203)).toBeCloseTo(0.58, 2);
    expect(pqEncode(1000)).toBeCloseTo(0.752, 3);
  });
  it('round-trips', () => {
    for (const n of HDR_STEPS) expect(pqDecode(pqEncode(n))).toBeCloseTo(n, 6);
  });
  it('clamps bad input', () => {
    expect(pqEncode(-5)).toBeCloseTo(0, 5);
    expect(pqEncode(20000)).toBeCloseTo(1, 6);
    expect(pqEncode(NaN)).toBeCloseTo(0, 5);
  });
});

describe('summarize', () => {
  it('prefers HDR, then wide gamut, then SDR', () => {
    expect(summarize({ dynamicRange: true, videoDynamicRange: false, gamut: 'p3' }).level).toBe('hdr');
    expect(summarize({ dynamicRange: false, videoDynamicRange: true, gamut: 'srgb' }).level).toBe('hdr');
    expect(summarize({ dynamicRange: false, videoDynamicRange: false, gamut: 'p3' }).level).toBe('wcg');
    expect(summarize({ dynamicRange: false, videoDynamicRange: false, gamut: 'srgb' }).level).toBe('sdr');
  });
});
