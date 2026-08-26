<script module>
	export const metadata = {
		createdAt: '2026-07-08 09:20:17.000 -05:00',
		description: 'Alpha Gradient Triangle Pattern',
		tags: ['pattern', 'gradient', 'lighting'],
		archived: true,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	const width = 1080;
	const height = 1080;
	import TrianglePattern from '$lib/components/AlphaGradientTrianglePattern.svelte';
</script>

<DrSvg {...{ width, height, zoomState }}>
	<defs>
		<TrianglePattern id="tp" size={90} />
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="url(#tp)" />
</DrSvg>
