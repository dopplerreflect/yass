import { getDrawings } from "$lib/drawings.svelte";
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async (): Promise<unknown> => {
  const drawings = await getDrawings();
  return { drawings };
}
