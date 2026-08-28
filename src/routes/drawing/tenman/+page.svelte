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
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	import { ObjectTracker } from '$lib/object-tracker';
	import { anglesArray, goldenCircles, goldenRadii, radialPoint } from '@dopplerreflect/geometry';
	import { rotateAndAddLines, segmentsToPath } from '$lib/geometry';
	const ot = new ObjectTracker();
	const width = 1080;
	const height = 1080;
	const or = height * 0.24;
	const radii = goldenRadii(or, 3);
	const angles = anglesArray(10, 0);
	goldenCircles(radii, angles).forEach((c) => ot.add(c));
	angles.forEach((a) => ot.add([{ x: 0, y: 0 }, radialPoint(a, or * 2)]));
	rotateAndAddLines(
		[
			[169, 19],
			[169, 84],
			[169, 104],
			[169, 124],
			[225, 227],
			[225, 229],
			[225, 210],
			[225, 212],
			[130, 175],
			[130, 164],
			[130, 21],
			[126, 6],
			[126, 24],
			[126, 7],
			[146, 22],
			[157, 43],
			[181, 92],
		],
		angles,
		ot,
	);
	ot.filter = ['circle', 'circle'];
	const star0path = segmentsToPath(['M', 169, 293, 175, 181, 147, 157, 126, 178, 151, 267, 'Z'], ot);
	const star1path = segmentsToPath(['M', 157, 860, 147, 1982, 3, 182, 99, 2118, 126, 1183, 'Z'], ot);
	const star2path = segmentsToPath(['M', 182, 1899, 3, 2591, 170, 2585, 148, 2642, 99, 1725, 'Z'], ot);
</script>

<DrSvg {...{ width, height, zoomState }}>
	<defs>
		<style>
			circle,
			line {
				display: block;
				stroke: #8888ff;
			}
			circle {
				display: block;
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
				font-size: 0.25em;
				fill: yellow;
				font-weight: bold;
				text-anchor: middle;
				dominant-baseline: middle;
			}
			#threestars {
				display: block;
				fill: white;
				opacity: 0.25;
				stroke: white;
			}
		</style>
		<g id="threestars">
			<path d={star0path} />
			<path d={star1path} />
			<path d={star2path} />
		</g>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	{#each Object.entries(ot.circles) as [_, { x: cx, y: cy, r }]}
		<circle {...{ cx, cy, r }} />
	{/each}
	{#each Object.entries(ot.lines) as [_, [{ x: x1, y: y1 }, { x: x2, y: y2 }]]}
		<line {...{ x1, y1, x2, y2 }} />
	{/each}
	{#each angles as a}
		<use href="#threestars" transform={`rotate(${a})`} />
	{/each}
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<circle class="intersection" cx={x} cy={y} r={2} />
		<text {...{ x, y }}>{i}</text>
	{/each}
</DrSvg>
