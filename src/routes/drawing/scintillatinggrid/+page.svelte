<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-09-15 13:40:13.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	import type { Line, Point } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const width = 1920;
	const height = 1080;
	const div = 12;
	const size = Math.min(width, height);
	const dist = size / div;
	const r = dist / 10;
	const lines: Line[] = [];
	const dots: Point[] = [];
	for (let x = -size / 2; x <= size / 2; x += dist) {
		lines.push([
			{ x, y: -size / 2 },
			{ x, y: size / 2 },
		]);
		lines.push([
			{ x: -size / 2, y: x },
			{ x: size / 2, y: x },
		]);
		for (let y = -size / 2; y <= size / 2; y += dist) {
			dots.push({ x, y });
		}
	}
	const cssVars = `
		<style>
			:root {
				--strokeWidth: ${r * Math.sqrt(2)};
			}
		</style>
	`;
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	{#each lines as [{ x: x1, y: y1 }, { x: x2, y: y2 }]}
		<line {...{ x1, y1, x2, y2 }} />
	{/each}
	{#each dots as { x: cx, y: cy }}
		<circle {...{ cx, cy, r }} />
	{/each}
	<defs>
		{@html cssVars}
		<style>
			circle {
				fill: white;
			}
			line {
				stroke: #444444;
				stroke-width: var(--strokeWidth);
			}
		</style>
	</defs>
</DrSvg>
