<svelte:options namespace="svg" />

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { anglesArray, goldenCircles, radialPoint } from '@dopplerreflect/geometry';
	import { ObjectTracker } from '$lib/object-tracker';
	import { rotateAndAddLines, segmentsToPath } from '$lib/geometry';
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

	const pathPentagon = segmentsToPath(['M', 46, 17, 113, 'Z'], ot);
	const pathDodecaFace = segmentsToPath(['M', 56, 46, 76, 61, 46, 17, 62, 82, 17, 'Z'], ot);
	const frontStellationFace1 = segmentsToPath(['M', 8, 17, 56, 8, 76, 61, 'Z'], ot);
	const frontStellationFace2 = segmentsToPath(['M', 8, 62, 82, 8, 56, 46, 'Z'], ot);
	const rearStellationFace0 = segmentsToPath(['M', 54, 55, 121, 54, 181, 45, 'Z'], ot);
	const rearStellationFace1 = segmentsToPath(['M', 54, 121, 61, 'Z', 'M', 46, 113, 4, 'Z'], ot);
	const rearStellationFace2 = segmentsToPath(['M', 54, 61, 181, 'Z', 'M', 46, 4, 114, 'Z'], ot);
	const paths = [
		pathPentagon,
		pathDodecaFace,
		frontStellationFace1,
		frontStellationFace2,
		rearStellationFace0,
		rearStellationFace1,
		rearStellationFace2,
	];
</script>

<DrSvg {...{ width, height }}>
	<defs>
		<filter id="grey">
			<feColorMatrix type="saturate" values="0" />
		</filter>
		<style>
			image {
				display: none;
			}
			circle {
				display: block;
				stroke: #4444ff;
				fill: none;
			}
			line {
				display: none;
				stroke: #4444ff;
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
			path.p0 {
				fill: #ffffff;
			}
			path.p1 {
				fill: #dddddd;
			}
			path.p2 {
				fill: #bbbbbb;
			}
			path.p3 {
				fill: #999999;
			}
			path.p4 {
				fill: #777777;
			}
			path.p5 {
				fill: #555555;
			}
			path.p6 {
				fill: #333333;
			}
			path {
				stroke: #9999ff;
			}
		</style>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<g id="dodecaFaces" filter="url(#grey)">
		{#each anglesArray(5, 0) as a, i}
			{#each paths as d, j}
				<path {d} class={`a${i} p${j}`} transform={`rotate(${a})`} />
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
