<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-10-03 12:23:39.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	import { anglesArray, pointToString, radialPoint, type Line } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const width = 1920;
	const height = 1080;
	const r = height * 0.25;
	const angles = anglesArray(6);
	const lines: Line[] = [
		...angles.map((a) => [radialPoint(a, r), { x: 0, y: 0 }] as Line),
		...angles.map((a) => [radialPoint(a + 30, (r * Math.sqrt(3)) / 3), { x: 0, y: 0 }] as Line),
		...angles.map((a) => [radialPoint(a, r), radialPoint(a + 30, (r * Math.sqrt(3)) / 3)] as Line),
		...angles.map((a) => [radialPoint(a, r), radialPoint(a - 30, (r * Math.sqrt(3)) / 3)] as Line),
		...angles.map(
			(a, i) =>
				[
					radialPoint(a + 30, (r * Math.sqrt(3)) / 3),
					radialPoint(angles[(i + 2) % angles.length] + 30, (r * Math.sqrt(3)) / 3),
				] as Line,
		),
	];
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<g>
		{#each angles as a}

<use href="#fig" transform={`translate(${pointToString(radialPoint(a, r))})`} stroke="white" />
		{/each}
	</g>
	<defs>
		<g id="fig">
			{#each lines as [{ x: x1, y: y1 }, { x: x2, y: y2 }]}
				<line {...{ x1, y1, x2, y2 }} />
			{/each}
		</g>
	</defs>
</DrSvg>
