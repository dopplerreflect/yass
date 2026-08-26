export type Drawing = {
	createdAt: Date;
	name: string;
	description?: string;
	tags?: string[];
	archived?: boolean;
}


const modules = import.meta.glob('../routes/drawing/**/+page.svelte');

export const getDrawings = async (): Promise<Drawing[]> => {
	return Promise.all(
		Object.entries(modules).map(async ([path, resolver]: any) => {
			const name = path.replace(/.*drawing\//, '').replace(/\/\+page\.svelte/, '');

			// Await the compiler resolving the svelte component
			const componentModule = await resolver();

			// Named exports inside <script context="module"> are bound directly to the module
			const meta = componentModule.metadata || { description: '', tags: [], archive: false };

			return {
				name,
				path,
				...meta
			};
		})
	);
};
export const drawings: Drawing[] = Object.entries(modules).map(([path]: any) => {
	const name = path.replace(/.*drawing\//, '').replace(/\/\+page\.svelte/, '');
	return { name }
})

// const drawingByName = new Map(drawings.map((d) => [d.name, d]))

// export function getDrawing(name: string) {
// 	return drawingByName.get(name);
// }
