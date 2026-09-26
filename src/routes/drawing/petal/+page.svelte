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
	import { petalPathFromLine, shortenLine } from '$lib/geometry';
	const zoomState = createZoomState();
	const width = 1080;
	const height = 1080;
	const r = height * 0.36;
	const angles = anglesArray(10, 0);
	const lines: Line[] = angles.map(
		(a, i) => [radialPoint(a, r), radialPoint(angles[(i + 1) % angles.length], r)] as Line,
	);
	const petalPaths = lines.map((line) => petalPathFromLine(line, false, shortenLine(line, 0.1)));
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	{#each petalPaths as d}
		<path class="p" {d} />
	{/each}
	<circle {r} cx="0" cy="0" />
	<defs>
		<style>
			circle,
			line,
			path.p {
				fill: none;
				stroke: white;
			}
			line.short {
				stroke: blue;
			}
			circle {
				fill: black;
			}
		</style>
	</defs>
</DrSvg>
