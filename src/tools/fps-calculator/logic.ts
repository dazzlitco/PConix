/**
 * FPS calculator. Looks up measured average FPS from src/data/benchmarks.json (BUILD_BRIEF §9:
 * never a made-up formula). Values are geometric means over one publisher's game suite, measured
 * with a fast CPU, so they show what the graphics card can do when the CPU is not holding it back.
 */

export type Resolution = '1080p' | '1440p' | '4k';
export const RESOLUTIONS: Resolution[] = ['1080p', '1440p', '4k'];
export const RES_LABEL: Record<Resolution, string> = { '1080p': '1080p', '1440p': '1440p', '4k': '4K' };

export interface GpuFps {
  gpu: string;
  fps: Record<Resolution, number>;
}

export interface BenchRow { gpu: string; resolution: Resolution; avgFps: number }

/** Group flat benchmark rows into one entry per GPU. GPUs missing a resolution are dropped. */
export function groupByGpu(rows: BenchRow[]): GpuFps[] {
  const map = new Map<string, Partial<Record<Resolution, number>>>();
  for (const r of rows) map.set(r.gpu, { ...map.get(r.gpu), [r.resolution]: r.avgFps });
  const out: GpuFps[] = [];
  for (const [gpu, f] of map) {
    if (RESOLUTIONS.every((res) => typeof f[res] === 'number')) out.push({ gpu, fps: f as Record<Resolution, number> });
  }
  return out.sort((a, b) => b.fps['1440p'] - a.fps['1440p']);
}

export function vendorOf(gpu: string): 'NVIDIA' | 'AMD' | 'Intel' | 'Other' {
  if (/^GeForce|^RTX|^GTX/i.test(gpu)) return 'NVIDIA';
  if (/^Radeon|^RX/i.test(gpu)) return 'AMD';
  if (/^Intel|^Arc/i.test(gpu)) return 'Intel';
  return 'Other';
}

/** Share of the fastest card's FPS at the same resolution, 0–100. */
export function percentOfTop(list: GpuFps[], gpu: string, res: Resolution): number | null {
  const g = list.find((x) => x.gpu === gpu);
  if (!g) return null;
  const top = Math.max(...list.map((x) => x.fps[res]));
  return (g.fps[res] / top) * 100;
}

export const REFRESH_TARGETS = [60, 144, 240] as const;

/** Highest common refresh-rate target the average FPS reaches, or null below 60. */
export function refreshTarget(fps: number): (typeof REFRESH_TARGETS)[number] | null {
  let best: (typeof REFRESH_TARGETS)[number] | null = null;
  for (const t of REFRESH_TARGETS) if (fps >= t) best = t;
  return best;
}

/** The n cards closest in FPS at a resolution, excluding the card itself, nearest first. */
export function nearestCards(list: GpuFps[], gpu: string, res: Resolution, n = 4): GpuFps[] {
  const g = list.find((x) => x.gpu === gpu);
  if (!g) return [];
  return list
    .filter((x) => x.gpu !== gpu)
    .sort((a, b) => Math.abs(a.fps[res] - g.fps[res]) - Math.abs(b.fps[res] - g.fps[res]))
    .slice(0, n)
    .sort((a, b) => b.fps[res] - a.fps[res]);
}
