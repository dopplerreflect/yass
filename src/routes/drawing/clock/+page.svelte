<svelte:options namespace="svg" />

<script module>
	export const metadata = {
  createdAt: "2026-07-26 11:38:04.000 -05:00",
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	import { ObjectTracker } from '$lib/object-tracker';
	import {
		anglesArray,
		arrayMap,
		goldenCircles,
		phi,
		pointToString,
		radialPoint,
		radialPointString,
		type Circle,
		type Point,
	} from '@dopplerreflect/geometry';
	import { findCentroid } from '@dopplerreflect/geometry';
	import chroma from 'chroma-js';
	const oklch = chroma.oklch;
	const width = 1080;
	const height = 1080;
	const r = height * 0.2325;
	const angles = anglesArray(12);
	const angles60 = anglesArray(60);
	const radii = arrayMap(3, (n) => r * phi ** n);
	const [r0, r1, r2] = radii;
	const tickCircles: Point[] = [r0 * Math.sqrt(3), r0]
		.map((r) => angles60.map((a) => ({ ...radialPoint(a, r) })))
		.flat();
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
		['M', 12, `${a21}`, 526, `${a21}`, 521, `${a00}`, 12, 'Z'],
		['M', 25, `${a11}`, 412, `${a01}`, 43, `${a00}`, 25, 'Z'],
		['M', 412, `${a11}`, 504, `${a11}`, 506, `${a00}`, 43, `${a00}`, 412, 'Z'],
		['M', 43, `${a01}`, 506, `${a11}`, 491, `${a00}`, 43, 'Z'],
		['M', 12, `${a01}`, 521, `${a21}`, 527, `${a21}`, 12, 'Z'],
		['M', 521, `${a01}`, 25, `${a10}`, 54, `${a00}`, 51, `${a21}`, 527, `${a20}`, 521, 'Z'],
		['M', 54, `${a11}`, 25, `${a01}`, 43, `${a00}`, 54, 'Z'],
		['M', 33, `${a11}`, 54, `${a01}`, 43, `${a01}`, 515, `${a11}`, 501, `${a21}`, 33, 'Z'],
		['M', 43, `${a01}`, 491, `${a11}`, 515, `${a00}`, 43, 'Z'],
		['M', 491, `${a01}`, 36, `${a20}`, 40, `${a21}`, 410, `${a00}`, 515, `${a10}`, 491, 'Z'],
		['M', 530, `${a20}`, 527, `${a20}`, 51, `${a10}`, 45, `${a10}`, 352, `${a00}`, 530, 'Z'],
		['M', 45, `${a20}`, 51, `${a20}`, 33, `${a10}`, 27, `${a10}`, 45, 'Z'],
		['M', 51, `${a01}`, 54, `${a10}`, 33, `${a21}`, 51, 'Z'],
		['M', 493, `${a10}`, 501, `${a20}`, 410, `${a01}`, 402, `${a10}`, 493, 'Z'],
		['M', 501, `${a10}`, 515, `${a01}`, 410, `${a21}`, 501, 'Z'],
		['M', 352, `${a11}`, 45, `${a00}`, 359, `${a00}`, 352, 'Z'],
		['M', 359, `${a01}`, 45, `${a11}`, 27, `${a10}`, 505, `${a11}`, 510, `${a00}`, 359, 'Z'],
		['M', 27, `${a11}`, 493, `${a11}`, 505, `${a11}`, 27, 'Z'],
		['M', 505, `${a10}`, 493, `${a11}`, 402, `${a01}`, 414, `${a00}`, 92, `${a11}`, 505, 'Z'],
		['M', 49, `${a01}`, 359, `${a01}`, 510, `${a01}`, 499, `${a01}`, 49, 'Z'],
		['M', 507, `${a01}`, 49, `${a10}`, 499, `${a11}`, 507, 'Z'],
		['M', 499, `${a10}`, 510, `${a01}`, 358, `${a11}`, 499, 'Z'],
		['M', 358, `${a00}`, 510, `${a10}`, 505, `${a10}`, 92, `${a00}`, 89, `${a11}`, 358, 'Z'],
		['M', 47, `${a01}`, 507, `${a10}`, 499, `${a10}`, 358, `${a00}`, 354, `${a20}`, 47, 'Z'],
		['M', 354, `${a00}`, 358, `${a10}`, 89, `${a00}`, 87, `${a20}`, 354, 'Z'],
		['M', 20, `${a01}`, 47, `${a21}`, 354, `${a01}`, 20, 'Z'],
		['M', 20, `${a00}`, 354, `${a21}`, 87, `${a00}`, 20, 'Z'],
	];
	const paths = pathDefs.map((pathDef) => segmentsToPath(pathDef));
	const secondHandPath = segmentsToPath(['M', 43, `${a00}`, 412, `${a01}`, 504, `${a01}`, 506, `${a00}`, 43, 'Z']);
	const minuteHandPath = segmentsToPath([
		'M',
		354,
		`${a00}`,
		359,
		`${a01}`,
		43,
		`${a01}`,
		414,
		`${a00}`,
		87,
		`${a20}`,
		354,
		'Z',
	]);
	const hourHandPath = segmentsToPath(['M', 504, `${a10}`, 502, `${a01}`, 470, `${a01}`, 471, `${a10}`, 504, 'Z']);
	const pathRadii = paths.map((p) => Math.hypot(p.centroid.x, p.centroid.y));
	const maxRadius = Math.max(...pathRadii);
	const minRadius = Math.min(...pathRadii);
	const hueFactor = 330 / maxRadius;
	const lightFactor = 0.85 / (maxRadius - minRadius);
	const clockMechanism = `
		window.addEventListener('DOMContentLoaded', () => {
			const d = document,
				mh = d.getElementById('m'),
				sh = d.getElementById('s'),
				dh = d.getElementById('d'),
				hh = d.getElementById('h'),
				z = (n) => {
					return n.toString().length === 1 ? "0" + n.toString() : n;
				},
				updateClock = () => {
					const d = new Date(),
						[ms, s, m, h] = [d.getMilliseconds(), d.getSeconds(), d.getMinutes(), d.getHours()];
					console.log(m);
					try {
						sh.style.transform = "rotate(" + (6 * s + 0.006 * ms) + "deg)"
						mh.style.transform = "rotate(" + (6 * m + 0.1 * s) + "deg)";
						hh.style.transform = "rotate(" + (30 * (h % 12) + 0.5 * m) + "deg)";
						dh.innerHTML = z(h) + ":" + z(m) + ":" + z(s);
					} catch {
						(e) => console.log(e);
					}

					let i = requestAnimationFrame(updateClock);
				},
				handleVisibilityChange = () => {
					switch (d.visibilityState) {
						case 'visible':
							i = setInterval(updateClock, 1000);
							break;
						case 'hidden':
							clearInterval(i);
							break;
						default:
							break;
					}
				};
			let i = requestAnimationFrame(updateClock);
			d.addEventListener('visibilitychange', handleVisibilityChange);
		});
		`;
