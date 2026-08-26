<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2025-06-13 11:28:53.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	const width = 1920;
	const height = 1080;
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<text dominant-baseline="middle" text-anchor="middle" font-size="16em" fill="white">Template</text>
</DrSvg>
