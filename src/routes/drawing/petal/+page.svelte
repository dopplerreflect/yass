<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-09-25 11:19:27.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	import { anglesArray, radialPoint, type Line } from '@dopplerreflect/geometry';
	import { petalPathFromLine } from '$lib/geometry';
	const zoomState = createZoomState();
	const width = 1080;
	const height = 1080;
	const r = height * 0.33;
	const angles = anglesArray(8);
	const lines: Line[] = angles.map((a, i) => [radialPoint(a, r), radialPoint(angles[(i + 1) % angles.length], r)]);

	const petalsPath = lines.map((line, i) => petalPathFromLine(line, i > 0)).join('') + 'Z';
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<circle {r} cx="0" cy="0" />
	{#each lines as [{ x: x1, y: y1 }, { x: x2, y: y2 }]}
		<line {...{ x1, y1, x2, y2 }} />
	{/each}
	<path class="p" d={petalsPath} />
	<defs>
		<style>
			circle,
			line,
			path.p {
				stroke: red;
				stroke-width: 8;
				stroke-linejoin: round;
				fill: yellow;
			}
			circle,
			line {
				display: none;
			}
		</style>
	</defs>
</DrSvg>
