<script lang="ts">
	import type { Drawing } from '$lib/drawings.svelte';
	let { data }: { data: { drawings: Drawing[] } } = $props();

	let hideArchived = $state(true);

	const tags = $derived.by(() => {
		const _set = new Set();
		data.drawings.forEach((d) => {
			if (d.tags) {
				d.tags.forEach((t) => _set.add(t));
			}
		});
		return _set;
	});

	const displayedDrawings = $derived.by(() => {
		const drawings = data.drawings.toSorted(
			(a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
		);
		if (hideArchived) return drawings.filter((d) => !d.archived);
		return drawings;
	});
</script>

<div>
	<nav>
		<label for="hideArchived"
			>Hide Archived
			<input id="hideArchived" type="checkbox" bind:checked={hideArchived} />
		</label>
	</nav>
	<div class="flex flex-wrap gap-2">
		{#each displayedDrawings as drawing}
			<div
				class="flex items-center justify-center rounded-2xl border-2 border-violet-700 bg-violet-950 p-2 drop-shadow-lg drop-shadow-violet-700 hover:drop-shadow-violet-300"
			>
				<a href={`/drawing/${drawing.name}`}>
					<img class="rounded-2xl" width={256} height={256} src={`/drawings/webp/${drawing.name}.webp`} alt="drawing" />
					{drawing.name}
					{drawing.createdAt.toString().split(' ')[0]}
				</a>
			</div>
		{/each}
	</div>
</div>
