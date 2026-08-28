<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-08-27 15:11:33.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import chroma from 'chroma-js';
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	import { ObjectTracker } from '$lib/object-tracker';
	import { anglesArray, goldenCircles, goldenRadii } from '@dopplerreflect/geometry';
	import { rotateAndAddLines, segmentsToPath } from '$lib/geometry';
	const ot = new ObjectTracker();
	const width = 1080;
	const height = 1080;
	const or = height * 0.24;
	const radii = goldenRadii(or, 3);
	const angles = anglesArray(10, 0);
	goldenCircles(radii, angles).forEach((c) => ot.add(c));
	rotateAndAddLines(
		[
			[169, 187],
			[169, 42],
			[151, 21],
			[157, 43],
			[182, 55],
		],
		angles,
		ot,
	);
	ot.filter = ['line', 'line'];
	const starpaths: string[] = [
		['M', 169, 229, 175, 181, 147, 157, 126, 178, 151, 228, 'Z'],
		['M', 157, 307, 147, 311, 3, 182, 99, 376, 126, 308, 'Z'],
		['M', 182, 422, 3, 424, 170, 412, 148, 529, 99, 527, 'Z'],
	].map((a) => segmentsToPath(a, ot));
	const foopaths: string[] = [
		['M', 169, 84, 42, 'Z'],
		['M', 157, 85, 43, 'Z'],
		['M', 182, 96, 55, 'Z'],
		['M', 151, 89, 26, 175, 'Z'],
		['M', 145, 104, 20, 192, 'Z'],
	].map((a) => segmentsToPath(a, ot));
	const colorVars = `
		<style>
			:root {
				--color1: ${chroma.oklch(0.5, 0.37, 300, 0.03).hex()};
				--color2: ${chroma.oklch(0.5, 0.37, 180, 0.03).hex()};
			}
		</style>
	`;
</script>

<DrSvg {...{ width, height, zoomState }}>
	<defs>
		{@html colorVars}
		<style>
			circle,
			line {
				display: none;
				stroke: #ffffff;
			}
			circle {
				display: none;
				stroke: blue;
				fill: none;
			}
			circle.intersection {
				display: none;
				fill: white;
				stroke: gold;
				stroke-width: 0.75;
			}
			text {
				display: none;
				font-size: 1em;
				fill: yellow;
				font-weight: bold;
				text-anchor: middle;
				dominant-baseline: middle;
			}
			#threestars {
				display: block;
				fill: var(--color2);
			}
			.foopath {
				fill: var(--color1);
			}
		</style>
		<g id="threestars">
			{#each starpaths as d}
				<path {d} />
			{/each}
		</g>
		<g id="foopaths">
			{#each foopaths as d}
				<path class="foopath" {d} />
			{/each}
		</g>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	{#each Object.entries(ot.circles) as [_, { x: cx, y: cy, r }]}
		<circle {...{ cx, cy, r }} />
	{/each}
	{#each Object.entries(ot.lines) as [_, [{ x: x1, y: y1 }, { x: x2, y: y2 }]]}
		<line {...{ x1, y1, x2, y2 }} />
	{/each}
	{#each anglesArray(10, 0) as a}
		<use href="#foopaths" transform={`rotate(${a})`} />
	{/each}
	{#each angles as a}
		<use href="#threestars" transform={`rotate(${a})`} />
	{/each}
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<circle class="intersection" cx={x} cy={y} r={2} />
		<text {...{ x, y }}>{i}</text>
	{/each}
</DrSvg>
