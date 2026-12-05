import { describe, it, expect } from 'vitest';
import { physicalResolution, resolutionName, aspectRatio, scalingPercent } from '../src/tools/screen-resolution/logic';

describe('screen resolution checker', () => {
  it('turns CSS pixels and scaling into physical pixels', () => {
    expect(physicalResolution(1536, 864, 1.25)).toEqual({ w: 1920, h: 1080 });
    expect(physicalResolution(1463, 823, 1.75)).toEqual({ w: 2560, h: 1440 });
    expect(physicalResolution(1440, 900, 2)).toEqual({ w: 2880, h: 1800 });
    expect(physicalResolution(393, 852, 3)).toEqual({ w: 2556, h: 1179 });
    expect(physicalResolution(0, 900, 2)).toBeNull();
    expect(physicalResolution(1920, 1080, NaN)).toBeNull();
  });
  it('names common resolutions, allowing rounding', () => {
    expect(resolutionName(1920, 1080)).toBe('Full HD (1080p)');
    expect(resolutionName(1080, 1920)).toBe('Full HD (1080p)');
    expect(resolutionName(2561, 1440)).toBe('QHD (1440p)');
    expect(resolutionName(3840, 2160)).toBe('4K UHD');
    expect(resolutionName(2556, 1179)).toBeNull();
  });
  it('finds the aspect ratio', () => {
    expect(aspectRatio(1920, 1080)).toBe('16:9');
    expect(aspectRatio(2560, 1600)).toBe('16:10');
    expect(aspectRatio(3440, 1440)).toBe('21:9');
    expect(aspectRatio(5120, 1440)).toBe('32:9');
    expect(aspectRatio(1366, 768)).toBe('16:9');
    expect(aspectRatio(2532, 1170)).toBe('19.5:9');
    expect(aspectRatio(2400, 1080)).toBe('20:9');
    expect(aspectRatio(1000, 300)).toBe('10:3');
    expect(aspectRatio(0, 10)).toBeNull();
  });
  it('reports scaling as a percentage', () => {
    expect(scalingPercent(1.25)).toBe(125);
    expect(scalingPercent(1.5)).toBe(150);
    expect(scalingPercent(0)).toBeNull();
  });
});
