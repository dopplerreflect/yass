<svelte:options namespace="svg" />

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { ObjectTracker } from '$lib/object-tracker';
	import {
		anglesArray,
		PHI,
		phi,
		pointToString,
		radialPoint,
		starPoints,
		type Circle,
		type Line,
	} from '@dopplerreflect/geometry';
	import { onMount } from 'svelte';
	const ot = new ObjectTracker();
	const width = 1080;
	const height = 1080;
	const r = 245;
	const radii = [r, r * 2 * Math.sin(Math.PI / 5), r * PHI, r * phi, r * phi ** 2];
	const [r0, r1, r2, r3, r4] = radii;
	const angles = anglesArray(5);
	const circles: Circle[] = [
		{ x: 0, y: 0, r },
		{ x: r, y: 0, r },
		{ x: r / 2, y: 0, r: (r * Math.sqrt(5)) / 2 },
		...angles.map((a) => ({ r: r1, ...radialPoint(a, r) })),
		{ x: 0, y: 0, r: r2 },
		{ x: 0, y: 0, r: r3 },
		{ x: 0, y: 0, r: r4 },
	];
	circles.forEach((c) => ot.add(c));
	const lines: Line[] = [
		[
			{ x: -width / 2, y: 0 },
			{ x: width / 2, y: 0 },
		],
		[
			{ x: r, y: 0 },
			{ x: r / 2, y: -Math.sqrt(r ** 2 - (r / 2) ** 2) },
		],
		[
			{ x: r / 2, y: -Math.sqrt(r ** 2 - (r / 2) ** 2) },
			{ x: r / 2, y: Math.sqrt(r ** 2 - (r / 2) ** 2) },
		],
		[
			{ x: r / 2, y: 0 },
			{ x: 0, y: -r },
		],
		...angles.map((a) => [{ x: 0, y: 0 }, radialPoint(a, r2)] as Line),
	];
	lines.forEach((l) => ot.add(l));
	type Path = SVGPathElement | null;
	let _paths: Path[] = [];

	onMount(() => {});
</script>

<DrSvg {...{ width, height }}>
	<defs>
		<style>
			.guide {
				stroke: #404080;
			}
		</style>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="#000010" />
	<g stroke="white" fill="none">
		{#each Object.entries(ot.circles) as [_, { x: cx, y: cy, r }], i}
			<circle {...{ cx, cy, r }} class={[1, 2, 3, 4, 5, 6, 7].includes(i) ? 'guide' : ''} />
		{/each}
		{#each Object.entries(ot.lines) as [_, [p1, p2]], i}
			<path bind:this={_paths[i]} d={`M${pointToString(p1)} ${pointToString(p2)}`} class="guide" />
		{/each}
		<g display="none">
			{#each Object.entries(ot.intersections) as [i, { x, y }]}
				<text {...{ x, y }} fill="yellow">{i}</text>
			{/each}
		</g>
		<polygon points={starPoints({ x: 0, y: 0, r: r2 })} transform="rotate(-18)" />
		<polygon points={starPoints({ x: 0, y: 0, r })} transform="rotate(-18)" />
	</g>
</DrSvg>
