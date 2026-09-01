<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-08-31 18:50:05.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { ObjectTracker } from '$lib/object-tracker';
	import { createZoomState } from '$lib/zoom.svelte';
	import { anglesArray, goldenRadii, radialPoint } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const width = 1920;
	const height = 1080;
	const ot = new ObjectTracker();
	const radii = goldenRadii(height * 0.45, 7);
	const angles = anglesArray(10, 0);
	angles.forEach((a) => radii.slice(1, 6).forEach((r) => ot.add({ r, ...radialPoint(a, radii[0] - r) })));
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	{#each Object.entries(ot.circles) as [i, { r, x: cx, y: cy }]}
		<circle {...{ r, cx, cy }} fill={`oklch(75% 100% ${90 - (270 / 5) * (Number(i) % 5)} / 0.125)`} />
	{/each}
	{#each Object.entries(ot.circles) as [_, { r, x: cx, y: cy }]}
		<circle class="stroked" {...{ r, cx, cy }} />
	{/each}
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<text {...{ x, y }}>{i}</text>
	{/each}
	<defs>
		<style>
			circle.stroked {
				fill: none;
				stroke: oklch(20% 50% 300);
			}
			text {
				display: none;
				fill: oklch(75% 100% 90);
				font-weight: bold;
				text-anchor: middle;
				dominant-baseline: middle;
			}
		</style>
	</defs>
</DrSvg>
