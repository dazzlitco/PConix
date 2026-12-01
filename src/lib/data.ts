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
