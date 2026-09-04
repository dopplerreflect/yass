<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-09-03 14:20:16.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { segmentsToPath } from '$lib/geometry';
	import { ObjectTracker } from '$lib/object-tracker';
	import { createZoomState } from '$lib/zoom.svelte';
	import { anglesArray, phi, radialPoint } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const width = 1080;
	const height = 1080;
	const r = height * 0.16;
	const ota = new ObjectTracker();
	const otb = new ObjectTracker();
	const angles = anglesArray(60, -45);
	angles.slice(0, 16).forEach((a) => ota.add({ r: r + 0.0001, ...radialPoint(a, r * 2) }));
	angles.slice(0, 16).forEach((a) => otb.add({ r: r + 0.0001, ...radialPoint(a + 3, r * 2) }));
	function a(sweep: 0 | 1) {
		return `A${r} ${r} 0 0 ${sweep}`;
	}
	const pathsA = [
		['M', 99, a(1), 97, a(0), 114, a(0), 116, a(1), 99, 'Z'],
		['M', 114, a(1), 112, a(0), 129, a(0), 131, a(1), 114, 'Z'],
		['M', 129, a(1), 130, a(1), 129, 'Z'],
		['M', 130, a(0), 113, a(1), 115, a(1), 132, a(0), 130, 'Z'],
		['M', 115, a(0), 98, a(1), 100, a(1), 117, a(0), 115, 'Z'],
	].map((a) => segmentsToPath(a, ota));
	console.log(pathsA);
	const pathsB = [[]].map((a) => segmentsToPath(a, otb));
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<line x1={-width / 2} x2={width / 2} stroke="#333333" />
	{#each anglesArray(12, 0) as a}
		<use href="#leaf" transform={`rotate(${a})`} />
	{/each}
	{#each Object.entries(ota.circles) as [i, { r, x: cx, y: cy }]}
		<circle class={Number(i) % 5 === 0 ? 'a' : 'b'} {...{ r, cx, cy }} />
	{/each}
	{#each Object.entries(otb.circles) as [i, { r, x: cx, y: cy }]}
		<circle class={Number(i) % 5 === 0 ? 'c' : 'd'} {...{ r, cx, cy }} />
	{/each}
	{#each Object.entries(ota.intersections) as [i, { x, y }]}
		<text class="a" {...{ x, y }}>{i}</text>
	{/each}
	{#each Object.entries(otb.intersections) as [i, { x, y }]}
		<text class="b" {...{ x, y }}>{i}</text>
	{/each}
	<defs>
		<g id="leaf">
			{#each pathsA as d}
				<path class="a" {d} />
			{/each}
			{#each pathsA.slice(1, 4) as d}
				<path class="a" {d} transform={`rotate(-6)`} />
				<path class="a" {d} transform={`rotate(6)`} />
			{/each}
			{#each pathsA.slice(2, 3) as d}
				<path class="a" {d} transform={`rotate(-12)`} />
				<path class="a" {d} transform={`rotate(12)`} />
			{/each}
			{#each pathsB as d}
				<path class="b" {d} />
			{/each}
		</g>
		<style>
			circle {
				fill: none;
				stroke: blue;
			}
			circle.a {
				stroke: red;
			}
			circle.c {
				display: none;
				stroke: orange;
			}
			circle.d {
				display: none;
				stroke: green;
			}
			circle.p {
				stroke: none;
				fill: gold;
			}
			text {
				fill: gold;
				font-weight: bold;
				font-size: 0.25em;
				text-anchor: middle;
				dominant-baseline: middle;
			}
			text.a {
				display: none;
			}
			text.b {
				display: none;
			}
			path.a,
			path.b {
				fill: url(#lga);
				filter: url(#fa);
			}
		</style>

		<filter id="fa">
			<feTurbulence type="fractalNoise" baseFrequency="0.0001 0.5" />
			<feColorMatrix type="saturate" values="0" />
			<feComposite in2="SourceGraphic" operator="atop" />
		</filter>
		<linearGradient id="lga">
			<stop offset="0" stop-color="red" />
			<stop offset="1" stop-color="gold" />
		</linearGradient>
	</defs>
</DrSvg>
