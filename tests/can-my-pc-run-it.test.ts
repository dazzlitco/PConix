import { describe, expect, it } from 'vitest';
import { gpuBar, gpuMeets, ramMeets, tierVerdict, gameResult, type GameReq } from '../src/tools/can-my-pc-run-it/logic';
import benchmarks from '../src/data/benchmarks.json';
import games from '../src/data/game-requirements.json';

const scores = Object.fromEntries(benchmarks.filter((b) => b.game.includes('legacy')).map((b) => [b.gpu, b.avgFps]));
const all = games as GameReq[];
const wukong = all.find((g) => g.id === 'black-myth-wukong')!;
const apex = all.find((g) => g.id === 'apex-legends')!;

describe('legacy benchmark data', () => {
  it('matches spot-checked rows from the cited Tom\'s Hardware table', () => {
    expect(scores['GeForce RTX 2080 Ti']).toBe(151.0);
    expect(scores['Radeon RX 5700 XT']).toBe(124.9);
    expect(scores['GeForce GTX 1660 Ti']).toBe(84.8);
    expect(scores['Radeon RX 580 8GB']).toBe(61.7);
  });
  it('contains every card named in game-requirements.json', () => {
    for (const g of all) for (const t of [g.min, g.rec]) if (t) for (const c of t.gpus) expect(scores[c], c).toBeTypeOf('number');
  });
});

describe('comparison rules', () => {
  it('uses the weakest listed card as the bar', () => {
    expect(gpuBar(wukong.min, scores)).toBe(57.7); // GTX 1060 6GB (57.7) vs RX 580 8GB (61.7)
    expect(gpuMeets('GeForce GTX 1060 6GB', wukong.min, scores)).toBe('yes');
    expect(gpuMeets('GeForce GTX 1650', wukong.min, scores)).toBe('no');
  });
  it('returns unknown when no listed card is in the data', () => {
    expect(gpuMeets('GeForce RTX 4090', apex.min, scores)).toBe('unknown');
    expect(gpuMeets('Not a card', wukong.min, scores)).toBe('unknown');
  });
  it('checks RAM', () => {
    expect(ramMeets(16, wukong.min)).toBe('yes');
    expect(ramMeets(8, wukong.min)).toBe('no');
  });
  it('combines GPU and RAM', () => {
    expect(tierVerdict('GeForce RTX 3060', 16, wukong.rec!, scores)).toBe('yes');
    expect(tierVerdict('GeForce RTX 3060', 8, wukong.rec!, scores)).toBe('no');
    expect(gameResult('GeForce RTX 3060', 16, wukong, scores)).toBe('recommended');
    expect(gameResult('GeForce GTX 1660', 16, wukong, scores)).toBe('minimum');
    expect(gameResult('GeForce GTX 1050 Ti', 16, wukong, scores)).toBe('below');
  });
});
