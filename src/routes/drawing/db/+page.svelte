<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-09-12 22:44:32.000 -05:00',
		description:
			'Inspired by a fb comment by Danny Burgess on 2026-09-12. https://www.facebook.com/photo.php?fbid=4790876577810772&set=p.4790876577810772&type=3',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { ObjectTracker } from '$lib/object-tracker';
	import { createZoomState } from '$lib/zoom.svelte';
	import { anglesArray, calculateDistance, PHI, radialPoint } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const ot = new ObjectTracker();
	const width = 1080;
	const height = 1080;
	const br = height * 0.24;
	const radii = [br, br / 2];
	const angles = anglesArray(6, 0);
	angles.forEach((a) => {
		radii.forEach((r) => ot.add({ r, ...radialPoint(a, br) }));
	});
	ot.add({ r: Math.hypot(br, br * Math.sqrt(3)), x: -br, y: 0 });
	ot.add({ r: Math.hypot(br, br * Math.sqrt(3)), x: br, y: 0 });
	ot.add({ r: calculateDistance(ot.getIntersectionPoint(53)!, ot.getIntersectionPoint(0)!), x: 0, y: 0 });
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	{#each Object.entries(ot.circles) as [_, { r, x: cx, y: cy }]}
		<circle {...{ r, cx, cy }} />
	{/each}
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<text {...{ x, y }}>{i}</text>
	{/each}
	<defs>
		<style>
			circle {
				stroke: blue;
				fill: none;
			}
			text {
				fill: gold;
				font-weight: bold;
				text-anchor: middle;
				dominant-baseline: middle;
			}
		</style>
	</defs>
</DrSvg>
