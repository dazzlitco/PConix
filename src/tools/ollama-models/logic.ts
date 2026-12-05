/** Logic for the Ollama model list. Pure functions only. */

/** Capability tags the Ollama library shows on each model. */
export const CAPABILITIES = ['tools', 'thinking', 'vision', 'embedding', 'audio', 'cloud', 'decision'] as const;
export type Capability = (typeof CAPABILITIES)[number];

/** Turn the library's pull count text ("121.6M", "999.4K", "9,058") into a number. */
export function parsePulls(text: string): number {
  const m = /^([\d.,]+)\s*([KMB])?$/i.exec(text.trim());
  if (!m) return 0;
  const n = Number(m[1].replace(/,/g, ''));
  if (!Number.isFinite(n)) return 0;
  const mult = { K: 1e3, M: 1e6, B: 1e9 }[(m[2] ?? '').toUpperCase() as 'K' | 'M' | 'B'] ?? 1;
  return Math.round(n * mult);
}

export interface ModelRow {
  name: string;
  capabilities: string[];
  sizes: string[];
}

/**
 * A model is cloud-only when it is tagged "cloud" and lists no downloadable size.
 * Everything else can be pulled and run on your own computer.
 */
export function isCloudOnly(row: ModelRow): boolean {
  return row.capabilities.includes('cloud') && row.sizes.length === 0;
}

/** "local" keeps models you can run on your own computer. */
export type Filter = 'all' | 'local' | Capability;

/** Whether a model matches the search text and the chosen filter. */
export function matches(row: ModelRow, query: string, filter: Filter): boolean {
  const q = query.trim().toLowerCase();
  if (q && !row.name.toLowerCase().includes(q)) return false;
  if (filter === 'all') return true;
  if (filter === 'local') return !isCloudOnly(row);
  return row.capabilities.includes(filter);
}
