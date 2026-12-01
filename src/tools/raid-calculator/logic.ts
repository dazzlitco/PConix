/**
 * RAID and ZFS usable-capacity math (BUILD_BRIEF §9).
 * RAID 0: n×s · RAID 1: s · RAID 5 / RAIDZ1: (n−1)×s · RAID 6 / RAIDZ2: (n−2)×s · RAIDZ3: (n−3)×s · RAID 10: n×s÷2
 * Minimum drives and fault tolerance: Dell PowerEdge RAID levels table (RAID 0/1/5/6/10) and the OpenZFS
 * zpoolconcepts(7) manual (RAIDZ: minimum devices = parity + 1, survives P failures, holds ≈ (N−P)×X).
 * s is the smallest drive: every level uses only that much of each drive.
 */

export type Level = 'raid0' | 'raid1' | 'raid5' | 'raid6' | 'raid10' | 'raidz1' | 'raidz2' | 'raidz3';

export interface LevelInfo { id: Level; name: string; minDrives: number; evenOnly?: boolean; zfs?: boolean }

export const LEVELS: LevelInfo[] = [
  { id: 'raid0', name: 'RAID 0', minDrives: 2 },
  { id: 'raid1', name: 'RAID 1 / mirror', minDrives: 2 },
  { id: 'raid5', name: 'RAID 5', minDrives: 3 },
  { id: 'raid6', name: 'RAID 6', minDrives: 4 },
  { id: 'raid10', name: 'RAID 10', minDrives: 4, evenOnly: true },
  { id: 'raidz1', name: 'RAIDZ1', minDrives: 2, zfs: true },
  { id: 'raidz2', name: 'RAIDZ2', minDrives: 3, zfs: true },
  { id: 'raidz3', name: 'RAIDZ3', minDrives: 4, zfs: true },
];

export interface RaidResult {
  ok: boolean;
  /** Why the layout is not possible, when ok is false. */
  error?: string;
  usableTB: number;
  rawTB: number;
  /** Capacity lost to parity or mirroring, TB. */
  redundancyTB: number;
  /** Capacity on larger drives that the array cannot use, TB. */
  unusedTB: number;
  efficiencyPct: number;
  /** Drives that can fail with no data loss, worst case. */
  survives: number;
  /** Plain-English fault tolerance. */
  tolerance: string;
}

const TB_TO_TIB = 1e12 / 2 ** 40;
export const toTiB = (tb: number) => tb * TB_TO_TIB;

/** Parse "4, 4, 8" or "4 4 8" into drive sizes in TB. Returns null if any value is not a positive number. */
export function parseSizes(text: string): number[] | null {
  const parts = text.split(/[\s,;]+/).filter(Boolean);
  if (!parts.length) return null;
  const nums = parts.map((p) => Number(p));
  return nums.every((n) => Number.isFinite(n) && n > 0) ? nums : null;
}

export function calcRaid(level: Level, drives: number[]): RaidResult {
  const info = LEVELS.find((l) => l.id === level)!;
  const n = drives.length;
  const rawTB = drives.reduce((a, b) => a + b, 0);
  const empty = { usableTB: 0, rawTB, redundancyTB: 0, unusedTB: 0, efficiencyPct: 0, survives: 0, tolerance: '' };
  if (n < info.minDrives) return { ok: false, error: `${info.name} needs at least ${info.minDrives} drives.`, ...empty };
  if (info.evenOnly && n % 2 !== 0) return { ok: false, error: `${info.name} needs an even number of drives.`, ...empty };

  const s = Math.min(...drives);
  const usedPerArray = s * n;
  let usableTB: number, survives: number, tolerance: string;
  switch (level) {
    case 'raid0': usableTB = n * s; survives = 0; tolerance = 'None. If any drive fails, all data is lost.'; break;
    case 'raid1': usableTB = s; survives = n - 1; tolerance = `${n - 1} drive${n - 1 === 1 ? '' : 's'}: every drive holds a full copy.`; break;
    case 'raid5': case 'raidz1': usableTB = (n - 1) * s; survives = 1; tolerance = '1 drive.'; break;
    case 'raid6': case 'raidz2': usableTB = (n - 2) * s; survives = 2; tolerance = 'Any 2 drives.'; break;
    case 'raidz3': usableTB = (n - 3) * s; survives = 3; tolerance = 'Any 3 drives.'; break;
    case 'raid10': usableTB = (n * s) / 2; survives = 1; tolerance = `1 drive for certain, up to ${n / 2} if each failed drive is in a different mirror pair.`; break;
  }
  return {
    ok: true,
    usableTB,
    rawTB,
    redundancyTB: usedPerArray - usableTB,
    unusedTB: rawTB - usedPerArray,
    efficiencyPct: rawTB > 0 ? (usableTB / rawTB) * 100 : 0,
    survives,
    tolerance,
  };
}

/** Format TB with up to 2 decimals, trimming trailing zeros. */
export const fmtTB = (n: number) => `${Number(n.toFixed(2))} TB`;
export const fmtTiB = (n: number) => `${Number(toTiB(n).toFixed(2))} TiB`;
