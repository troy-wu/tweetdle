import { CACHE, guard, json } from "@/lib/server/http";
import { getStore } from "@/lib/server/store";

/**
 * GET /api/practice -> { puzzles: { number, difficulty? }[] }: everything
 * unlimited mode can draw from. Numbers and difficulty only, never answers.
 */
export function GET() {
  return guard(async () => json({ puzzles: await getStore().getPuzzleIndex() }, { cache: CACHE.authors }));
}
