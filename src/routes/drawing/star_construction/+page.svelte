<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-08-01 20:57:22.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	import { ObjectTracker } from '$lib/object-tracker';
	import {
		anglesArray,
		PHI,
		phi,
		pointToString,
		radialPoint,
		type Point,
		type Circle,
		type Line,
	} from '@dopplerreflect/geometry';
	import chroma from 'chroma-js';
	const oklch = chroma.oklch;
	const ot = new ObjectTracker();
	const width = 1920;
	const height = 1080;
	const r = 245;
	const radii = [r, r * 2 * Math.sin(Math.PI / 5), r * PHI, r * phi, r * phi ** 2];
	const [_, r1, r2, r3, r4] = radii;
	const angles = anglesArray(5);
	const circles: Circle[] = [
		{ x: 0, y: 0, r },
		// { x: r, y: 0, r },
		// { x: r / 2, y: 0, r: (r * Math.sqrt(5)) / 2 },
		...angles.map((a) => ({ r: r1, ...radialPoint(a, r) })),
		{ x: 0, y: 0, r: r2 },
		{ x: 0, y: 0, r: r3 },
		{ x: 0, y: 0, r: r4 },
	];
	circles.forEach((c) => ot.add(c));
	const lines: Line[] = [
		...angles.map((a) => [{ x: 0, y: 0 }, radialPoint(a, r2)] as Line),
		...angles.map((a) => [{ x: 0, y: 0 }, radialPoint(a + 36, r3)] as Line),
	];
	lines.forEach((l) => ot.add(l));

	const a0 = `A${r1} ${r1} 0 0 0`;
	const a1 = `A${r1} ${r1} 0 0 1`;

	type PathSegments = (string | number)[];
	function segmentsToPath(segments: PathSegments) {
		return segments
			.map((s) => (typeof s === 'string' ? s : pointToString(ot.getIntersectionPoint(s) as Point)))
			.join(' ');
	}

	const petalPath = segmentsToPath(['M', 13, a1, 6, a0, 15, 'L', 43, 4, a0, 2, a1, 13, 'Z']);
	const starArmPath = segmentsToPath(['M', 1, 53, 65, 11, 'Z', 'M', 0, 44, 57, 17, 'Z']);

	const scCount = 15;
	const stopColors = [...Array(scCount).keys()].map((i) =>
		oklch(1.0 - (1.0 / (scCount - 1)) * i, 0.37, 150 + (240 / scCount) * i).hex(),
	);
	ot.filter = ['circle', 'circle'];
</script>

<DrSvg {...{ width, height, zoomState }}>
	<defs>
		<style>
			text {
				display: none;
			}
		</style>
		<radialGradient id="bgGradient" r="100%">
			<stop offset="0" stop-color={oklch(0.3, 0.0925, 270).hex()} />
			<stop offset="1" stop-color={oklch(0.0, 0.0, 270).hex()} />
		</radialGradient>
		<linearGradient id="starArmGradient" gradientTransform="rotate(90)">
			<stop offset="0" stop-color={oklch(0.4, 0.37, 300).hex()} />
			<stop offset="1" stop-color={oklch(0.0, 0.0925, 300).hex()} stop-opacity={0.0} />
		</linearGradient>
		<radialGradient id="petalRadialGradient" fy="25%">
			{#each stopColors as c, i}
				<stop offset={(1 / (stopColors.length - 1)) * i} stop-color={c} />
			{/each}
		</radialGradient>
		<filter id="glow" x="-250%" y="-250%" width="500%" height="500%">
			<feMorphology operator="dilate" radius="2" />
			<feGaussianBlur stdDeviation="3" />
			<feMerge>
				<feMergeNode />
				<feMergeNode in="SourceGraphic" />
			</feMerge>
		</filter>
		<path id="petalPath" d={petalPath} stroke="none" fill="url(#petalRadialGradient)" fill-opacity="0.5" />
		<path id="starArmPath" d={starArmPath} stroke="none" fill="url(#starArmGradient)" />
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="url(#bgGradient)" />
	<g display="block" stroke={oklch(0.5, 0.37, 300).hex()} fill="none" filter="url(#glow)">
		{#each Object.entries(ot.circles) as [_, { x: cx, y: cy, r }], i}
			<circle {...{ cx, cy, r }} class={[1, 2, 3, 4, 5].includes(i) ? 'guide' : ''} />
		{/each}
		<g display="none">
			{#each Object.entries(ot.lines) as [_, [p1, p2]]}
				<path d={`M${pointToString(p1)} ${pointToString(p2)}`} class="guide" />
			{/each}
		</g>
		<g display="block">
			{#each Object.entries(ot.intersections) as [i, { x, y }]}
				<text {...{ x, y }} fill="yellow">{i}</text>
				<circle cx={x} cy={y} r={1.5} fill={oklch(1, 0.2675, 300).hex()} stroke="none" filter="url(#glow)" />
			{/each}
		</g>
	</g>
	{#each angles as a}
		<use href="#petalPath" transform={`rotate(${a + 18})`} />
	{/each}
	{#each angles as a}
		<use href="#starArmPath" transform={`rotate(${a + 18})`} />
	{/each}
</DrSvg>
