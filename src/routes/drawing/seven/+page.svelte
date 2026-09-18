<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-09-17 14:59:11.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	import { anglesArray, midpoint, pointToString, radialPoint, type Circle, type Point } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const width = 1080;
	const height = 1080;
	const n = 7;
	const a = 180 / n;
	const angles = anglesArray(n, 90);
	const R = 250;
	const s = Math.abs(Math.sin(a * (Math.PI / 180)));
	const r = R * (s / (1 - s));
	const circles: Circle[] = [...angles.map((a) => ({ r: r, ...radialPoint(a, R + r) }))];
	const mp: Point = midpoint([circles[0], circles[1]]);
	const mpr = Math.hypot(mp.x, mp.y);
	const d = [
		`M${pointToString(mp)}`,
		...angles.map((_, i) => `A${r} ${r} 0 0 0 ${pointToString(radialPoint(angles[(i + 1) % angles.length] + a, mpr))}`),
		`M${pointToString(radialPoint(0, r))}`,
		`A${r} ${r} 0 1 1`,
		pointToString(radialPoint(359, r)),
		'Z',
	].join(' ');
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<circle {r} />
	<g id="seven">
		{#each circles as { r, x: cx, y: cy }}
			<circle {...{ r, cx, cy }} />
		{/each}
	</g>
	<circle class="mpr" r={mpr} />
	<path {d} fill-rule="evenodd" />
	<defs>
		<style>
			circle {
				stroke: oklch(20% 100% 300);
				fill: none;
			}
			circle.mpr {
				fill: oklch(75% 100% 90);
			}
			#seven {
				display: none;
			}
			path {
				stroke: oklch(50% 100% 100);
				stroke-width: 3;
				fill: oklch(100% 100% 100);
			}
		</style>
	</defs>
</DrSvg>
