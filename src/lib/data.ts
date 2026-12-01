import { getCollection } from 'astro:content';

/** Hostname of a source URL, for short "Source" labels. */
export const sourceLabel = (url: string) => new URL(url).hostname.replace(/^www\./, '');

/** Games with linear sensitivity and real sources (example records excluded). */
export async function getGames() {
  const entries = await getCollection('games', ({ data }) => !data.example && data.sensType === 'linear');
  const order = ['valorant', 'cs2', 'apex', 'ow2', 'fortnite'];
  const rank = (id: string) => (order.indexOf(id) === -1 ? order.length : order.indexOf(id));
  return entries.map((e) => e.data).sort((a, b) => rank(a.id) - rank(b.id) || a.name.localeCompare(b.name));
}
export type Game = Awaited<ReturnType<typeof getGames>>[number];

/** Latest checked date across records, for "last checked" lines. */
export const latestChecked = (rows: { checked: Date }[]) =>
  rows.reduce<Date | undefined>((max, r) => (!max || r.checked > max ? r.checked : max), undefined);

/** PSU records with their derived tier and reasons, sorted by tier (D-019). */
export async function getPsus() {
  const { psuTier, tierReasons, compareByTier } = await import('@/tools/psu-tier-list/logic');
  const entries = await getCollection('psus', ({ data }) => !data.example);
  return entries
    .map((e) => e.data)
    .sort(compareByTier)
    .map((p) => ({ ...p, tier: psuTier(p), reasons: tierReasons(p) }));
}

/** GPUs with the largest model from llm-models.json that fits at Q4_K_M with an 8,192-token context. */
export async function getGpusForAi() {
  const { estimateVram } = await import('@/tools/llm-vram/logic');
  const gpus = (await getCollection('gpus', ({ data }) => !data.example)).map((e) => e.data);
  const models = (await getCollection('llmModels', ({ data }) => !data.example)).map((e) => e.data).sort((a, b) => b.paramsB - a.paramsB);
  return gpus
    .map((g) => {
      const fit = models.find((m) => estimateVram(m, 'Q4_K_M', 8192, 'F16')!.totalGB <= g.vramGB);
      return { ...g, largestFit: fit ? fit.name : null, largestFitGB: fit ? estimateVram(fit, 'Q4_K_M', 8192, 'F16')!.totalGB : null };
    })
    .sort((a, b) => b.vramGB - a.vramGB || (b.memoryBandwidthGBs ?? 0) - (a.memoryBandwidthGBs ?? 0));
}
