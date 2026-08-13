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
				display: block;
				fill: red;
				font-size: 0.5em;
				font-weight: bold;
				stroke: black;
				stroke-width: 0.25;
				dominant-baseline: middle;
				text-anchor: middle;
			}
			polygon.p0 {
				fill: #ffffff;
			}
			polygon.p1 {
				fill: #dddddd;
			}
			polygon.p2 {
				fill: #bbbbbb;
			}
			polygon.p3 {
				fill: #999999;
			}
			polygon.p4 {
				fill: #777777;
			}
			polygon.p5 {
				fill: #555555;
			}
			polygon.p6 {
				fill: #333333;
			}
			polygon.p7 {
				fill: #111111;
			}
			polygon.p8 {
				fill: #000000;
			}
			polygon {
				stroke: #9999ff;
			}
		</style>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<g id="dodecaFaces" filter="url(#grey)">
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
