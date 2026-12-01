import type { APIRoute } from 'astro';
import { getPsus } from '@/lib/data';

const cell = (v: unknown) => {
  const s = v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export const GET: APIRoute = async () => {
  const psus = await getPsus();
  const cols = ['tier', 'brand', 'model', 'wattage', 'formFactor', 'holdUpMs', 'pwrOkHoldUpMs', 'ripple12vMv', 'avgEfficiency115', 'atx31Excursion', 'reportId', 'reportDate', 'source', 'checked'] as const;
  const lines = [cols.join(','), ...psus.map((p) => cols.map((c) => cell(p[c])).join(','))];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
};
