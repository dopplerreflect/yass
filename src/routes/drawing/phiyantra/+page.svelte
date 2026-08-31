<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-08-30 10:29:41.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { rotateAndAddLines, segmentsToPath } from '$lib/geometry';
	import { ObjectTracker } from '$lib/object-tracker';
	const ot = new ObjectTracker();
	import { createZoomState } from '$lib/zoom.svelte';
	import { anglesArray, phi, PHI, SQRT3, type Line } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const width = 1920;
	const height = 1080;
	const angles = anglesArray(4, 0);
	const r = height * 0.25;
	[
		{ r, x: 0, y: 0 },
		{ r, x: -r, y: 0 },
		{ r, x: r, y: 0 },
		{ r: r * SQRT3, x: -r, y: 0 },
		{ r: r * SQRT3, x: r, y: 0 },
		{ r: r * Math.SQRT2, x: 0, y: 0 },
	].forEach((c) => ot.add(c));
	const squareSideLengths = [r * PHI, r, r * phi, r * phi ** 2];
	const [s0, , , s3] = squareSideLengths;
	squareSideLengths
		.map((l) => [
			{ x: -l, y: -l },
			{ x: l, y: -l },
			{ x: l, y: l },
			{ x: -l, y: l },
		])
		.forEach((square) => square.forEach((point, i) => ot.add([point, square[(i + 1) % 4]])));
	[
		[12, 17],
		[13, 18],
		[11, 19],
		[14, 20],
	].forEach((pseudoLine) => ot.add(pseudoLine.map((i) => ot.getIntersectionPoint(i)) as Line));
	[
		[
			{ x: -s0, y: -s3 },
			{ x: s0, y: -s3 },
		],
		[
			{ x: -s0, y: s3 },
			{ x: s0, y: s3 },
		],
	].forEach((l) => ot.add(l as Line));
	ot.filter = ['line', 'line'];
	rotateAndAddLines(
		[
			[12, 75],
			[12, 19],
			[12, 87],
			[12, 20],
			[11, 76],
			[11, 87],
		],
		angles,
		ot,
	);
	const paths = [['M', 12, 87, 42, 20, 'Z']].map((a) => segmentsToPath(a, ot));
</script>

<DrSvg {...{ width, height, zoomState }}>
	<defs>
		<g id="paths">
			{#each paths as d, i}
				<path class="lg" {d} />
			{/each}
		</g>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	{#each Object.entries(ot.circles) as [_, { x: cx, y: cy, r }]}
		<circle {...{ cx, cy, r }} />
	{/each}
	<g id="yantra" transform="rotate(0)">
		{#each Object.entries(ot.lines) as [_, [{ x: x1, y: y1 }, { x: x2, y: y2 }]]}
			<line {...{ x1, y1, x2, y2 }} />
		{/each}
		{#each anglesArray(4, 0) as a}
			<use href="#paths" transform={`rotate(${a})`} />
		{/each}
	</g>
	<!--
	<use href="#yantra" transform={`rotate(45) scale(${1 / Math.SQRT2})`} />
	-->
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<text {...{ x, y }}>{i}</text>
	{/each}
	<defs>
		<linearGradient id="lg" x1="0%" y1="0%" x2="75%" y2="75%">
			<stop offset={0} stop-color="oklch(25% 100% 300)" stop-opacity="25%" />
			<stop offset={1} stop-color="oklch(75% 75% 300)" stop-opacity="25%" />
		</linearGradient>
		<style>
			path.lg {
				fill: url(#lg);
			}
			circle {
				display: none;
				fill: none;
			}
			circle,
			line {
				stroke: oklch(50% 50% 300);
			}
			text {
				display: none;
				fill: gold;
				font-weight: bold;
				text-anchor: middle;
				dominant-baseline: middle;
			}
		</style>
	</defs>
</DrSvg>
