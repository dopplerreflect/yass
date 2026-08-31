<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-08-29 15:33:55.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import chroma from 'chroma-js';
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { segmentsToPath } from '$lib/geometry';
	import { ObjectTracker } from '$lib/object-tracker';
	import { createZoomState } from '$lib/zoom.svelte';
	import { anglesArray, goldenCircles, goldenRadii } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const width = 1920;
	const height = 1080;
	const r = height * 0.24;
	const radii = goldenRadii(r, 3);
	const angles = anglesArray(10, 0);
	const ot = new ObjectTracker();
	const [r0, r1, r2] = radii;
	const a00 = `A${r0} ${r0} 0 0 0`;
	const a01 = `A${r0} ${r0} 0 0 1`;
	const a10 = `A${r1} ${r1} 0 0 0`;
	const a11 = `A${r1} ${r1} 0 0 1`;
	const a20 = `A${r2} ${r2} 0 0 0`;
	const a21 = `A${r2} ${r2} 0 0 1`;
	goldenCircles(radii, angles).forEach((c) => ot.add(c));

	const paths0 = [
		['M', 151, a01, 169, a01, 175, a10, 177, a10, 151, 'Z'],
		['M', 151, a11, 177, a11, 175, a00, 191, a10, 177, a10, 174, a00, 151, 'Z'],
		['M', 174, a11, 177, a11, 191, a00, 157, a00, 174, 'Z'],
		['M', 174, a01, 157, a01, 191, a11, 147, a10, 3, a10, 99, a10, 126, a11, 174, 'Z'],
		['M', 157, a01, 3, a11, 176, a11, 99, a01, 157, 'Z'],
		['M', 157, a21, 182, a21, 157, 'Z'],
		['M', 99, a10, 176, a10, 3, a00, 19, a00, 99, 'Z'],
	].map((a) => segmentsToPath(a, ot));
	const paths1 = [
		['M', 187, a01, 20, a00, 21, a00, 187, 'Z'],
		['M', 21, a01, 188, a10, 24, a10, 197, a11, 21, 'Z'],
		['M', 24, a10, 13, a10, 24, 'Z'],
		['M', 13, a00, 19, a00, 13, 'Z'],
	].map((a) => segmentsToPath(a, ot));
</script>

<DrSvg {...{ width, height, zoomState }}>
	<defs>
		{#each paths0 as _, i}
			<linearGradient id={`lg0-${i}`} x1="50%" x2="50%" y1="0%" y2="100%">
				<stop offset={0} stop-color={chroma.oklch(1, 0.37, 300 + (180 / paths0.length) * i).hex()} />
				<stop offset={1} stop-color={chroma.oklch(0.25, 0.37, 300 + (180 / paths0.length) * i).hex()} />
			</linearGradient>
		{/each}
		{#each paths1 as _, i}
			<linearGradient id={`lg1-${i}`}>
				<stop offset={0} stop-color={chroma.oklch(1, 0.37, 300 + (180 / paths1.length) * i).hex()} />
				<stop offset={1} stop-color={chroma.oklch(0.25, 0.37, 300 + (180 / paths1.length) * i).hex()} />
			</linearGradient>
		{/each}
		<style>
			circle {
				stroke: oklch(0.75 0.37 300);
				fill: none;
			}
			text {
				fill: gold;
				font-weight: bold;
				font-size: 0.4em;
				text-anchor: middle;
				dominant-baseline: middle;
			}
			text {
				display: none;
			}
			#figure {
				opacity: 0.85;
			}
		</style>
		<filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
			<feMorphology operator="erode" radius="2" result="erode" />
			<feGaussianBlur in="SourceGraphic" stdDeviation="8" />
			<feColorMatrix
				values="
					0 0.5 2 0 0
					1 0 0.5 0 0 
					0.5 2 0 0 0
					0 0 0 1 0
				"
			/>
			<feOffset dy="0" />
			<feMerge>
				<feMergeNode />
				<feMergeNode in="erode" />
			</feMerge>
		</filter>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	{#each Object.entries(ot.circles) as [_, { x: cx, y: cy, r }]}
		<circle {...{ r, cx, cy }} />
	{/each}
	<g id="figure">
		{#each paths0 as d, i}
			<g filter="url(#shadow)">
				{#each angles as a}
					<path class="p0" {d} transform={`rotate(${a})`} fill={`url(#lg0-${i})`} />
				{/each}
			</g>
		{/each}
		{#each paths1 as d, i}
			<g filter="url(#shadow)">
				{#each angles as a}
					<path class="p1" {d} transform={`rotate(${a})`} fill={`url(#lg1-${i})`} />
				{/each}
			</g>
		{/each}
	</g>
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<text {...{ x, y }}>{i}</text>
	{/each}
</DrSvg>
