<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-09-16 11:39:00.000 -05:00',
		description:
			'Inspired by a fb comment by Danny Burgess on 2026-09-12. https://www.facebook.com/photo.php?fbid=4790876577810772&set=p.4790876577810772&type=3',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { rotateAndAddLines, segmentsToPolygon } from '$lib/geometry';
	import { ObjectTracker } from '$lib/object-tracker';
	import { createZoomState } from '$lib/zoom.svelte';
	import { anglesArray, calculateDistance, radialPoint } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const ot = new ObjectTracker();
	const width = 1080;
	const height = 1080;
	const br = height * 0.32;
	const radii = [Math.hypot(br, br * Math.sqrt(3)), br];
	const angles = anglesArray(6, 0);
	angles.forEach((a) => {
		radii.forEach((r) => ot.add({ r, ...radialPoint(a, br) }));
	});
	const dr = calculateDistance(ot.getIntersectionPoint(2)!, ot.getIntersectionPoint(48)!);
	ot.add({ r: dr, x: 0, y: 0 });
	ot.filter = ['line', 'line'];
	rotateAndAddLines(
		[
			[48, 13],
			[48, 47],
			[48, 41],
			[48, 42],
			[35, 20],
			[35, 29],
			[85, 67],
		],
		angles,
		ot,
	);
	const polygons = [
		[20, 90, 85, 237, 2, 235, 79, 81, 36, 86],
		[48, 7, 35, 84, 13, 107, 85, 106, 20, 152],
	].map((g) => segmentsToPolygon(g, ot));
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="oklch(0% 33% 300)" />
	<g id="rearFaces">
		<use class="rear" href="#polygons" transform="rotate(180)" />
	</g>
	<g id="masked" mask="url(#dr-mask)">
		<g id="circles" filter="url(#glowblur)">
			{#each Object.entries(ot.circles) as [_, { r, x: cx, y: cy }]}
				<circle {...{ r, cx, cy }} />
			{/each}
			<g id="guideLines">
				{#each Object.entries(ot.lines) as [_, [{ x: x1, y: y1 }, { x: x2, y: y2 }]]}
					<line {...{ x1, y1, x2, y2 }} />
				{/each}
			</g>
		</g>
	</g>
	<g id="frontFaces">
		<use class="front" href="#polygons" transform="rotate(0)" />
	</g>
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<text {...{ x, y }}>{i}</text>
	{/each}
	<defs>
		<g id="polygons">
			{#each polygons.slice(0, 2) as points, pi}
				{#each anglesArray(3, 0) as a, ai}
					<polygon class={`a${ai} p${pi}`} {points} transform={`rotate(${a})`} />
				{/each}
			{/each}
		</g>
		<mask id="dr-mask">
			<circle class="mask" r={dr} />
		</mask>
		<style>
			circle,
			line {
				display: block;
				stroke: oklch(100% 100% 90);
				stroke-width: 2;
				fill: none;
			}
			circle {
				display: block;
			}
			#guideLines {
				display: none;
			}
			circle.mask {
				fill: white;
			}
			.front {
				fill: oklch(100% 100% 60 / 0.95);
				stroke: oklch(30% 100% 300);
				stroke-width: 2;
			}
			.rear {
				fill: oklch(0% 100% 300);
				stroke: oklch(30% 100% 300);
			}
			text {
				display: none;
				font-size: 0.5em;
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
