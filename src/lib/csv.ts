/** Build a CSV response from rows. Dates become YYYY-MM-DD; cells with commas, quotes or newlines are quoted. */
const cell = (v: unknown) => {
  const s = v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function csvResponse<T extends Record<string, unknown>>(rows: T[], cols: readonly (keyof T & string)[]): Response {
  const lines = [cols.join(','), ...rows.map((r) => cols.map((c) => cell(r[c])).join(','))];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/csv; charset=utf-8' } });
}
