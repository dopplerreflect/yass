<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-10-09 16:04:41.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	import type { Line } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const width = 1920;
	const height = 1080;
	const lines: Line[] = [];
	const s = width / 100;
	const d = width / 2 / Math.PI;
	for (let i = -Math.PI; i < Math.PI; i += ((Math.PI * 2) / width) * s) {
		const x = d * i;
		const y = (Math.sin(i) * height) / 2;
		lines.push([
			{ x, y },
			{ x, y: 0 },
		]);
	}
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<line x1={-width / 2} y1={0} x2={width / 2} y2={0} />
	{#each lines as [{ x: x1, y: y1 }, { x: x2, y: y2 }]}
		<line {...{ x1, y1, x2, y2 }} stroke={`oklch(95% 100% ${(360 / height) * y1})`} />
	{/each}
	<line x1={0} x2={s} stroke="white" />
</DrSvg>
