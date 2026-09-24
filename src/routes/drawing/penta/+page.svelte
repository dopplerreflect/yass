<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-09-24 12:45:49.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	import {
		anglesArray,
		goldenRadii,
		PHI,
		phi,
		pointToString,
		radialPoint,
		type Circle,
	} from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const width = 1920;
	const height = 1080;
	const r = height * 0.48;
	const angles = anglesArray(10);
	const radii = goldenRadii(r, 7);
	const rt = (radii[1] - radii[2]) / 2;
	const circles: Circle[] = [
		...radii.map((r) => ({ r, x: 0, y: 0 })),
		...angles.map((a) => ({ r: radii[2], ...radialPoint(a, radii[1]) })),
		...angles.map((a) => ({ r: radii[3], ...radialPoint(a, radii[2]) })),
		...angles.map((a) => ({ r: radii[4], ...radialPoint(a, radii[3]) })),
		...angles.map((a) => ({ r: radii[5], ...radialPoint(a, radii[4]) })),
		...angles.map((a) => ({ r: radii[6], ...radialPoint(a, radii[5]) })),
	];
	const sw = PHI ** 2;
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<defs>
		<g id="fig">
			{#each circles as { r, x: cx, y: cy }}
				<circle {...{ r, cx, cy }} />
			{/each}
		</g>
	</defs>
	<use href="#fig" transform={`scale(${phi ** 2})`} />
	{#each angles as a}
		<use
			href="#fig"
			transform={`translate(${pointToString(radialPoint(a, radii[0] + radii[1]))}) scale(1)`}
			stroke-width={sw * phi ** 4}
			stroke="indigo"
		/>
		<use
			href="#fig"
			transform={`translate(${pointToString(radialPoint(a, radii[0]))}) scale(${phi})`}
			stroke-width={sw * phi ** 3}
			stroke="blue"
		/>
		<use
			href="#fig"
			transform={`translate(${pointToString(radialPoint(a, radii[1]))}) scale(${phi ** 2})`}
			stroke-width={sw * phi ** 2}
			stroke="green"
		/>
		<use
			href="#fig"
			transform={`translate(${pointToString(radialPoint(a, radii[2]))}) scale(${phi ** 3})`}
			stroke-width={sw * phi}
			stroke="yellow"
		/>
		<use
			href="#fig"
			transform={`translate(${pointToString(radialPoint(a, radii[3]))}) scale(${phi ** 4})`}
			stroke-width={sw}
			stroke="orange"
		/>
		<use
			href="#fig"
			transform={`translate(${pointToString(radialPoint(a, radii[4]))}) scale(${phi ** 5})`}
			stroke-width={sw * PHI}
			stroke="red"
		/>
	{/each}
	<defs>
		<style>
			circle {
				fill: none;
			}
			text {
				display: none;
				fill: yellow;
				font-weight: bold;
				text-anchor: middle;
				dominant-baseline: middle;
			}
		</style>
	</defs>
</DrSvg>
