<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-09-14 12:11:00.000 -05:00',
		description:
			'Inspired by a fb comment by Danny Burgess on 2026-09-12. https://www.facebook.com/photo.php?fbid=4790876577810772&set=p.4790876577810772&type=3',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { segmentsToPolygon } from '$lib/geometry';
	import { ObjectTracker } from '$lib/object-tracker';
	import { createZoomState } from '$lib/zoom.svelte';
	import { anglesArray, calculateDistance, radialPoint } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const ot = new ObjectTracker();
	const width = 1080;
	const height = 1080;
	const br = height * 0.33;
	const radii = [Math.hypot(br, br * Math.sqrt(3)), br];
	const angles = anglesArray(6, 0);
	angles.forEach((a) => {
		radii.forEach((r) => ot.add({ r, ...radialPoint(a, br) }));
		ot.add([{ x: 0, y: 0 }, radialPoint(a - 30, br * Math.sqrt(3))]);
	});
	const dr = calculateDistance(ot.getIntersectionPoint(21)!, ot.getIntersectionPoint(0)!);
	ot.add({ r: dr, x: 0, y: 0 });
	ot.add({ r: (br * Math.sqrt(3)) / 2, x: 0, y: 0 });
	[].forEach((l) => ot.add([ot.getIntersectionPoint(l[0])!, ot.getIntersectionPoint(l[1])!]));
	const polygons = [
		[48, 0, 37, 59, 55],
		[38, 59, 21, 43, 48],
		[48, 60, 37, 21, 15],
		[15, 0, 47, 60, 56],
	].map((g) => segmentsToPolygon(g, ot));
	const css = `
		<style>
			:root {
				--faceLightness: 95%;
				--faceLightnessDelta: 15%;
				--faceHue: 90;
				--faceOpacity: 0.5;
			}
		</style>
	`;
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="oklch(0% 33% 300)" />
	<g id="rearFaces">
		{#each polygons.slice(0, 2) as points, pi}
			{#each anglesArray(3, 0) as a, ai}
				<polygon class={`a${ai} p${pi}`} {points} transform={`rotate(${a})`} />
			{/each}
		{/each}
	</g>
	<g id="masked" mask="url(#dr-mask)">
		<g id="circles" filter="url(#glowblur)">
			{#each Object.entries(ot.circles) as [_, { r, x: cx, y: cy }]}
				<circle {...{ r, cx, cy }} />
			{/each}
			{#each Object.entries(ot.lines) as [_, [{ x: x1, y: y1 }, { x: x2, y: y2 }]]}
				<line {...{ x1, y1, x2, y2 }} />
			{/each}
		</g>
	</g>
	<g id="frontFaces">
		{#each polygons.slice(2, 4) as points, pi}
			{#each anglesArray(3, 0) as a, ai}
				<polygon class={`a${ai} p${pi}`} {points} transform={`rotate(${a})`} />
			{/each}
		{/each}
	</g>
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<text {...{ x, y }}>{i}</text>
	{/each}
	<defs>
		<mask id="dr-mask">
			<circle class="mask" r={dr} />
		</mask>
		{@html css}
		<style>
			circle,
			line {
				display: block;
				stroke: oklch(100% 100% 90);
				stroke-width: 2;
				fill: none;
			}
			circle.mask {
				fill: white;
			}
			polygon {
				fill: oklch(100% 100% 60 / 0.95);
				stroke: oklch(30% 100% 300);
				stroke-width: 2;
			}
			#rearFaces polygon {
				fill: oklch(0% 100% 300);
				stroke: oklch(30% 100% 300);
			}
			text {
				display: none;
				font-size: 1em;
				fill: gold;
				font-weight: bold;
				text-anchor: middle;
				dominant-baseline: middle;
			}
		</style>
		<filter id="glowblur">
			<feGaussianBlur stdDeviation="3" />
			<feMerge>
				<feMergeNode />
				<feMergeNode in="SourceGraphic" />
			</feMerge>
		</filter>
	</defs>
</DrSvg>
