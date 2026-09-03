<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-09-02 23:07:41.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { segmentsToPath } from '$lib/geometry';
	import { ObjectTracker } from '$lib/object-tracker';
	import { createZoomState } from '$lib/zoom.svelte';
	import { anglesArray, goldenCircles, goldenRadii } from '@dopplerreflect/geometry';
	const ot = new ObjectTracker();
	const zoomState = createZoomState();
	const width = 1920;
	const height = 1080;
	const r = height * 0.24;
	const radii = goldenRadii(r, 4);
	const angles = anglesArray(10, 0);
	goldenCircles(radii, angles).forEach((c) => ot.add(c));
	function A(radiiIndex: number, sweep: 0 | 1 = 0) {
		return `A${radii[radiiIndex]} ${radii[radiiIndex]} 0 0 ${sweep}`;
	}
	const paths = [
		['M', 314, A(0), 239, A(0, 1), 278, A(1, 1), 279, A(0, 1), 314, 'Z'],
		['M', 279, A(1), 281, A(1, 1), 3, A(0, 1), 229, A(0), 279, 'Z'],
		['M', 311, A(0), 156, A(0, 1), 25, A(0), 3, A(0), 3, A(1, 1), 235, A(1), 311, 'Z'],
	].map((a) => segmentsToPath(a, ot));
	const path2 = segmentsToPath([], ot);
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	{#each Object.entries(ot.circles) as [_, { r, x: cx, y: cy }]}
		<circle {...{ r, cx, cy }} />
	{/each}
	{#each angles as a}
		<use href="#paths" transform={`rotate(${a})`} />
	{/each}
	{#each angles as a, i}
		{#if i % 2 === 0}
			<use href="#path2" transform={`rotate(${a})`} />
		{/if}
	{/each}
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<circle class="i" r={1} cx={x} cy={y} />
		<text {...{ x, y }}>{i}</text>
	{/each}
	<defs>
		<style>
			path.p {
				fill: oklch(0% 100% 300 / 0.5);
				stroke: oklch(100% 100% 300);
			}
			circle {
				fill: none;
				stroke: blue;
			}
			text {
				display: none;
				fill: gold;
				font-weight: bold;
				font-size: 0.5em;
				text-anchor: middle;
				dominant-baseline: middle;
			}
			circle.i {
				display: none;
				fill: gold;
				stroke: none;
			}
		</style>
		<g id="paths">
			{#each paths as d}
				<path class="p" {d} />
			{/each}
		</g>
		<path id="path2" class="p" d={path2} />
	</defs>
</DrSvg>