</script>

<DrSvg {...{ width, height, zoomState }}>
	<svelte:element this={"script"} type="text/javascript">
		{@html clockMechanism}
	</svelte:element>
	<defs>
		<filter id="shrink">
			<feMorphology operator="erode" radius="1" />
		</filter>
		<filter id="lighting" x="-20%" y="-20%" width="140%" height="140%">
			<feMorphology in="SourceAlpha" operator="erode" radius={0}></feMorphology>
			<feGaussianBlur stdDeviation={4} result="blur" />
			<feDiffuseLighting in="blur" surfaceScale={2} diffuseConstant="1.5" lighting-color="white" result="light">
				<feDistantLight azimuth="-90" elevation="10" />
			</feDiffuseLighting>
			<feComposite in="SourceGraphic" in2="light" operator="arithmetic" k1="0" k2="1" k3="0.75" k4="0" />
		</filter>
		{#each paths as { path: d }, i}
			<path id={`path-${i}`} {d} />
		{/each}
		<mask id={`path-mask`}>
			{#each Object.entries(ot.circles) as [_, { x, y, r }]}
				<circle cx={x} cy={y} {r} fill="white" />
			{/each}
		</mask>
		<g id="paths">
			{#each paths as { radius }, i}
				<use
					href={`#path-${i}`}
					fill={[34, 35, 36, 38, 40].includes(i)
						? oklch(1, 0.37, 90).hex()
						: i === 22
							? oklch(1, 0.37, 150).hex()
							: [6, 7, 8, 9, 10, 11, 13, 14, 16, 17, 18, 21, 23, 32].includes(i)
								? oklch(
										1 - lightFactor * (radius - minRadius) * 0.9,
										0.185,
										30 + hueFactor * (radius - minRadius),
									).hex()
								: oklch(0.9 - lightFactor * (radius - minRadius), 0.37, 30 + hueFactor * (radius - minRadius)).hex()}
					filter="url(#shrink)"
				/>
			{/each}
		</g>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<g class="paths" filter="url(#lighting)" mask="url(#path-mask)">
		{#each angles as a}
			<use href="#paths" transform={`rotate(${a})`} />
		{/each}
	</g>
	<g class="circles">
		{#each Object.entries(ot.circles) as [_, { x, y, r }]}
			<circle cx={x} cy={y} {r} stroke={oklch(0.2, 0.37, 300).hex()} fill="none" />
		{/each}
	</g>
	<g class="guide">
		{#each Object.entries(ot.intersections) as [i, { x, y }]}
			<circle cx={x} cy={y} r={3} fill="none" />
			<text {...{ x, y }} fill="yellow" font-size="0.125em">{i}</text>
		{/each}
	</g>
	<text id="d" x={-width / 2} y={height / 2} font-size="3em" fill="yellow">dh</text>
	<g class="clock" stroke="black" transform-origin="0 0">
		{#each tickCircles as c, i}
			<circle cx={c.x} cy={c.y} r={i % 5 === 0 ? r2 * phi ** 3 : r2 * phi ** 7} fill="white" fill-opacity="0.75" />
			{#if i % 5 === 0}
				<text
					x={c.x}
					y={c.y + 3}
					stroke="none"
					font-size={r2 * phi ** 2}
					font-weight="bold"
					dominant-baseline="middle"
					alignment-baseline="ideographic"
					text-anchor="middle">{i >= 60 ? i - 60 : i / 5}</text
				>
			{/if}
		{/each}
		<path id="s" d={secondHandPath.path} stroke="white" fill="#00000080" stroke-width="1" />
		<path id="m" d={minuteHandPath.path} stroke="white" fill="#00000080" stroke-width="1" />
		<path id="h" d={hourHandPath.path} stroke="white" fill="#00000080" stroke-width="1" />
	</g>
</DrSvg>
