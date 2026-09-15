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
	import { anglesArray, calculateDistance, radialPoint, type Line } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const ot = new ObjectTracker();
	const width = 1080;
	const height = 1080;
	const br = height * 0.16;
	const radii = [Math.hypot(br, br * Math.sqrt(3)), br, br / 2];
	const angles = anglesArray(6, 0);
	angles.forEach((a) => {
		radii.forEach((r) => ot.add({ r, ...radialPoint(a, br) }));
	});
	ot.add({ r: calculateDistance(ot.getIntersectionPoint(38)!, ot.getIntersectionPoint(2)!), x: 0, y: 0 });
	ot.add({ r: (br * Math.sqrt(3)) / 2, x: 0, y: 0 });
	[
		[38, 113],
		[113, 27],
		[100, 2],
		[68, 2],
	].forEach((l) => ot.add([ot.getIntersectionPoint(l[0])!, ot.getIntersectionPoint(l[1])!]));
	const polygons = [
		[38, 100, 143],
		[100, 68, 148, 113, 143],
		[68, 27, 148],
		[113, 2, 27],
		[27, 2, 99],
		[99, 2, 8],
	].map((g) => segmentsToPolygon(g, ot));
	const hiddenLines: Line[] = [].map((g) => [ot.getIntersectionPoint(g[0])!, ot.getIntersectionPoint(g[1])!] as Line);
	const visibleLines: Line[] = [].map((g) => [ot.getIntersectionPoint(g[0])!, ot.getIntersectionPoint(g[1])!] as Line);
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
	<g id="circles" filter="url(#glowblur)">
		{#each Object.entries(ot.circles) as [_, { r, x: cx, y: cy }]}
			<circle {...{ r, cx, cy }} />
		{/each}
	</g>
	<g id="rearLines" filter="url(#glowblur)">
		{#each anglesArray(3, 0) as a}
			{#each hiddenLines as [{ x: x1, y: y1 }, { x: x2, y: y2 }]}
				<line class="obscured" {...{ x1, y1, x2, y2 }} transform={`rotate(${a})`} />
			{/each}
		{/each}
	</g>
	<g id="faces">
		{#each polygons as points, pi}
			{#each anglesArray(3, 0) as a, ai}
				<polygon class={`a${ai} p${pi}`} {points} transform={`rotate(${a})`} />
			{/each}
		{/each}
	</g>
	<g id="frontLines" filter="url(#glowblur)">
		{#each anglesArray(3, 0) as a}
			{#each visibleLines as [{ x: x1, y: y1 }, { x: x2, y: y2 }]}
				<line class="visible" {...{ x1, y1, x2, y2 }} transform={`rotate(${a})`} />
			{/each}
		{/each}
	</g>
	{#each Object.entries(ot.lines) as [_, [{ x: x1, y: y1 }, { x: x2, y: y2 }]]}
		<line {...{ x1, y1, x2, y2 }} />
	{/each}
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<text {...{ x, y }}>{i}</text>
	{/each}
	<defs>
		{@html css}
		<style>
			circle {
				stroke: oklch(50% 50% 300);
				stroke-width: 2;
				fill: none;
			}
			line {
				display: none;
				stroke: blue;
				stroke-width: 3;
			}
			line.obscured {
				stroke: oklch(50% 100% 210);
			}
			line.visible {
				stroke: oklch(50% 100% 210);
			}
			polygon {
				fill: oklch(0% 100% 300 / 0.95);
				stroke: oklch(50% 100% 300);
			}
			text {
				display: none;
				font-size: 0.25em;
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
