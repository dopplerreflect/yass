<svelte:options namespace="svg" />

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { anglesArray, arrayMap, goldenCircles, phi, type Line } from '@dopplerreflect/geometry';
	import { ObjectTracker } from '$lib/object-tracker';
	import { rotateLineAroundOrigin } from '$lib/geometry';
	const width = 1080;
	const height = 1080;

	const angles = anglesArray(3, 0);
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
			else line = input.map((n) => ot.getIntersection(n as number)) as Line;
			return angles.forEach((angle) => ot.add(rotateLineAroundOrigin(line, angle - 0)));
		});
	}
	console.log(ot.intersections);
	console.log(ot.getIntersection(3));

	rotateAndAddLines([
		[0, 1],
		[0, 3],
	]);
	// rotateAndAddLines([
	// 	[50, 53],
	// 	[50, 9],
	// 	[59, 54],
	// 	[199, 169],
	// 	[113, 63],
	// ]);
	console.log(Object.entries(intersections()).length);
</script>

<DrSvg {...{ width, height }}>
	<defs>
		<style>
			.circles {
				fill: none;
				stroke: #404040;
			}
			.lines {
				stroke: #808080;
			}
			.guide {
				fill: yellow;
			}
		</style>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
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
	<g class="guide">
		{#each Object.entries(intersections()) as [k, p]}
			<circle cx={p.x} cy={p.y} r={3} />
			<text x={p.x} y={p.y} font-size="1.5em">{k}</text>
		{/each}
	</g>
</DrSvg>
