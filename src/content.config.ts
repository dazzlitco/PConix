import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/* ---------- Content pages (docs/BUILD_BRIEF.md section 7) ---------- */

const hubEnum = z.enum(['tools', 'mini-pc', 'local-ai', 'data']);

const pageFields = {
  title: z.string().max(70),
  description: z.string().max(160),
  keyword: z.string().optional(),
  published: z.coerce.date(),
  updated: z.coerce.date(),
  author: z.string().default('anjam-javed'),
  draft: z.boolean().default(false),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
};

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: z.object({
    ...pageFields,
    keyword: z.string(),
    hub: hubEnum,
    type: z.enum(['guide', 'comparison', 'buying-guide', 'review']),
    tested: z.boolean().default(false),
    related: z.array(z.string()).default([]),
    /** Lede under the H1: answers the search in one or two sentences. */
    lede: z.string(),
    h1: z.string(),
    /** Every page cites what it used. */
    sources: z.array(z.object({ title: z.string(), url: z.url() })).min(1),
  }),
});

const hubs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/hubs' }),
  schema: z.object({ ...pageFields, hub: hubEnum }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    ...pageFields,
    /** URL path without slashes, e.g. "about" or "author/anjam-javed". */
    path: z.string().regex(/^[a-z0-9-]+(\/[a-z0-9-]+)*$/),
    h1: z.string(),
    lede: z.string(),
    showUpdated: z.boolean().default(true),
  }),
});

/* ---------- Data files (docs/BUILD_BRIEF.md section 8) ----------
   Every record needs a real source URL and a checked date. Records marked
   example: true are for development only and must never render on the site. */

const sourced = {
  source: z.url(),
  checked: z.coerce.date(),
  example: z.boolean().default(false),
};

const games = defineCollection({
  loader: file('src/data/games.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    yaw: z.number().positive(),
    sensType: z.enum(['linear', 'percentage', 'other']),
    ...sourced,
  }),
});

const psus = defineCollection({
  loader: file('src/data/psus.json'),
  // Tier is not stored: src/tools/psu-tier-list/logic.ts derives it from the measurements (D-019).
  schema: z.object({
    id: z.string(),
    brand: z.string(),
    model: z.string(),
    wattage: z.number().int().positive(),
    formFactor: z.enum(['ATX', 'SFX', 'SFX-L']),
    /** Cybenetics average efficiency at 115V, percent. */
    avgEfficiency115: z.number().min(50).max(100),
    /** Cybenetics hold-up time, ms. */
    holdUpMs: z.number().positive(),
    /** Cybenetics AC loss to PWR_OK hold-up time, ms. */
    pwrOkHoldUpMs: z.number().positive(),
    /** Cybenetics 12V ripple at full load, 115V input, mV. */
    ripple12vMv: z.number().positive(),
    /** Cybenetics report marks "ATX v3.1 PSU Power Excursion" as met. */
    atx31Excursion: z.boolean(),
    reportId: z.string().optional(),
    reportDate: z.coerce.date(),
    ...sourced,
  }),
});

const gpus = defineCollection({
  loader: file('src/data/gpus.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    vendor: z.enum(['NVIDIA', 'AMD', 'Intel', 'Apple']),
    vramGB: z.number().positive(),
    memoryType: z.string(),
    /** Memory bus width in bits, when the maker lists it. */
    busBits: z.number().int().positive().optional(),
    memoryBandwidthGBs: z.number().positive().optional(),
    /** Where the bandwidth figure comes from, when it is not the main source. */
    bandwidthSource: z.url().optional(),
    /** Board power: NVIDIA total graphics power, AMD typical board power, Intel total board power. */
    tdpW: z.number().positive().optional(),
    /** Name of the matching row in benchmarks.json, if any. */
    benchmarkName: z.string().optional(),
    /** Launch price (MSRP) in US dollars, and where it is listed. */
    msrpUSD: z.number().positive().optional(),
    msrpSource: z.url().optional(),
    ...sourced,
  }),
});

const benchmarks = defineCollection({
  loader: file('src/data/benchmarks.json'),
  schema: z.object({
    id: z.string(),
    gpu: z.string(),
    cpu: z.string(),
    game: z.string(),
    resolution: z.enum(['1080p', '1440p', '4k']),
    preset: z.string(),
    avgFps: z.number().positive(),
    ...sourced,
  }),
});

const minipcs = defineCollection({
  loader: file('src/data/minipcs.json'),
  schema: z.object({
    id: z.string(),
    brand: z.string(),
    model: z.string(),
    cpu: z.string(),
    /** Memory as the maker describes it, e.g. "DDR4 SO-DIMM, 1 slot" or "LPDDR5, soldered". */
    ram: z.string(),
    /** Maximum memory the maker lists; omitted when no source confirms one. */
    maxRamGB: z.number().positive().optional(),
    ramNote: z.string().optional(),
    driveSlots: z.number().int().nonnegative(),
    drives: z.string(),
    lan: z.array(z.string()),
    lanNote: z.string().optional(),
    extras: z.string().optional(),
    /** Measured idle power from a cited review, as text (it is often a range). */
    idleNote: z.string().optional(),
    idleWSource: z.url().optional(),
    useCases: z.array(z.enum(['home-server', 'nas', 'media', 'home-assistant', 'emulation', 'virtualization'])),
    ...sourced,
  }),
});

const llmModels = defineCollection({
  loader: file('src/data/llm-models.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    paramsB: z.number().positive(),
    contextK: z.number().positive(),
    /** Extra context note from the model card, e.g. a longer window with YaRN. */
    contextNote: z.string().optional(),
    license: z.string(),
    /** From config.json: num_hidden_layers, num_key_value_heads, head_dim (or hidden_size ÷ num_attention_heads). */
    layers: z.number().int().positive(),
    kvHeads: z.number().int().positive(),
    headDim: z.number().int().positive(),
    configSource: z.url(),
    ...sourced,
  }),
});

const reqTier = z.object({
  cpu: z.string(),
  ramGB: z.number().positive(),
  /** The graphics requirement exactly as the store page words it. */
  gpuText: z.string(),
  /** Listed cards that appear in the legacy benchmark table (exact names); empty when none can be compared. */
  gpus: z.array(z.string()),
  storageGB: z.number().positive(),
});

const gameReqs = defineCollection({
  loader: file('src/data/game-requirements.json'),
  schema: z.object({ id: z.string(), name: z.string(), min: reqTier, rec: reqTier.optional(), ...sourced }),
});

const ollamaModels = defineCollection({
  loader: file('src/data/ollama-models.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    /** Position on ollama.com/library sorted by Popular on the checked date. */
    rank: z.number().int().positive(),
    capabilities: z.array(z.enum(['tools', 'thinking', 'vision', 'embedding', 'audio', 'cloud', 'decision'])),
    /** Parameter sizes listed for download; empty for cloud-only models. */
    sizes: z.array(z.string()),
    /** Pull count as the library shows it, e.g. "121.6M". */
    pulls: z.string(),
    /** "Updated" text as the library showed it on the checked date, e.g. "1 month ago". */
    updated: z.string(),
    ...sourced,
  }),
});

export const collections = { guides, hubs, pages, games, psus, gpus, benchmarks, minipcs, llmModels, gameReqs, ollamaModels };
