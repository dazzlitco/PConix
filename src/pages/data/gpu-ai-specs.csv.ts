import type { APIRoute } from 'astro';
import { getGpusForAi } from '@/lib/data';
import { csvResponse } from '@/lib/csv';

export const GET: APIRoute = async () =>
  csvResponse(await getGpusForAi(), ['id', 'name', 'vendor', 'vramGB', 'memoryType', 'busBits', 'memoryBandwidthGBs', 'tdpW', 'msrpUSD', 'largestFit', 'source', 'bandwidthSource', 'checked']);
