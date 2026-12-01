import type { APIRoute } from 'astro';
import { getPsus } from '@/lib/data';
import { csvResponse } from '@/lib/csv';

export const GET: APIRoute = async () =>
  csvResponse(await getPsus(), ['tier', 'brand', 'model', 'wattage', 'formFactor', 'holdUpMs', 'pwrOkHoldUpMs', 'ripple12vMv', 'avgEfficiency115', 'atx31Excursion', 'reportId', 'reportDate', 'source', 'checked']);
