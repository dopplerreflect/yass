<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-09-01 15:41:48.000 -05:00',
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
	import { goldenRadii, PHI } from '@dopplerreflect/geometry';
	const zoomState = createZoomState();
	const ot = new ObjectTracker();
	const width = 1920;
	const height = 1080;
	const r = height * 0.45 * PHI;
	const radii = goldenRadii(r, 7);
	radii.slice(1, 6).forEach((r) => {
		ot.add({ r, y: 0, x: r - radii[3] });
		ot.add({ r, y: 0, x: -r + radii[3] });
	});
	radii.slice(2, 6).forEach((r) => {
		ot.add({ r, y: 0, x: -r - radii[3] });
		ot.add({ r, y: 0, x: r + radii[3] });
	});
	ot.add([
		{ x: -width / 2, y: 0 },
		{ x: width / 2, y: 0 },
	]);
	function A(radiiIndex: number, largeArc: 0 | 1, sweep: 0 | 1): string {
		return `A${radii[radiiIndex]} ${radii[radiiIndex]} 0 ${largeArc} ${sweep}`;
	}
	const paths = [
		[
			'M',
			1,
			A(1, 1, 1),
			0,
			A(1, 1, 1),
			1,
			A(1, 0, 0),
			3,
			A(2, 0, 0),
			19,
			A(2, 1, 0),
			20,
			A(2, 0, 0),
			4,
			A(1, 0, 0),
			0,
			A(1, 0, 0),
			5,
			A(2, 0, 0),
			16,
			A(2, 1, 0),
			17,
			A(2, 0, 0),
			6,
			A(1, 0, 0),
			1,
			'Z',
		],
		[
			'M',
			1,
			A(1, 0, 0),
			3,
			A(2, 0, 0),
			19,
			A(2, 1, 0),
			20,
			A(2, 0, 0),
			4,
			A(1, 0, 0),
			0,
			A(1, 0, 0),
			5,
			A(2, 0, 0),
			16,
			A(2, 1, 0),
			17,
			A(2, 0, 0),
			6,
			A(1, 0, 0),
			1,
			'M',
			8,
			A(2, 0, 0),
			3,
			A(1, 0, 0),
			10,
			A(2, 0, 0),
			19,
			A(2, 0, 0),
			23,
			A(3, 1, 0),
			24,
			A(2, 0, 0),
			20,
			A(2, 0, 0),
			10,
			A(1, 0, 0),
			4,
			A(2, 0, 0),
			7,
			A(2, 0, 0),
			5,
			A(1, 0, 0),
			9,
			A(2, 0, 0),
			16,
			A(2, 0, 0),
			21,
			A(3, 1, 0),
			22,
			A(2, 0, 0),
			17,
			A(2, 0, 0),
			9,
			A(1, 0, 0),
			6,
			A(2, 0, 0),
			8,
			'Z',
		],
		[
			'M',
			21,
			A(3, 1, 0),
			22,
			A(2, 0, 0),
			17,
			A(2, 0, 0),
			16,
			A(2, 0, 0),
			22,
			A(3, 0, 0),
			21,
			'M',
			8,
			A(2, 0, 0),
			3,
			A(1, 0, 0),
			4,
			A(2, 0, 0),
			7,
			A(2, 0, 0),
			5,
			A(1, 0, 0),
			6,
			A(2, 0, 0),
			8,
			'Z',
			A(2, 0, 0),
			7,
			A(2, 0, 0),
			8,
			'M',
			23,
			A(3, 1, 0),
			24,
			A(2, 0, 0),
			20,
			A(2, 0, 0),
			19,
			A(2, 0, 0),
			24,
			A(3, 0, 0),
			23,
			'Z',
		],
		[
			'M',
			9,
			A(3, 0, 0),
			21,
			A(2, 0, 0),
			22,
			A(3, 0, 0),
			9,
			A(4, 0, 0),
			25,
			A(4, 0, 0),
			9,
			A(2, 0, 0),
			8,
			A(2, 0, 0),
			7,
			A(2, 0, 0),
			9,
			A(3, 0, 0),
			10,
			A(3, 0, 0),
			9,
			'M',
			10,
			A(3, 0, 0),
			23,
			A(2, 0, 0),
			24,
			A(3, 0, 0),
			10,
			A(4, 0, 0),
			26,
			A(4, 0, 0),
			10,
			'Z',
		],
		[
			'M',
			9,
			A(4, 0, 0),
			25,
			A(4, 0, 0),
			9,
			A(5, 0, 0),
			29,
			A(5, 0, 0),
			9,
			A(3, 0, 0),
			10,
			A(3, 0, 0),
			9,
			A(4, 0, 0),
			11,
			A(4, 1, 0),
			12,
			A(4, 0, 0),
			9,
			'M',
			10,
			A(4, 0, 0),
			26,
			A(4, 0, 0),
			10,
			A(5, 0, 0),
			30,
			A(5, 0, 0),
			10,
			'Z',
		],
		[
			'M',
			9,
			A(5, 0, 0),
			29,
			A(5, 0, 0),
			9,
			A(4, 0, 0),
			11,
			A(4, 0, 1),
			12,
			A(4, 0, 0),
			9,
			A(5, 0, 0),
			13,
			A(5, 0, 0),
			9,
			'M',
			10,
			A(5, 0, 0),
			30,
			A(5, 0, 0),
			10,
			A(4, 0, 0),
			12,
			A(4, 0, 1),
			11,
			A(4, 0, 0),
			10,
			A(5, 0, 0),
			14,
			A(5, 0, 0),
			10,
			'Z',
		],
		[
			'M',
			9,
			A(5, 0, 0),
			13,
			A(5, 0, 0),
			9,
			'M',
			11,
			A(4, 0, 0),
			12,
			A(4, 0, 0),
			11,
			'M',
			14,
			A(5, 0, 0),
			10,
			A(5, 0, 0),
			14,
			'Z',
		],
	].map((a) => segmentsToPath(a, ot));
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	{#each paths as d, i}
		<path
			class="p"
			{d}
			fill={`oklch(${10 + (90 / paths.length) * i}% ${50 + (50 / paths.length) * i}% ${0 + (120 / paths.length) * i})`}
			fill-rule="evenodd"
			filter={`url(#filter-${i})`}
		/>
	{/each}
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<text {...{ x, y }}>{i}</text>
	{/each}
	<defs>
		{#each paths as _, i}
			<filter id={`filter-${i}`}>
				<feGaussianBlur in="SourceAlpha" stdDeviation={13} />
				<feOffset dy={5} result="shadow" />
				<feGaussianBlur in="SourceAlpha" stdDeviation={3} />
				<feOffset dy={-2} />
				<feColorMatrix
					result="glow"
					values="
				0 0 0 0 1
				0 0 0 0 1
				0 0 0 0 0.75
				0 0 0 1 0
			"
				/>
				<feTurbulence
					baseFrequency={`0.5 0.0005`}
					seed={i + 1}
					type="fractalNoise"
					numOctaves={2}
					result="turbulence"
				/>
				<feColorMatrix
					values="
					0.75 0 0 0 0
					0.15 0 0.15 0 0
					0.15 0.15 0 0 0
					0 0 0 1 0
				"
				/>
				<feComposite in2="SourceGraphic" operator="in" result="grain" />
				<feMerge>
					<feMergeNode in="shadow" />
					<feMergeNode in="glow" />
					<feMergeNode in="SourceGraphic" />
					<feMergeNode in="grain" />
				</feMerge>
			</filter>
		{/each}
		<style>
			text {
				display: none;
				fill: gold;
				font-weight: bold;
				text-anchor: middle;
				dominant-baseline: middle;
			}
		</style>
	</defs>
</DrSvg>
