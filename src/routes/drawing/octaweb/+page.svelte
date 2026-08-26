<svelte:options namespace="svg" />

<script module>
	export const metadata = {
  createdAt: "2026-08-07 23:12:55.000 -05:00",
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import chroma from 'chroma-js';
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	import { anglesArray, pointToString, radialPoint, radialPointString } from '@dopplerreflect/geometry';
	const width = 1920;
	const height = 1080;
	const hue = 90;
	const numAngles = 10;
	const numberOfRings = 50;
	const angles = anglesArray(numAngles);
	const outerRadius = Math.hypot(width / 2, height / 2);
	const distanceBetweenRings = outerRadius / numberOfRings;
	const numAnglesRadian = Math.PI / numAngles;
	const tan = Math.tan(numAnglesRadian);
	const cos = Math.cos(numAnglesRadian);
	const halfAngle = 360 / numAngles / 2;
	const paths: string[] = [];
	let pathSegments: string[] = [];
	let even = true;
	for (let ringRadius = distanceBetweenRings; ringRadius <= outerRadius; ringRadius += distanceBetweenRings) {
		const spiralRadius = ringRadius * tan;
		for (let i = 0; i < numAngles; i++) {
			const angle = angles[i];
			const center = radialPoint(angle, ringRadius / cos);
			const spiralJoinPoint = radialPoint(angle + 90 + halfAngle, spiralRadius, { center });
			i === 0 && pathSegments.push(`M${radialPointString(angle - 90 - halfAngle, spiralRadius, { center })}`);
			pathSegments.push(`A${spiralRadius} ${spiralRadius} 0 0 0 ${pointToString(spiralJoinPoint)}`);
		}
		even = !even;
		if (even) {
			paths.push(pathSegments.join(' '));
			pathSegments = [];
		}
	}
</script>

<DrSvg {...{ width, height, zoomState }}>
	<defs>
		<radialGradient id="rg" r={outerRadius} gradientUnits="userSpaceOnUse" cx={0} cy={0}>
			<stop offset="0" stop-color={chroma.oklch(0.5, 0.37, hue).hex()} />
			<stop offset="1" stop-color={chroma.oklch(0, 0, hue).hex()} />
		</radialGradient>
		<filter id="f" x={-width / 2} y={-height / 2} {...{ width, height }}>
			<feMorphology in="SourceGraphic" operator="erode" radius={3} />
			<feGaussianBlur stdDeviation={5} />
			<feColorMatrix
				values="
					0.5 1.5 0 0 +0.5
					0 0.5 1.5 0 +0.5
					1.5 0 0.5 0 +0.5
					0 0 0 1 0
				"
			/>
			<feMerge>
				<feMergeNode in="SourceGraphic" />
				<feMergeNode />
			</feMerge>
		</filter>
		<filter id="glow">
			<feMorphology operator="dilate" radius={1} />
			<feGaussianBlur stdDeviation={3} />
			<feMerge>
				<feMergeNode />
				<feMergeNode in="SourceGraphic" />
			</feMerge>
		</filter>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill={chroma.oklch(0, 0.175, hue).hex()} />
	{#each paths as d, i}
		<path
			{d}
			fill="none"
			stroke={chroma.oklch(1 - (0.5 / paths.length) * i, 0.37, 240 + (300 / paths.length) * i).hex()}
			filter="url(#glow)"
		/>
		<path
			{d}
			fill={chroma.oklch(0.75 - (0.75 / paths.length) * i, 0.37, 0 + 60 + (300 / paths.length) * i).hex()}
			fill-rule="evenodd"
			filter="url(#f)"
		/>
	{/each}
</DrSvg>
