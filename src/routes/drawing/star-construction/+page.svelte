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
		// { x: r, y: 0, r },
		// { x: r / 2, y: 0, r: (r * Math.sqrt(5)) / 2 },
		...angles.map((a) => ({ r: r1, ...radialPoint(a, r) })),
		{ x: 0, y: 0, r: r2 },
		{ x: 0, y: 0, r: r3 },
		{ x: 0, y: 0, r: r4 },
	];
	circles.forEach((c) => ot.add(c));
	const lines: Line[] = [
		// [
		// 	{ x: -width / 2, y: 0 },
		// 	{ x: width / 2, y: 0 },
		// ],
		// [
		// 	{ x: r, y: 0 },
		// 	{ x: r / 2, y: -Math.sqrt(r ** 2 - (r / 2) ** 2) },
		// ],
		// [
		// 	{ x: r / 2, y: -Math.sqrt(r ** 2 - (r / 2) ** 2) },
		// 	{ x: r / 2, y: Math.sqrt(r ** 2 - (r / 2) ** 2) },
		// ],
		// [
		// 	{ x: r / 2, y: 0 },
		// 	{ x: 0, y: -r },
		// ],
		...angles.map((a) => [{ x: 0, y: 0 }, radialPoint(a, r2)] as Line),
		...angles.map((a) => [{ x: 0, y: 0 }, radialPoint(a + 36, r3)] as Line),
	];
	lines.forEach((l) => ot.add(l));
	type Path = SVGPathElement | null;
	let _paths: Path[] = [];

	onMount(() => {});

	const a0 = `A${r1} ${r1} 0 0 0`;
	const a1 = `A${r1} ${r1} 0 0 1`;

	type PathSegments = (string | number)[];
	function segmentsToPath(segments: PathSegments) {
		return segments
			.map((s) => (typeof s === 'string' ? s : pointToString(ot.getIntersectionPoint(s) as Point)))
			.join(' ');
	}

	const petalPath = segmentsToPath(['M', 13, a1, 6, a0, 15, 'L', 43, 4, a0, 2, a1, 13, 'Z']);
	const starArmPath = segmentsToPath(['M', 1, 53, 65, 11, 'Z', 'M', 0, 44, 57, 17, 'Z']);
</script>

<DrSvg {...{ width, height }}>
	<defs>
		<style>
			.guide {
				stroke: #400080;
			}
			text {
				display: none;
			}
		</style>
		<linearGradient id="starArmGradient" gradientTransform="rotate(90)">
			<stop offset="0" stop-color="#ff8000" />
			<stop offset="1" stop-color="#ff800000" />
		</linearGradient>
		<linearGradient id="petalGradient">
			<stop offset="0" stop-color="#40808090" />
			<stop offset="0.38" stop-color="#40008090" />
			<stop offset="0.5" stop-color="#6000a090" />
			<stop offset="0.62" stop-color="#40008090" />
			<stop offset="1" stop-color="#40808090" />
		</linearGradient>
		<filter id="glow" x="-250%" y="-250%" width="500%" height="500%">
			<feMorphology operator="dilate" radius="3" />
			<feGaussianBlur stdDeviation="4" />
			<feMerge>
				<feMergeNode />
				<feMergeNode in="SourceGraphic" />
			</feMerge>
		</filter>
		<path id="petalPath" d={petalPath} stroke="none" fill="url(#petalGradient)" />
		<path id="starArmPath" d={starArmPath} stroke="none" fill="url(#starArmGradient)" />
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="#000010" />
	<g display="block" stroke="#400080" fill="none">
		{#each Object.entries(ot.circles) as [_, { x: cx, y: cy, r }], i}
			<circle {...{ cx, cy, r }} class={[1, 2, 3, 4, 5].includes(i) ? 'guide' : ''} />
		{/each}
		{#each Object.entries(ot.lines) as [_, [p1, p2]], i}
			<path bind:this={_paths[i]} d={`M${pointToString(p1)} ${pointToString(p2)}`} class="guide" />
		{/each}
		<g display="block">
			{#each Object.entries(ot.intersections) as [i, { x, y }]}
				<text {...{ x, y }} fill="yellow">{i}</text>
				<circle cx={x} cy={y} r={3} fill="#a060e0" stroke="none" filter="url(#glow)" />
			{/each}
		</g>
	</g>
	{#each angles as a}
		<use href="#petalPath" transform={`rotate(${a + 18})`} />
	{/each}
	{#each angles as a}
		<use href="#starArmPath" transform={`rotate(${a + 18})`} />
	{/each}
</DrSvg>
