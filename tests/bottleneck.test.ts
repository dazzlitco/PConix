import { describe, expect, it } from 'vitest';
import { checkBottleneck, fpsToFrameTime } from '../src/tools/bottleneck/logic';

describe('checkBottleneck', () => {
  it('calls it GPU-limited when GPU Busy is at least 90% of frame time', () => {
    const r = checkBottleneck({ frameTimeMs: 10, gpuBusyMs: 9.5 })!;
    expect(r.verdict).toBe('gpu');
    expect(r.fps).toBe(100);
    expect(r.gpuShare).toBeCloseTo(0.95, 10);
    expect(checkBottleneck({ frameTimeMs: 10, gpuBusyMs: 9 })!.verdict).toBe('gpu');
  });
  it('calls it CPU-limited at 75% or less', () => {
    const r = checkBottleneck({ frameTimeMs: 10, gpuBusyMs: 5 })!;
    expect(r.verdict).toBe('cpu');
    expect(r.gpuLimitFps).toBe(200);
    expect(checkBottleneck({ frameTimeMs: 10, gpuBusyMs: 7.5 })!.verdict).toBe('cpu');
  });
  it('calls it mixed in between', () => {
    expect(checkBottleneck({ frameTimeMs: 10, gpuBusyMs: 8 })!.verdict).toBe('mixed');
  });
  it('detects a frame cap before judging hardware', () => {
    expect(checkBottleneck({ frameTimeMs: fpsToFrameTime(144), gpuBusyMs: 4, capFps: 144 })!.verdict).toBe('capped');
    expect(checkBottleneck({ frameTimeMs: fpsToFrameTime(120), gpuBusyMs: 4, capFps: 144 })!.verdict).toBe('cpu');
  });
  it('flags readings where GPU Busy is clearly longer than frame time', () => {
    expect(checkBottleneck({ frameTimeMs: 10, gpuBusyMs: 10.4 })!.verdict).toBe('gpu');
    expect(checkBottleneck({ frameTimeMs: 10, gpuBusyMs: 11 })!.verdict).toBe('check');
  });
  it('rejects empty input', () => {
    expect(checkBottleneck({ frameTimeMs: 0, gpuBusyMs: 5 })).toBeNull();
    expect(checkBottleneck({ frameTimeMs: 10, gpuBusyMs: 0 })).toBeNull();
  });
});
