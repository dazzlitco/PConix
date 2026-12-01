/**
 * Published sensitivity pair pages (/tools/sens-converter/<from>-to-<to>/).
 * Only pairs with search demand in docs/DEVELOPMENT_PLAN.md, and only games in games.json.
 * Each pair has its own intro so no two pages share copy.
 */
export interface SensPair {
  from: string;
  to: string;
  keyword: string;
  title: string;
  description: string;
  intro: string;
  /** Common starting values to convert in the table. */
  commonValues: number[];
  note: string;
}

export const SENS_PAIRS: SensPair[] = [
  {
    from: 'valorant',
    to: 'cs2',
    keyword: 'valorant to cs2 sens',
    title: 'Valorant to CS2 Sensitivity Converter',
    description: 'Convert your Valorant sensitivity to Counter-Strike 2 so your aim feels the same. Includes a table of common values and the formula.',
    intro: 'Moving from Valorant to Counter-Strike 2? Multiply your Valorant sensitivity by about 3.18 to get the CS2 value that turns your view the same distance for the same hand movement.',
    commonValues: [0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.6, 0.7, 0.8],
    note: 'Valorant and CS2 both use a linear sensitivity scale, so one multiplier works at every value.',
  },
  {
    from: 'cs2',
    to: 'valorant',
    keyword: 'cs2 to valorant sens',
    title: 'CS2 to Valorant Sensitivity Converter',
    description: 'Convert your Counter-Strike 2 sensitivity to Valorant and keep the same aim. Includes a table of common values and the formula.',
    intro: 'Coming to Valorant from Counter-Strike 2? Divide your CS2 sensitivity by about 3.18 (or multiply it by 0.314) to get the Valorant value with the same turn speed.',
    commonValues: [0.8, 1.0, 1.2, 1.4, 1.5, 1.6, 1.8, 2.0, 2.2, 2.5],
    note: 'Both games use a linear sensitivity scale, so one multiplier works at every value. Round the result to as many decimal places as the settings box accepts.',
  },
];

export const pairSlug = (p: SensPair) => `${p.from}-to-${p.to}`;
