import type { APIRoute } from 'astro';
import { getGames } from '@/lib/data';
import { csvResponse } from '@/lib/csv';

export const GET: APIRoute = async () => csvResponse(await getGames(), ['id', 'name', 'yaw', 'sensType', 'source', 'checked']);
