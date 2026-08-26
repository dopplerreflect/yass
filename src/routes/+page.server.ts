import { getDrawings, type Drawing } from "$lib/drawings.svelte";
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async (): Promise<{ drawings: Drawing[] }> => {
  const drawings = await getDrawings();
  return { drawings };
}
