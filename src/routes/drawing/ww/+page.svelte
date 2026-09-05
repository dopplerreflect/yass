<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-09-05 17:33:41.000 -05:00',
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
	import { anglesArray, goldenRadii, phi, PHI, radialPoint, type Line } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const width = 1920;
	const height = 1080;
	const ot = new ObjectTracker();
	const angles = anglesArray(10);
	const R = height * 0.18;
	const radii = goldenRadii(R, 3);
	radii.forEach((r) => angles.forEach((a) => ot.add({ r, ...radialPoint(a, R * PHI) })));
	// add line to fill in two missing tangent intersections
	ot.add([ot.getIntersectionPoint(26), ot.getIntersectionPoint(34)] as Line);
	const [r0, r1, r2] = radii;
	const a10 = `A${r1} ${r1} 0 0 0`;
	const a11 = `A${r1} ${r1} 0 1 1`;
	const a20 = `A${r2} ${r2} 0 0 0`;
	const a21 = `A${r2} ${r2} 0 1 1`;
	const a00 = `A${r0} ${r0} 0 0 0`;
	const a01 = `A${r0} ${r0} 0 0 1`;
	const paths = [
		[
			'M',
			138,
			a11,
			89,
			a20,
			90,
			a11,
			101,
			a20,
			102,
			a11,
			113,
			a20,
			114,
			a11,
			125,
			a20,
			126,
			a11,
			137,
			a20,
			138,
			'M',
			139,
			a21,
			84,
			a10,
			95,
			a21,
			96,
			a10,
			107,
			a21,
			108,
			a10,
			119,
			a21,
			120,
			a10,
			131,
			a21,
			132,
			a10,
			139,
			'Z',
		],
		[
			'M',
			1,
			a01,
			5,
			a01,
			9,
			a01,
			13,
			a01,
			17,
			a01,
			21,
			a01,
			25,
			a01,
			31,
			a01,
			39,
			a01,
			32,
			a01,
			1,
			'M',
			35,
			a00,
			6,
			a00,
			14,
			a00,
			22,
			a00,
			36,
			a00,
			35,
			'Z',
		],
	].map((a) => segmentsToPath(a, ot));
	console.log(paths);
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	{#each paths as d}
		<path class="p" {d} />
	{/each}
	{#each Object.entries(ot.circles) as [_, { r, x: cx, y: cy }]}
		<circle {...{ r, cx, cy }} />
	{/each}
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<text {...{ x, y }}>{i}</text>
	{/each}
	<defs>
		<style>
			path.p {
				fill: oklch(100% 100% 300 / 0.5);
				fill-rule: evenodd;
			}
			circle {
				fill: none;
				stroke: blue;
			}
			text {
				display: gold;
				fill: gold;
				font-weight: bold;
				text-anchor: middle;
				dominant-baseline: middle;
			}
			circle,
			text {
				display: none;
			}
		</style>
	</defs>
</DrSvg>
