<svelte:options namespace="svg" />

<script module>
	export const metadata = {
  createdAt: "2026-07-23 23:39:54.000 -05:00",
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	import {
		anglesArray,
		arrayMap,
		goldenCircles,
		phi,
		pointToString,
		type Line,
		type Point,
	} from '@dopplerreflect/geometry';
	import { ObjectTracker } from '$lib/object-tracker';
	import { rotateLineAroundOrigin } from '$lib/geometry';
	import chroma from 'chroma-js';
	const oklch = chroma.oklch;
	const width = 1080;
	const height = 1080;
	const hue = 90;

	const angles = anglesArray(10, 0);
	const radii = arrayMap(1, (n) => height * 0.25 * phi ** n);
	const ot = new ObjectTracker();
	goldenCircles(radii, angles).forEach((c) => ot.add(c));
	const intersections = () => ot.intersections;
	const lines = () => ot.lines;
	const circles = () => ot.circles;

	type PseudoLine = [number, number];

	function rotateAndAddLines(lines: (Line | PseudoLine)[]) {
		lines.forEach((input) => {
			let line: Line | null = null;
			if (typeof input[0] === 'object' && typeof input[1] === 'object') line = input as Line;
			// else line = input.map((n) => intersections()[`p${n}`]) as Line;
			else line = input.map((n) => ot.getIntersectionPoint(n as number)) as Line;
			return angles.forEach((angle) => ot.add(rotateLineAroundOrigin(line, angle - 0)));
		});
	}
	rotateAndAddLines([
		[50, 53],
		[59, 54],
	]);
	rotateAndAddLines([
		[50, 9],
		[171, 97],
		[168, 131],
	]);
	ot.filter = ['line', 'line'];
	console.log(Object.entries(intersections()).length);
	type PathSegments = (string | number)[];
	function segmentsToPath(segments: PathSegments) {
		return segments
			.map((s) => (typeof s === 'string' ? s : pointToString(ot.getIntersectionPoint(s) as Point)))
			.join(' ');
	}

	const path1 = segmentsToPath([
		'M',
		33,
		141,
		40,
		144,
		147,
		180,
		25,
		177,
		26,
		32,
		'Z',
		'M',
		40,
		41,
		200,
		'Z',
		'M',
		204,
		171,
		333,
		537,
		'Z',
		'M',
		300,
		492,
		119,
		122,
		'Z',
		'M',
		25,
		116,
		20,
		'Z',
	]);
	const path2 = segmentsToPath([
		'M',
		171,
		330,
		110,
		240,
		97,
		270,
		122,
		300,
		147,
		333,
		'Z',
		'M',
		40,
		204,
		537,
		144,
		'Z',
		'M',
		59,
		105,
		534,
		168,
		'Z',
		'M',
		54,
		131,
		408,
		189,
		'Z',
		'M',
		13,
		155,
		450,
		93,
		'Z',
		'M',
		25,
		180,
		492,
		119,
		'Z',
	]);
</script>

<DrSvg {...{ width, height, zoomState }}>
	<defs>
		<style>
			.circles {
				fill: none;
				stroke: white;
			}
			.lines {
				stroke: white;
			}
			.dodeca {
				opacity: 0.85;
			}
			.guide {
				fill: none;
			}
		</style>
		<path id="path1" d={path1} />
		<path id="path2" d={path2} />
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill={oklch(0.1, 0.37, 300).hex()} />
	<g class="circles">
		{#each circles() as c}
			<circle cx={c.x} cy={c.y} r={c.r} />
		{/each}
	</g>
	<g class="lines">
		{#each lines() as l}
			<line x1={l[0].x} y1={l[0].y} x2={l[1].x} y2={l[1].y} />
		{/each}
	</g>
	<g class="dodeca">
		<use href="#path1" fill={oklch(1.0, 0.37, hue).darken(1.0).hex()} />
		<use href="#path1" fill={oklch(1.0, 0.37, hue).darken(0).hex()} transform="rotate(72)" />
		<use href="#path1" fill={oklch(1.0, 0.37, hue).darken(0.5).hex()} transform="rotate(144)" />
		<use href="#path1" fill={oklch(1.0, 0.37, hue).darken(2.5).hex()} transform="rotate(216)" />
		<use href="#path1" fill={oklch(1.0, 0.37, hue).darken(2.0).hex()} transform="rotate(288)" />
		<use href="#path2" fill={oklch(1.0, 0.37, hue).darken(1.5).hex()} />
	</g>
	<g class="guide">
		{#each Object.entries(intersections()) as [k, p]}
			<circle cx={p.x} cy={p.y} r={3} />
			<text x={p.x} y={p.y} font-size="1.0em">{k}</text>
		{/each}
	</g>
</DrSvg>
