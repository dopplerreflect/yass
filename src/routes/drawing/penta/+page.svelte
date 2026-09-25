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
	const r = height * 0.75;
	const angles = anglesArray(10);
	const radii = goldenRadii(r, 7);
	const circles: Circle[] = [
		...[...Array(5).keys()]
			.map((i) => [...angles.map((a) => ({ r: radii[i + 2], ...radialPoint(a, radii[i + 1]) }))])
			.flat(),
	];
	const sw = PHI ** 4;
	const numIters = 7;
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<defs>
		<g id="fig">
			{#each circles as { r, x: cx, y: cy }}
				<circle {...{ r, cx, cy }} />
			{/each}
		</g>
		<filter id="b">
			<feGaussianBlur stdDeviation="2" />
			<feMerge>
				<feMergeNode />
				<feMergeNode in="SourceGraphic" />
			</feMerge>
		</filter>
	</defs>
	<g filter="url(#b)">
		{#each [...Array(numIters).keys()] as i}
			{#each angles as a}
				<use
					href="#fig"
					transform={`translate(${pointToString(radialPoint(a, radii[i]))}) scale(${phi ** i})`}
					stroke-width={sw * phi ** (numIters - i)}
					stroke={`oklch(${52 + 8 * i}% 100% ${210 + (360 / numIters) * i})`}
				/>
			{/each}
		{/each}
	</g>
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
