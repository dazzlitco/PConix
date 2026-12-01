/**
 * LLM VRAM estimate (BUILD_BRIEF §9): weights + KV cache. Results are estimates.
 * - Weights: paramsB × bitsPerWeight ÷ 8 GB. Bits per weight per GGUF type are llama.cpp's measured
 *   values for Llama-3.1-8B (tools/quantize/README.md); other models differ slightly.
 * - KV cache: 2 (keys and values) × layers × kvHeads × headDim × bytesPerElement × context tokens
 *   (Sebastian Raschka, "KV cache calculations", LLM Architecture Gallery).
 * - Runtime buffers and the operating system's own use of VRAM are NOT included; the page says so.
 */

export const QUANTS = [
  { id: 'Q3_K_M', bpw: 3.996 },
  { id: 'IQ4_XS', bpw: 4.4597 },
  { id: 'Q4_K_M', bpw: 4.8944 },
  { id: 'Q5_K_M', bpw: 5.7036 },
  { id: 'Q6_K', bpw: 6.5633 },
  { id: 'Q8_0', bpw: 8.5008 },
  { id: 'F16', bpw: 16.0005 },
] as const;
export type QuantId = (typeof QUANTS)[number]['id'];

/** KV cache element types offered by llama.cpp-based apps; Q8_0 uses its measured 8.5008 bits. */
export const KV_TYPES = [
  { id: 'F16', bytes: 2 },
  { id: 'Q8_0', bytes: 8.5008 / 8 },
] as const;
export type KvId = (typeof KV_TYPES)[number]['id'];

export interface ModelArch { paramsB: number; layers: number; kvHeads: number; headDim: number }

export const bpwOf = (q: QuantId) => QUANTS.find((x) => x.id === q)!.bpw;
export const kvBytesOf = (k: KvId) => KV_TYPES.find((x) => x.id === k)!.bytes;

/** Model weights in GB (10⁹ bytes). */
export const weightsGB = (paramsB: number, bpw: number) => (paramsB * bpw) / 8;

/** KV cache bytes per token for the whole model. */
export const kvBytesPerToken = (m: ModelArch, bytesPerElement: number) => 2 * m.layers * m.kvHeads * m.headDim * bytesPerElement;

/** KV cache in GB for a context length in tokens. */
export const kvCacheGB = (m: ModelArch, contextTokens: number, bytesPerElement: number) => (kvBytesPerToken(m, bytesPerElement) * contextTokens) / 1e9;

export interface VramEstimate { weightsGB: number; kvGB: number; totalGB: number }

export function estimateVram(m: ModelArch, quant: QuantId, contextTokens: number, kv: KvId): VramEstimate | null {
  if (!(contextTokens > 0)) return null;
  const w = weightsGB(m.paramsB, bpwOf(quant));
  const k = kvCacheGB(m, contextTokens, kvBytesOf(kv));
  return { weightsGB: w, kvGB: k, totalGB: w + k };
}

/** GB left after the estimate (negative = does not fit). */
export const headroomGB = (e: VramEstimate, vramGB: number) => vramGB - e.totalGB;

export const VRAM_PRESETS = [8, 12, 16, 24, 32, 48] as const;
