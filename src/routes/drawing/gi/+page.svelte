<svelte:options namespace="svg" />

<script module>
	export const metadata = {
  createdAt: "2026-08-12 13:41:27.000 -05:00",
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	import { anglesArray, goldenCircles, PHI, radialPoint } from '@dopplerreflect/geometry';
	import { ObjectTracker } from '$lib/object-tracker';
	import { rotateAndAddLines, segmentsToPolygon } from '$lib/geometry';
	import chroma from 'chroma-js';
	const oklch = chroma.oklch;

	const ot = new ObjectTracker();

	const width = 1080;
	const height = 1080;
	const r = 263.8;
	goldenCircles([r], anglesArray(10)).forEach((c) => ot.add(c));
	anglesArray(5).map((a) => ot.addIntersection(radialPoint(a, r), ['line', 'line']));
	rotateAndAddLines(
		[
			[61, 45],
			[61, 55],
			[61, 56],
			[61, 37],
			[46, 51],
			[46, 3],
			[46, 30],
			[54, 30],
			[54, 47],
		],
		anglesArray(5, 0),
		ot,
	);

	const paths = [
		segmentsToPolygon([46, 113, 4], ot), // front star 0
		segmentsToPolygon([46, 4, 114], ot), // front star 1
		segmentsToPolygon([46, 17, 113], ot), // front pentagon
		segmentsToPolygon([56, 46, 76, 61, 46, 17, 62, 82, 17], ot), // side dodeca
		segmentsToPolygon([8, 17, 56, 8, 76, 61], ot), // front stell 0
		segmentsToPolygon([8, 62, 82, 8, 56, 46], ot), // front stell 1
		segmentsToPolygon([54, 55, 121, 54, 181, 45], ot), //front stell 2
		segmentsToPolygon([54, 121, 61], ot), // rear stell 0
		segmentsToPolygon([54, 61, 181], ot), // rear stell 1
	];
	const hue = 270;
	const colorCount = 5;
	const cssVars = `
		<style>
			:root {
				${[...Array(colorCount).keys()].map((k) => `--c${k}: ${oklch(0.95 - (0.2 / colorCount) * k, (0.37 / 4) * 5, hue - 180).hex()};`).join('\n')}
			}
			circle {
				stroke: ${oklch(0.25, 0.0925, hue).hex()};
			}
		</style>
	`;
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="url(#bgGradient)" />
	{#each Object.entries(ot.circles) as [_, { x: cx, y: cy, r }]}
		<circle {...{ cx, cy, r }} />
	{/each}
	<g id="dodecaFaces">
		{#each anglesArray(5, 0) as a, i}
			{#each paths as points, j}
				<polygon {points} class={`a${i} p${j}`} transform={`rotate(${a})`} />
			{/each}
		{/each}
	</g>
	{#each Object.entries(ot.lines) as [_, [{ x: x1, y: y1 }, { x: x2, y: y2 }]]}
		<line {...{ x1, y1, x2, y2 }} />
	{/each}
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<text {...{ x, y }}>{i}</text>
	{/each}

	<defs>
		<radialGradient id="bgGradient" r={r * 2} gradientUnits="userSpaceOnUse" cx={0} cy={0}>
			<stop offset={0} stop-color={oklch(1, 0.0925, hue).hex()} />
			<stop offset={PHI - 1} stop-color={oklch(0.33, (0.37 / 8) * 3, hue).hex()} />
			<stop offset={1} stop-color={oklch(0, 0.0925, hue).hex()} />
		</radialGradient>
		{@html cssVars}
		<style>
			#dodecaFaces {
				display: block;
				opacity: 0.6;
			}
			circle {
				display: block;
				fill: none;
			}
			line {
				display: none;
				stroke: white;
			}
			circle,
			line {
				opacity: 0.5;
			}
			text {
				display: none;
				fill: red;
				font-size: 0.5em;
				font-weight: bold;
				stroke: black;
				stroke-width: 0.25;
				dominant-baseline: middle;
				text-anchor: middle;
			}
			polygon {
				stroke: black;
			}
			/** front face **/
			.p2 {
				fill: var(--c1);
			}
			/** pentagonal faces **/
			.a0.p3 {
				fill: var(--c0);
			}
			.a1.p3 {
				fill: var(--c2);
			}
			.a2.p3 {
				fill: var(--c3);
			}
			.a3.p3 {
				fill: var(--c4);
			}
			.a4.p3 {
				fill: var(--c2);
			}
			/** ccw-facing stellation faces **/
			.a0.p4,
			.a2.p5,
			.a4.p6 {
				fill: var(--c1);
			}
			.a1.p4,
			.a3.p5,
			.a0.p6 {
				fill: var(--c0);
			}
			.a2.p4,
			.a4.p5,
			.a1.p6 {
				fill: var(--c2);
			}
			/** cw-facing stellation faces **/
			.a0.p5,
			.a2.p6,
			.a3.p4 {
				fill: var(--c2);
			}
			.a1.p5,
			.a3.p6,
			.a4.p4 {
				fill: var(--c3);
			}
			/** front star and rear rays **/
			.a0.p0,
			.a0.p7,
			.a2.p1,
			.a2.p8 {
				fill: var(--c0);
			}
			.a1.p0,
			.a1.p7,
			.a3.p1,
			.a3.p8 {
				fill: var(--c1);
			}
			.a2.p0,
			.a2.p7,
			.a4.p1,
			.a4.p8 {
				fill: var(--c4);
			}
			.a3.p0,
			.a3.p7,
			.a0.p1,
			.a0.p8 {
				fill: var(--c3);
			}
			.a4.p0,
			.a4.p7,
			.a1.p1,
			.a1.p8 {
				fill: var(--c2);
			}
		</style>
		<filter id="hueRotate">
			<feColorMatrix type="hueRotate" values="180" />
		</filter>
	</defs>
</DrSvg>
