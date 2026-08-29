<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-08-27 15:11:33.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import chroma from 'chroma-js';
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	import { ObjectTracker } from '$lib/object-tracker';
	import { anglesArray, goldenCircles, goldenRadii } from '@dopplerreflect/geometry';
	import { rotateAndAddLines, segmentsToPath } from '$lib/geometry';
	const ot = new ObjectTracker();
	const width = 1920;
	const height = 1080;
	const or = height * 0.24;
	const radii = goldenRadii(or, 3);
	const angles = anglesArray(10, 0);
	goldenCircles(radii, angles).forEach((c) => ot.add(c));
	rotateAndAddLines(
		[
			[169, 187],
			[169, 42],
			[151, 21],
			[157, 43],
			[182, 55],
		],
		angles,
		ot,
	);
	ot.filter = ['line', 'line'];
	const starpaths: string[] = [
		['M', 169, 229, 175, 181, 147, 157, 126, 178, 151, 228, 'Z'],
		['M', 157, 307, 147, 311, 3, 182, 99, 376, 126, 308, 'Z'],
		['M', 182, 422, 3, 424, 170, 412, 148, 529, 99, 527, 'Z'],
	].map((a) => segmentsToPath(a, ot));
	const foopaths: string[] = [
		['M', 169, 84, 42, 'Z'],
		['M', 157, 85, 43, 'Z'],
		['M', 182, 96, 55, 'Z'],
		['M', 151, 89, 26, 175, 'Z'],
		['M', 145, 104, 20, 192, 'Z'],
	].map((a) => segmentsToPath(a, ot));
	const barpaths: string[] = [
		['M', 169, 151, 228, 169, 229, 175, 'Z'],
		['M', 169, 229, 175, 181, 229, 228, 178, 151, 228, 'Z'],
		['M', 157, 178, 228, 229, 181, 175, 203, 147, 181, 'Z'],
		['M', 126, 178, 157, 181, 147, 157, 'Z'],
		['M', 157, 147, 307, 157, 308, 126, 'Z'],
		['M', 376, 126, 308, 157, 307, 147, 311, 307, 308, 'Z'],
		['M', 376, 308, 307, 311, 147, 386, 3, 311, 182, 'Z'],
		['M', 99, 376, 182, 311, 3, 182, 'Z'],
		['M', 99, 182, 3, 422, 182, 527, 'Z'],
		['M', 99, 527, 182, 422, 3, 424, 422, 527, 529, 'Z'],
		['M', 529, 527, 422, 424, 3, 546, 170, 424, 412, 'Z'],
		['M', 148, 529, 412, 424, 170, 412, 'Z'],
		['M', 148, 412, 170, 'Z'],
		['M', 148, 170, 587, 'Z'],
		['M', 587, 170, 566, 588, 'Z'],
		['M', 568, 587, 588, 'Z'],
	].map((a) => segmentsToPath(a, ot));
	const centerPath = segmentsToPath(['M', 568, 588, 585, 441, 459, 477, 495, 513, 531, 549, 'Z'], ot);
	const colorVars = `
		<style>
			:root {
				--color1: ${chroma.oklch(0.5, 0.37, 300, 0.03).hex()};
				--color2: ${chroma.oklch(0.5, 0.37, 300, 0.03).hex()};
			}
		</style>
	`;
</script>

