import type { Drawing } from '$lib/types.d';
import archived from '../archived.json';

const modules = import.meta.glob('../routes/drawing/**/+page.svelte');

// export const drawings: Drawing[] = $state(
// 	Object.entries(modules).map(([path, loader]: any) => {
// 		const name = path.replace(/.*drawing\//, '').replace(/\/\+page\.svelte/, '');
// 		return {
// 			name,
// 			path,
// 			module: loader,
// 			archived: archived.includes(name),
// 		};
// 	}),
// );

export const drawings: Drawing[] = Object.entries(modules).map(([path, module]: any) => {
	const name = path.replace(/.*drawing\//, '').replace(/\/\+page\.svelte/, '');
	return { name, archived: archived.includes(name) }
})

const drawingByName = new Map(drawings.map((d) => [d.name, d]))

export function getDrawing(name: string) {
	return drawingByName.get(name);
}
