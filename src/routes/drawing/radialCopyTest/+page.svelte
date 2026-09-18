<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-09-18 09:36:44.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { radialCopy } from '@dopplerreflect/geometry';
	import { createZoomState } from '$lib/zoom.svelte';
	import { anglesArray, pointToString, radialPoint, type Point } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const width = 1920;
	const height = 1080;
	const angles = anglesArray(5);
	const r = 200;
	const p0 = radialPoint(angles[0], r);
	const points = radialCopy(p0, angles) as Point[];
	const poly: Point[] = [
		{ x: -30, y: -100 },
		{ x: 30, y: -100 },
		{ x: 0, y: -110 },
	];
	const polygons = radialCopy(poly, angles).map((rca) => rca.map((p: Point) => pointToString(p)).join(' '));
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<circle {r} />
	<circle class="original" cx={p0.x} cy={p0.y} r={10} />
	{#each points as { x: cx, y: cy }}
		<circle r={10} {...{ cx, cy }} />
	{/each}
	{#each polygons as points}
		<polygon {points} />
	{/each}
	<defs>
		<style>
			circle,
			polygon {
				stroke: white;
				fill: none;
			}
			circle.original {
				fill: white;
			}
		</style>
	</defs>
</DrSvg>
