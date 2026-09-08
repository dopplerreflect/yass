<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-09-08 14:11:26.000 -05:00',
		description: 'Japanese Shippo Pattern',
		tags: ['pattern'],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	import ShippoPattern from '$lib/components/ShippoPattern.svelte';
	const zoomState = createZoomState();
	const width = 1920;
	const height = 1080;
	const size = height / 5;
	const r = size / 2;
</script>

<DrSvg {...{ width, height, zoomState }}>
	<defs>
		<radialGradient id="rg" cx={r} cy={r} r={Math.hypot(size, size)} gradientUnits="userSpaceOnUse">
			<stop offset="0" stop-color="oklch(100% 30% 300)" />
			<stop offset="1" stop-color="oklch(0% 100% 300)" />
		</radialGradient>
		<ShippoPattern id="myPattern" {size} bgFill="oklch(0% 100% 300)" fgFill="url(#rg)" />
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="#333366" />
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="url(#myPattern)" />
</DrSvg>
