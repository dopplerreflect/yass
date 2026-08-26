<svelte:options namespace="svg" />

<script module>
	export const metadata = {
  createdAt: "2026-08-21 20:38:43.000 -05:00",
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { rotateAndAddLines, segmentsToPolygon } from '$lib/geometry';
	import { ObjectTracker } from '$lib/object-tracker';
	import { createZoomState } from '$lib/zoom.svelte';
	import { anglesArray, goldenCircles, goldenRadii, PHI, radialPoint } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const ot = new ObjectTracker();
	const width = 1920;
	const height = 1080;
	const r = height * 0.18;
	const r2 = r * PHI ** 2;
	const angles = anglesArray(10, 0);
	const radii = goldenRadii(r, 3);
	goldenCircles(radii, angles).forEach((c) => ot.add(c));
	ot.add({ x: 0, y: 0, r: r2 });
	rotateAndAddLines(
		[
			[{ x: 0, y: 0 }, radialPoint(angles[0], r2)],
			[radialPoint(angles[0], r2), radialPoint(angles[3], r2)],
			[radialPoint(angles[0], r2), radialPoint(angles[4], r2)],
			[135, 80],
			[138, 65],
		],
		angles,
		ot,
	);

	ot.add({ x: 0, y: 0, r: r * PHI });
	const knotSegments1 = [
		[497, 210, 529, 341],
		[649, 207, 512, 316],
	];
	const knotPolygons1 = knotSegments1.map((s) => segmentsToPolygon(s, ot));
	const knotSegments2 = [
		[207, 117, 531, 391, 365, 512],
		// [109, 498, 514],
		[210, 135, 548, 417, 390, 529],
		// [144, 515, 531],
	];
	const knotPolygons2 = knotSegments2.map((s) => segmentsToPolygon(s, ot));
	const starSegments = [
		[514, 365, 211, 118, 530, 391, 95, 121],
		[531, 390, 214, 136, 547, 417, 3, 138],
	];
	const starPolygons = starSegments.map((s) => segmentsToPolygon(s, ot));
	ot.filter = ['line', 'line'];
</script>

<DrSvg {...{ width, height, zoomState }}>
	<defs>
		<g id="knotfifth1">
			{#each knotPolygons1 as points}
				<polygon class="knot segment" {points} />
			{/each}
		</g>
		<g id="knotfifth2">
			{#each knotPolygons2 as points}
				<polygon class="knot segment" {points} />
			{/each}
		</g>
		<g id="fifth">
			{#each starPolygons as points}
				<polygon class="star segment" {points} />
			{/each}
		</g>
		<filter id="blur">
			<feGaussianBlur stdDeviation={4} />
			<feOffset dy={3} />
			<feMerge>
				<feMergeNode />
				<feMergeNode in="SourceGraphic" />
			</feMerge>
		</filter>
		<style>
			:root {
				--stroke: gold;
				--c0: oklch(0% 100% 300 / 0.66);
				--c1: oklch(100% 100% 75 / 1);
				--c2: oklch(50% 100% 300 / 0.25);
				--c4: oklch(100% 100% 240);
			}
			rect {
				fill: oklch(10% 20% 75);
			}
			rect.cnl {
				fill: url(#cnl-gradient);
			}
			circle,
			line {
				fill: none;
				stroke: var(--c4);
				stroke-width: 2;
				filter: url(#blur);
			}
			.knot.segment {
				fill: var(--c0);
				stroke: var(--c1);
			}
			.segment {
				stroke-width: 3;
			}
			.star.segment {
				fill: var(--c2);
				stroke: var(--c1);
			}
		</style>
		<mask id="cnl">
			{#each Object.entries(ot.circles) as [_, { x: cx, y: cy, r }]}
				<circle {...{ cx, cy, r }} />
			{/each}
			{#each Object.entries(ot.lines) as [_, [{ x: x1, y: y1 }, { x: x2, y: y2 }]]}
				<line {...{ x1, y1, x2, y2 }} />
			{/each}
		</mask>
		<radialGradient id="cnl-gradient" r={r2} cx={0} cy={0} gradientUnits="userSpaceOnUse">
			<stop offset={0.0} stop-color="oklch(100% 100% 90)" />
			<stop offset={0.145} stop-color="oklch(85% 85% 85)" />
			<stop offset={0.236} stop-color="oklch(70% 70% 80)" />
			<stop offset={0.381} stop-color="oklch(55% 55% 75)" />
			<stop offset={0.618} stop-color="oklch(40% 40% 70)" />
			<stop offset={1.0} stop-color="oklch(25% 25% 65)" />
		</radialGradient>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} />
	<rect class="cnl" x={-width / 2} y={-height / 2} {...{ width, height }} mask="url(#cnl)" fill="url(#cnl-gradient)" />
	<g transform="rotate(0)">
		<g display="block">
			{#each anglesArray(5) as a}
				<use href="#fifth" transform={`rotate(${a + 18})`} />
			{/each}
			{#each anglesArray(5) as a}
				<use href="#knotfifth1" transform={`rotate(${a + 18})`} />
			{/each}
			{#each anglesArray(5) as a}
				<use href="#knotfifth2" transform={`rotate(${a + 18})`} />
			{/each}
		</g>
		{#each Object.entries(ot.intersections) as [i, { x, y }]}
			<text
				display="none"
				{...{ x, y }}
				fill="yellow"
				font-weight="bold"
				font-size="0.75em"
				text-anchor="middle"
				dominant-baseline="middle">{i}</text
			>
		{/each}
	</g>
</DrSvg>
