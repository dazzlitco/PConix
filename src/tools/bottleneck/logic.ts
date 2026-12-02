/**
 * Bottleneck checker (D-025). Reads two numbers the user measures with Intel PresentMon:
 * - Frame Time: "the total amount of time in between frames on the CPU" (PresentMon capture README)
 * - GPU Busy: "how long the GPU spent working on this frame" (PresentMon capture README)
 * If frame time is much longer than GPU Busy, something other than the GPU (usually the CPU) limits
 * performance; if they are nearly equal, the GPU is the limit (TechSpot, "Intel PresentMon").
 * The 90% and 75% cut-offs are PConix's own choice and are stated on the page.
 */

export const THRESHOLDS = {
  /** GPU Busy at or above this share of frame time: the graphics card is the limit. */
  gpuBound: 0.9,
  /** GPU Busy at or below this share: the processor (or the game engine) is the limit. */
  cpuBound: 0.75,
  /** FPS within this share of a frame cap counts as capped. */
  capMargin: 0.97,
  /** GPU Busy can exceed an averaged frame time slightly; beyond this, the readings look wrong. */
  overTolerance: 1.05,
} as const;

export type Verdict = 'gpu' | 'cpu' | 'mixed' | 'capped' | 'check';

export interface BottleneckInput {
  /** Average frame time in ms, or derived from FPS. */
  frameTimeMs: number;
  /** Average GPU Busy in ms. */
  gpuBusyMs: number;
  /** Optional frame cap or monitor refresh rate in FPS / Hz when V-Sync or a limiter is on. */
  capFps?: number;
}

export interface BottleneckResult {
  verdict: Verdict;
  fps: number;
  /** GPU Busy as a share of frame time, 0–1. */
  gpuShare: number;
  /** Rough upper bound on FPS if only the GPU's work set the pace: 1000 ÷ GPU Busy. */
  gpuLimitFps: number;
}

export const fpsToFrameTime = (fps: number) => 1000 / fps;

export function checkBottleneck(i: BottleneckInput): BottleneckResult | null {
  if (!(i.frameTimeMs > 0 && i.gpuBusyMs > 0)) return null;
  const fps = 1000 / i.frameTimeMs;
  const gpuShare = i.gpuBusyMs / i.frameTimeMs;
  const gpuLimitFps = 1000 / i.gpuBusyMs;
  let verdict: Verdict;
  if (gpuShare > THRESHOLDS.overTolerance) verdict = 'check';
  else if (i.capFps && i.capFps > 0 && fps >= i.capFps * THRESHOLDS.capMargin) verdict = 'capped';
  else if (gpuShare >= THRESHOLDS.gpuBound) verdict = 'gpu';
  else if (gpuShare <= THRESHOLDS.cpuBound) verdict = 'cpu';
  else verdict = 'mixed';
  return { verdict, fps, gpuShare: Math.min(gpuShare, 1), gpuLimitFps };
}
