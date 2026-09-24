<script lang="ts">
	import type { Drawing } from '$lib/drawings.svelte';
	let { data }: { data: { drawings: Drawing[] } } = $props();

	let hideArchived = $state(true);
	let selectedTag = $state('');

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
		return drawings.filter((drawing) => {
			if (drawing.name === 'template') return false;
			if (hideArchived && drawing.archived) return false;

			const drawingTags = new Set(drawing.tags!.map((tag) => tag.toLowerCase()));

			return selectedTag ? drawingTags.has(selectedTag) : true;
		});
	});
</script>

<div>
	<nav>
		<label for="hideArchived">
			Hide Archived
			<input id="hideArchived" type="checkbox" bind:checked={hideArchived} />
		</label>
		<label for="tagSelect">
			Tag
			<select bind:value={selectedTag}>
				<option value=""></option>
				{#each tags as tag}
					<option value={tag}>{tag}</option>
				{/each}
			</select>
		</label>
		{selectedTag}
	</nav>
	<div class="flex flex-wrap gap-2">
		{#each displayedDrawings as drawing}
			<div
				class="flex items-center justify-center rounded-2xl border-2 border-violet-700 bg-violet-950 p-2 drop-shadow-lg drop-shadow-violet-700 hover:drop-shadow-violet-300"
			>
				<a href={`/drawing/${drawing.name}`}>
					<img
						alt={`${drawing.name} ${drawing.createdAt.toString().split(' ')[0]}`}
						class="rounded-2xl"
						width={256}
						height={256}
						src={`/drawings/webp/${drawing.name}.webp`}
					/>
					{drawing.name}
					{Intl.DateTimeFormat('en-US', { dateStyle: 'short' }).format(new Date(drawing.createdAt))}
				</a>
			</div>
		{/each}
	</div>
</div>
