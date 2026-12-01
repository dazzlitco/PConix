import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { csvResponse } from '@/lib/csv';

export const GET: APIRoute = async () => {
  const rows = (await getCollection('minipcs', ({ data }) => !data.example)).map((e) => ({ ...e.data, lan: e.data.lan.join(' + '), useCases: e.data.useCases.join(' ') }));
  return csvResponse(rows, ['id', 'brand', 'model', 'cpu', 'ram', 'maxRamGB', 'ramNote', 'driveSlots', 'drives', 'lan', 'lanNote', 'extras', 'idleNote', 'idleWSource', 'useCases', 'source', 'checked']);
};
