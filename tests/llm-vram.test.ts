import { describe, expect, it } from 'vitest';
import { kvBytesPerToken, kvCacheGB, weightsGB, estimateVram, headroomGB, bpwOf } from '../src/tools/llm-vram/logic';
import models from '../src/data/llm-models.json';

const qwen3_8b = models.find((m) => m.id === 'qwen3-8b')!;

describe('KV cache', () => {
  it('matches the cited Qwen3 8B example: 147,456 bytes per token in 16-bit', () => {
    expect(kvBytesPerToken(qwen3_8b, 2)).toBe(147456);
  });
  it('matches the cited ~4.5 GiB at 32,768 tokens', () => {
    const gib = (kvCacheGB(qwen3_8b, 32768, 2) * 1e9) / 2 ** 30;
    expect(gib).toBeCloseTo(4.5, 2);
  });
});

describe('weights and totals', () => {
  it('uses params × bits ÷ 8', () => {
    expect(weightsGB(8, 16)).toBe(16);
    expect(weightsGB(8, bpwOf('Q4_K_M'))).toBeCloseTo(4.894, 3);
  });
  it('adds weights and KV cache', () => {
    const e = estimateVram(qwen3_8b, 'Q4_K_M', 8192, 'F16')!;
    expect(e.totalGB).toBeCloseTo(e.weightsGB + e.kvGB, 10);
    expect(e.kvGB).toBeCloseTo((147456 * 8192) / 1e9, 10);
    expect(headroomGB(e, 8)).toBeCloseTo(8 - e.totalGB, 10);
    expect(estimateVram(qwen3_8b, 'Q4_K_M', 0, 'F16')).toBeNull();
  });
  it('Q8_0 KV cache is smaller than F16', () => {
    expect(kvCacheGB(qwen3_8b, 8192, 8.5008 / 8)).toBeLessThan(kvCacheGB(qwen3_8b, 8192, 2));
  });
});

describe('llm-models.json', () => {
  it('cites Hugging Face for the card and the config, with sane values', () => {
    for (const m of models) {
      expect(m.source).toMatch(/^https:\/\/huggingface\.co\//);
      expect(m.configSource).toMatch(/config\.json$/);
      expect(m.headDim * m.kvHeads).toBeLessThanOrEqual(8192);
      expect(m.paramsB).toBeGreaterThan(0);
    }
    expect(new Set(models.map((m) => m.id)).size).toBe(models.length);
  });
});

import gpus from '../src/data/gpus.json';
import benchmarks from '../src/data/benchmarks.json';
describe('gpus.json', () => {
  it('has unique ids, sources, and names that match the benchmark data', () => {
    expect(new Set(gpus.map((g) => g.id)).size).toBe(gpus.length);
    const benchNames = new Set(benchmarks.map((b) => b.gpu));
    for (const g of gpus) {
      expect(g.source).toMatch(/^https:\/\/(www\.nvidia|www\.amd|www\.intel)\.com\//);
      expect(g.vramGB).toBeGreaterThan(0);
      if (g.benchmarkName) expect(benchNames.has(g.benchmarkName)).toBe(true);
      if ('bandwidthSource' in g) expect(g.bandwidthSource).toMatch(/^https:\/\/en\.wikipedia\.org\//);
    }
  });
});

import minipcs from '../src/data/minipcs.json';
describe('minipcs.json', () => {
  it('has unique ids, a source, drive and network details, and an idle-power source whenever idle power is given', () => {
    expect(new Set(minipcs.map((p) => p.id)).size).toBe(minipcs.length);
    for (const p of minipcs) {
      expect(p.source).toMatch(/^https:\/\//);
      expect(p.lan.length).toBeGreaterThan(0);
      expect(p.useCases.length).toBeGreaterThan(0);
      if ('idleNote' in p) expect((p as { idleWSource?: string }).idleWSource).toMatch(/^https:\/\//);
    }
  });
});
