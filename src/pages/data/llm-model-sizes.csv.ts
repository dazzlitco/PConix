import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { csvResponse } from '@/lib/csv';

export const GET: APIRoute = async () => {
  const rows = (await getCollection('llmModels', ({ data }) => !data.example)).map((e) => e.data).sort((a, b) => a.paramsB - b.paramsB);
  return csvResponse(rows, ['id', 'name', 'paramsB', 'contextK', 'contextNote', 'license', 'layers', 'kvHeads', 'headDim', 'source', 'configSource', 'checked']);
};
