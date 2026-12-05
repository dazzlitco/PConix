import { describe, expect, it } from 'vitest';
import { isCloudOnly, matches, parsePulls } from '../src/tools/ollama-models/logic';

describe('parsePulls', () => {
  it('reads the library formats', () => {
    expect(parsePulls('121.6M')).toBe(121_600_000);
    expect(parsePulls('999.4K')).toBe(999_400);
    expect(parsePulls('9,058')).toBe(9058);
    expect(parsePulls('2127')).toBe(2127);
    expect(parsePulls('n/a')).toBe(0);
  });
});

describe('matches', () => {
  const gemma = { name: 'gemma4', capabilities: ['vision', 'tools', 'thinking', 'cloud'], sizes: ['e2b', '31b'] };
  const cloudOnly = { name: 'kimi-k3', capabilities: ['vision', 'tools', 'thinking', 'cloud'], sizes: [] };
  it('searches names case-insensitively', () => {
    expect(matches(gemma, 'GEM', 'all')).toBe(true);
    expect(matches(gemma, 'qwen', 'all')).toBe(false);
  });
  it('filters by capability and by local sizes', () => {
    expect(matches(gemma, '', 'vision')).toBe(true);
    expect(matches(gemma, '', 'embedding')).toBe(false);
    expect(matches(gemma, '', 'local')).toBe(true);
    expect(matches(cloudOnly, '', 'local')).toBe(false);
  });
});

describe('isCloudOnly', () => {
  it('needs the cloud tag and no size', () => {
    expect(isCloudOnly({ name: 'kimi-k3', capabilities: ['cloud'], sizes: [] })).toBe(true);
    expect(isCloudOnly({ name: 'gemma4', capabilities: ['cloud'], sizes: ['e2b'] })).toBe(false);
    expect(isCloudOnly({ name: 'qwen4', capabilities: ['tools'], sizes: [] })).toBe(false);
  });
});
