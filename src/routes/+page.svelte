<script lang="ts">
	import type { Drawing } from '$lib/types';

	let { data }: { drawings: Drawing[] } = $props();
	const { drawings } = $derived(data);

	const visibleDrawings = $derived(drawings.filter((d) => !d.archived));
</script>

<div class="flex flex-wrap gap-2">
	{#each visibleDrawings as drawing}
		<div
			class="flex items-center justify-center rounded-2xl border-2 border-violet-700 bg-violet-950 p-2 drop-shadow-lg drop-shadow-violet-700 hover:drop-shadow-violet-300"
		>
			<a href={`/drawing/${drawing.name}`}>
				<img class="rounded-2xl" width={256} height={256} src={`/drawings/webp/${drawing.name}.webp`} alt="drawing" />
				{drawing.name}
			</a>
		</div>
	{/each}
</div>
