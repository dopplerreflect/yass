<svelte:options namespace="svg" />

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { ObjectTracker } from '$lib/object-tracker';
	import { anglesArray, arrayMap, goldenCircles, phi, pointToString, type Point } from '@dopplerreflect/geometry';
	import { findCentroid } from '@dopplerreflect/geometry';
	import chroma from 'chroma-js';
	const oklch = chroma.oklch;
	const width = 1080;
	const height = 1080;
	const r = height * 0.2325;
	const angles = anglesArray(12);
	const radii = arrayMap(3, (n) => r * phi ** n);
	const [r0, r1, r2] = radii;
	const ot = new ObjectTracker();
	goldenCircles(radii, angles).forEach((circle) => ot.add(circle));
	const a = (radius: number, bits: string) => `A${radius} ${radius} ${bits}`;
	type PathSegments = (string | number)[];
	function segmentsToPath(segments: PathSegments) {
		const boundingCoordsAll = segments.filter((e) => typeof e === 'number').map((n) => ot.getIntersectionPoint(n)!);
		const boundingCoords = boundingCoordsAll.slice(0, boundingCoordsAll.length - 1);
		const centroid = findCentroid(boundingCoords);
		const radius = Math.hypot(centroid.x, centroid.y);
		const path = segments
			.map((s) => (typeof s === 'string' ? s : pointToString(ot.getIntersectionPoint(s) as Point)))
			.join(' ');

		return { path, centroid, radius };
	}
	const a00 = a(r0, '0 0 0');
	const a01 = a(r0, '0 0 1');
	const a10 = a(r1, '0 0 0');
	const a11 = a(r1, '0 0 1');
	const a20 = a(r2, '0 0 0');
	const a21 = a(r2, '0 0 1');

	const pathDefs = [
		['M', 467, `${a01}`, 21, `${a00}`, 470, `${a00}`, 467, 'Z'],
		['M', 470, `${a01}`, 21, `${a01}`, 48, `${a00}`, 55, `${a10}`, 32, `${a10}`, 468, `${a00}`, 470, 'Z'],
		['M', 23, `${a01}`, 470, `${a01}`, 468, `${a10}`, 23, 'Z'],
		['M', 502, `${a01}`, 23, `${a11}`, 468, `${a01}`, 471, `${a10}`, 34, `${a20}`, 500, `${a10}`, 502, 'Z'],
		['M', 468, `${a11}`, 32, `${a10}`, 471, `${a00}`, 468, 'Z'],
		['M', 498, `${a11}`, 23, `${a00}`, 502, `${a10}`, 498, 'Z'],
		['M', 407, `${a11}`, 498, `${a11}`, 502, `${a00}`, 411, `${a00}`, 407, 'Z'],
		['M', 411, `${a01}`, 502, `${a11}`, 500, `${a20}`, 409, `${a00}`, 411, 'Z'],
		['M', 34, `${a11}`, 471, `${a01}`, 475, `${a00}`, 52, `${a20}`, 34, 'Z'],
		['M', 528, `${a01}`, 411, `${a01}`, 409, `${a20}`, 526, `${a20}`, 528, 'Z'],
		['M', 526, `${a21}`, 409, `${a01}`, 412, `${a10}`, 25, `${a00}`, 521, `${a20}`, 526, 'Z'],
		['M', 409, `${a21}`, 500, `${a11}`, 504, `${a10}`, 412, `${a00}`, 409, 'Z'],
		['M', 500, `${a21}`, 34, `${a10}`, 504, `${a10}`, 500, 'Z'],
		['M', 504, `${a11}`, 34, `${a21}`, 52, `${a00}`, 506, `${a10}`, 504, 'Z'],
		['M', 506, `${a01}`, 52, `${a21}`, 41, `${a20}`, 36, `${a00}`, 491, `${a10}`, 506, 'Z'],
	];
	const paths = pathDefs.map((pathDef) => segmentsToPath(pathDef));
	const maxRadius = Math.max(...paths.map((p) => Math.hypot(p.centroid.x, p.centroid.y)));
	const hueFactor = maxRadius / 360;
</script>

<DrSvg {...{ width, height }}>
	<defs>
		<filter id="shrink">
			<feMorphology operator="erode" radius="1" />
		</filter>
		<g id="paths">
			{#each paths as { path: d, centroid: c, radius }}
				<path {d} fill={oklch(1, 0.37, hueFactor * radius).hex()} filter="url(#shrink)" />
				<circle cx={c.x} cy={c.y} r={3} fill="none" />
			{/each}
		</g>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	{#each angles as a}
		<use href="#paths" transform={`rotate(${a})`} />
	{/each}
	{#each Object.entries(ot.circles) as [_, { x, y, r }]}
		<circle cx={x} cy={y} {r} stroke="#402040" fill="none" />
	{/each}
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<circle cx={x} cy={y} r={3} fill="none" />
		<text {...{ x, y }} fill="yellow" font-size="0.25em">{i}</text>
	{/each}
</DrSvg>
