<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-09-01 15:41:48.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { ObjectTracker } from '$lib/object-tracker';
	import { createZoomState } from '$lib/zoom.svelte';
	import { goldenRadii, PHI } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const ot = new ObjectTracker();
	const width = 1920;
	const height = 1080;
	const r = height * 0.45 * PHI;
	const radii = goldenRadii(r, 7);
	radii.slice(1, 6).forEach((r) => {
		ot.add({ r, y: 0, x: r - radii[3] });
		ot.add({ r, y: 0, x: -r + radii[3] });
	});
	radii.slice(2, 6).forEach((r) => {
		ot.add({ r, y: 0, x: -r - radii[3] });
		ot.add({ r, y: 0, x: r + radii[3] });
	});
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<use id="filled" href="#part" transform={`rotate(${0})`} />
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<text {...{ x, y }}>{i}</text>
	{/each}
	<defs>
		<g id="part">
			{#each Object.entries(ot.circles) as [_, { r, x: cx, y: cy }]}
				<circle {...{ r, cx, cy }} />
			{/each}
		</g>
		<style>
			#filled {
				fill: oklch(50% 100% 300 / 0.125);
			}
			#stroked {
				fill: none;
				stroke: oklch(75% 100% 150);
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
