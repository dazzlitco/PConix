/**
 * Can my PC run it. Compares the user's graphics card and RAM with a game's published requirements.
 *
 * GPU: both the user's card and the game's listed cards are looked up in ONE benchmark table
 * (Tom's Hardware 2022–2024 hierarchy, 1080p Medium, same 8 games and test PC). The user's card meets
 * a tier if it scores at least as high as the LOWEST-scoring listed card we have data for: makers list
 * roughly equivalent cards from each vendor, so the weakest of them is the bar. If none of the listed
 * cards are in the table, the GPU result is "unknown" and the page shows the requirement text instead.
 * CPU is never auto-judged (no comparable CPU dataset); the page shows the requirement for the user to check.
 */

export type Verdict = 'yes' | 'no' | 'unknown';

export interface ReqTier { cpu: string; ramGB: number; gpuText: string; gpus: string[]; storageGB: number }
export interface GameReq { id: string; name: string; min: ReqTier; rec?: ReqTier }

export type Scores = Record<string, number>;

/** The bar a card must reach for a tier: the lowest score among listed cards we have, or null. */
export function gpuBar(tier: ReqTier, scores: Scores): number | null {
  const known = tier.gpus.map((g) => scores[g]).filter((v): v is number => typeof v === 'number');
  return known.length ? Math.min(...known) : null;
}

export function gpuMeets(userGpu: string, tier: ReqTier, scores: Scores): Verdict {
  const bar = gpuBar(tier, scores);
  const mine = scores[userGpu];
  if (bar === null || mine === undefined) return 'unknown';
  return mine >= bar ? 'yes' : 'no';
}

export const ramMeets = (userRamGB: number, tier: ReqTier): Verdict => (userRamGB > 0 ? (userRamGB >= tier.ramGB ? 'yes' : 'no') : 'unknown');

/** Overall result for a tier: "no" if anything checked fails, "yes" only if both GPU and RAM pass. */
export function tierVerdict(userGpu: string, userRamGB: number, tier: ReqTier, scores: Scores): Verdict {
  const g = gpuMeets(userGpu, tier, scores), r = ramMeets(userRamGB, tier);
  if (g === 'no' || r === 'no') return 'no';
  if (g === 'yes' && r === 'yes') return 'yes';
  return 'unknown';
}

/** One line per game: best tier met. */
export function gameResult(userGpu: string, userRamGB: number, game: GameReq, scores: Scores): 'recommended' | 'minimum' | 'below' | 'unknown' {
  const min = tierVerdict(userGpu, userRamGB, game.min, scores);
  const rec = game.rec ? tierVerdict(userGpu, userRamGB, game.rec, scores) : 'unknown';
  if (rec === 'yes') return 'recommended';
  if (min === 'yes') return 'minimum';
  if (min === 'no') return 'below';
  return 'unknown';
}
