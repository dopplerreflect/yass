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
	import { anglesArray, radialPoint } from '@dopplerreflect/geometry';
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
		['M', 70, a(1), 68, a(0), 84, a(0), 86, a(1), 70, 'Z'],
		['M', 84, a(1), 82, a(0), 99, a(0), 101, a(1), 84, 'Z'],
		['M', 99, a(1), 97, a(0), 114, a(0), 116, a(1), 99, 'Z'],
		['M', 114, a(1), 112, a(0), 129, a(0), 131, a(1), 114, 'Z'],
		['M', 129, a(1), 130, a(1), 129, 'Z'],
		['M', 130, a(0), 113, a(1), 115, a(1), 132, a(0), 130, 'Z'],
		['M', 115, a(0), 98, a(1), 100, a(1), 117, a(0), 115, 'Z'],
		['M', 100, a(0), 83, a(1), 85, a(1), 102, a(0), 100, 'Z'],
		['M', 85, a(0), 69, a(1), 71, a(1), 87, a(0), 85, 'Z'],
	].map((a) => segmentsToPath(a, ota));
	console.log(pathsA);
	const pathsB = [
		['M', 68, a(1), 66, a(0), 82, a(0), 84, a(1), 68, 'Z'],
		['M', 82, a(1), 80, a(0), 97, a(0), 99, a(1), 82, 'Z'],
		['M', 97, a(1), 95, a(0), 112, a(0), 114, a(1), 97, 'Z'],
		['M', 112, a(1), 110, a(0), 128, a(0), 129, a(1), 112, 'Z'],
		['M', 128, a(0), 111, a(1), 113, a(1), 130, a(0), 128, 'Z'],
		['M', 113, a(0), 96, a(1), 98, a(1), 115, a(0), 113, 'Z'],
		['M', 98, a(0), 81, a(1), 83, a(1), 100, a(0), 98, 'Z'],
		['M', 83, a(0), 67, a(1), 69, a(1), 85, a(0), 83, 'Z'],
		['M', 69, a(0), 55, a(1), 71, a(0), 69, 'Z'],
	].map((a) => segmentsToPath(a, otb));
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="oklch(0% 50% 300)" />
	<g filter="url(#darken)">
		{#each anglesArray(60, 0) as a}
			<use href="#notleaf" transform={`rotate(${a})`} />
		{/each}
	</g>
	<g display="block" filter="url(#glow)">
		{#each anglesArray(12, 0) as a}
			<use href="#leaf" transform={`rotate(${a})`} />
		{/each}
	</g>
	<defs>
		<g id="notleaf">
			{#each pathsA as d}
				<path class="a" {d} transform={`rotate(-0)`} />
			{/each}
			{#each pathsB as d}
				<path class="b" {d} transform={`rotate(3)`} />
			{/each}
		</g>
		<g id="leaf">
			{#each pathsA.slice(2, 7) as d}
				<path class="a" {d} />
			{/each}
			{#each pathsA.slice(3, 6) as d}
				<path class="a" {d} transform={`rotate(-6)`} />
				<path class="a" {d} transform={`rotate(6)`} />
			{/each}
			{#each pathsA.slice(4, 5) as d}
				<path class="a" {d} transform={`rotate(-12)`} />
				<path class="a" {d} transform={`rotate(12)`} />
			{/each}
			{#each pathsB.slice(2, 6) as d}
				<path class="b" {d} transform={`rotate(3)`} />
				<path class="b" {d} transform={`rotate(-3)`} />
			{/each}
			{#each pathsB.slice(3, 5) as d}
				<path class="b" {d} transform={`rotate(9)`} />
				<path class="b" {d} transform={`rotate(-9)`} />
			{/each}
		</g>
		<style>
			path.a,
			path.b,
			path.c,
			path.d {
				fill: url(#lga);
				filter: url(#fa);
			}
			path.b {
				fill: url(#lgb);
			}
		</style>

		<filter id="fa">
			<feTurbulence type="fractalNoise" baseFrequency="0.05 0.8" seed="2" />
			<feColorMatrix type="saturate" values="0" />
			<feComposite in2="SourceGraphic" operator="arithmetic" k1={0} k2={0.2} k3={0.8} k4={0} result="a" />
			<feGaussianBlur in="SourceAlpha" stdDeviation={6} />
			<feOffset dx="-3" />
			<feMerge>
				<feMergeNode />
				<feMergeNode in="a" />
			</feMerge>
		</filter>
		<filter id="glow">
			<feMorphology in="SourceAlpha" operator="dilate" radius={2} />
			<feGaussianBlur stdDeviation={3} />
			<feMerge>
				<feMergeNode />
				<feMergeNode in="SourceGraphic" />
			</feMerge>
		</filter>
		<filter id="darken">
			<feColorMatrix
				values="
					0 0.5 0 0 0
					0 0 0.5 0 0
					0.5 0 0 0 0
					0 0 0 1 0
				"
			/>
		</filter>
		<linearGradient id="lga">
			<stop offset="0" stop-color="oklch(50% 100% 30)" />
			<stop offset="1" stop-color="oklch(100% 100% 90)" />
		</linearGradient>
		<linearGradient id="lgb">
			<stop offset="0" stop-color="oklch(50% 100% 30)" />
			<stop offset="1" stop-color="oklch(10% 100% 270)" />
		</linearGradient>
	</defs>
</DrSvg>
