<svelte:options namespace="svg" />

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
			<feGaussianBlur stdDeviation={5} />
			<feOffset dy={3} />
			<feMerge>
				<feMergeNode />
				<feMergeNode in="SourceGraphic" />
			</feMerge>
		</filter>
		<style>
			:root {
				--stroke: gold;
				--c0: oklch(0% 100% 300 / 0.75);
				--c1: oklch(100% 100% 75 / 1);
				--c2: oklch(0% 50% 240 / 0.5);
				--c4: oklch(100% 100% 240);
			}
			rect {
				fill: oklch(0% 100% 300);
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
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} />
	<g transform="rotate(18)">
		{#each Object.entries(ot.circles) as [_, { x: cx, y: cy, r }]}
			<circle {...{ cx, cy, r }} />
		{/each}
		{#each Object.entries(ot.lines) as [_, [{ x: x1, y: y1 }, { x: x2, y: y2 }]]}
			<line {...{ x1, y1, x2, y2 }} />
		{/each}
		<g filter="url(#blur)">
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
