<svelte:options namespace="svg" />

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { anglesArray, goldenCircles, radialPoint } from '@dopplerreflect/geometry';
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

	const pathPentagon = segmentsToPolygon([46, 17, 113], ot);
	const pathDodecaFace = segmentsToPolygon([56, 46, 76, 61, 46, 17, 62, 82, 17], ot);
	const frontStellationFace1 = segmentsToPolygon([8, 17, 56, 8, 76, 61], ot);
	const frontStellationFace2 = segmentsToPolygon([8, 62, 82, 8, 56, 46], ot);
	const rearStellationFace0 = segmentsToPolygon([54, 55, 121, 54, 181, 45], ot);
	const rearStellationFace1 = segmentsToPolygon([54, 121, 61], ot);
	const rearStellationFace2 = segmentsToPolygon([54, 61, 181], ot);
	const frontStar0 = segmentsToPolygon([46, 113, 4], ot);
	const frontStar1 = segmentsToPolygon([46, 4, 114], ot);
	const paths = [
		frontStar0,
		frontStar1,
		pathPentagon,
		pathDodecaFace,
		frontStellationFace1,
		frontStellationFace2,
		rearStellationFace0,
		rearStellationFace1,
		rearStellationFace2,
	];
	const colorCount = 5;
	const cssVars = `
		<style>
			:root {
				${[...Array(colorCount).keys()].map((k) => `--c${k}: ${oklch(0.4 - (0.2 / colorCount) * k, 0.37, 300).hex()};`).join('\n')}
			}
		</style>
	`;
</script>

<DrSvg {...{ width, height }}>
	<defs>
		{@html cssVars}
		<style>
			image {
				display: none;
			}
			circle {
				display: none;
				stroke: white;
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
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill={oklch(0, 0.37, 300).hex()} />
	<g id="dodecaFaces">
		{#each anglesArray(5, 0) as a, i}
			{#each paths as points, j}
				<polygon {points} class={`a${i} p${j}`} transform={`rotate(${a})`} />
			{/each}
		{/each}
	</g>
	{#each Object.entries(ot.circles) as [_, { x: cx, y: cy, r }]}
		<circle {...{ cx, cy, r }} />
	{/each}
	{#each Object.entries(ot.lines) as [_, [{ x: x1, y: y1 }, { x: x2, y: y2 }]]}
		<line {...{ x1, y1, x2, y2 }} />
	{/each}
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<text {...{ x, y }}>{i}</text>
	{/each}
</DrSvg>