<DrSvg {...{ width, height, zoomState }}>
	<defs>
		{@html colorVars}
		<style>
			circle,
			line {
				display: none;
				stroke: #ffffff;
			}
			circle {
				display: block;
				stroke: oklch(50% 100% 300);
				fill: none;
			}
			circle.intersection {
				display: none;
				fill: white;
				stroke: gold;
				stroke-width: 0.75;
			}
			text {
				display: none;
				font-size: 1em;
				fill: yellow;
				font-weight: bold;
				text-anchor: middle;
				dominant-baseline: middle;
			}
			#threestars {
				display: none;
				fill: var(--color2);
			}
			.foopath {
				display: none;
				fill: var(--color1);
			}
			#figure {
				opacity: 50%;
			}
		</style>
		<g id="threestars">
			{#each starpaths as d}
				<path {d} />
			{/each}
		</g>
		<g id="foopaths">
			{#each foopaths as d}
				<path class="foopath" {d} />
			{/each}
		</g>
		<radialGradient id="bgGradient" r={Math.hypot(width / 2, height / 2)} cx={0} cy={0} gradientUnits="userSpaceOnUse">
			<stop offset={0} stop-color={chroma.oklch(0.25, 0.37 / 2, 300).hex()} />
			<stop offset={1} stop-color={chroma.oklch(0.0, 0.37 / 8, 300).hex()} />
		</radialGradient>
		<filter id="glow">
			<feMorphology in="SourceAlpha" operator="dilate" radius={13} />
			<feGaussianBlur stdDeviation={21} />
			<feColorMatrix
				values="
					1 0 0 0 0.5
					0 1 0 0 0.5
					0 0 1 0 1
					0 0 0 1 0
				"
				result="outerglow"
			/>
			<feMorphology in="SourceAlpha" operator="dilate" radius={5} />
			<feGaussianBlur stdDeviation={13} />
			<feColorMatrix
				values="
					1 0 0 0 0.5
					0 1 0 0 0
					0 0 1 0 1
					0 0 0 1 0
				"
				result="glow"
			/>
			<feMorphology in="SourceAlpha" operator="dilate" radius={1} result="border" />
			<feMerge>
				<feMergeNode in="outerglow" />
				<feMergeNode in="glow" />
				<feMergeNode in="border" />
				<feMergeNode in="SourceGraphic" />
			</feMerge>
		</filter>
		<filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
			<feGaussianBlur in="SourceGraphic" stdDeviation="8" />
			<feColorMatrix
				values="
					0.75 0 0 0 0
					0 0.5 0 0 0
					0 0 0 0 0
					0 0 0 1 0
				"
			/>
			<feOffset dy="3" />
			<feMerge>
				<feMergeNode />
				<feMergeNode in="SourceGraphic" />
			</feMerge>
		</filter>
		<radialGradient id="centerGradient" r="100%">
			<stop offset={0} stop-color={chroma.oklch(1, 0.37 / 8, 90).hex()} />
			<stop offset={1} stop-color={chroma.oklch(1, 0.37, 90).hex()} />
		</radialGradient>
		{#each barpaths as _, i}
			<linearGradient id={`lg-${i}`} gradientTransform="rotate(90)">
				<stop
					offset={0}
					stop-color={chroma
						.oklch(
							0.75 + (0.25 / barpaths.length) * i,
							0.37 / 8 + (0.37 / 6 / barpaths.length) * i,
							240 + (210 / barpaths.length) * i,
						)
						.hex()}
				/>
				<stop
					offset={1}
					stop-color={chroma
						.oklch(
							0.15 + (0.75 / barpaths.length) * i,
							0.37 / 6 + (0.37 / 1 / barpaths.length) * i,
							240 + (210 / barpaths.length) * i,
						)
						.hex()}
				/>
			</linearGradient>
		{/each}
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="url(#bgGradient)" />
	{#each Object.entries(ot.circles) as [_, { x: cx, y: cy, r }]}
		<circle {...{ cx, cy, r }} />
	{/each}
	{#each Object.entries(ot.lines) as [_, [{ x: x1, y: y1 }, { x: x2, y: y2 }]]}
		<line {...{ x1, y1, x2, y2 }} />
	{/each}
	{#each anglesArray(10, 0) as a}
		<use href="#foopaths" transform={`rotate(${a})`} />
	{/each}
	{#each angles as a}
		<use href="#threestars" transform={`rotate(${a})`} />
	{/each}
	<g id="figure" filter="url(#glow)">
		{#each barpaths as d, i}
			{#each anglesArray(10, 0) as a}
				<g id={`barpaths-${a}`} filter="url(#shadow)">
					<path transform={`rotate(${a})`} class="barpath" {d} fill={`url(#lg-${i})`} />
				</g>
			{/each}
		{/each}
		<path d={centerPath} fill="url(#centerGradient)" filter="url(#shadow)" />
	</g>
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<circle class="intersection" cx={x} cy={y} r={2} />
		<text {...{ x, y }}>{i}</text>
	{/each}
</DrSvg>
