<svelte:options namespace="svg" />

<script lang="ts">
	import chroma from 'chroma-js';
	import DrSvg from '$lib/components/DrSvg.svelte';
	import {
		anglesArray,
		pointToString,
		radialPoint,
		radialPointString,
		type Circle,
		type Line,
		type Point,
	} from '@dopplerreflect/geometry';
	const width = 1920;
	const height = 1080;
	const hue = 300;
	const numAngles = 10;
	const numberOfRings = 100;
	const angles = anglesArray(numAngles);
	const outerRadius = Math.hypot(width / 2, height / 2);
	const distanceBetweenRings = outerRadius / numberOfRings;
	const linePaths = angles.map((a) => `M0 0 ${radialPointString(a, outerRadius)}`);
	const numAnglesRadian = Math.PI / numAngles;
	const circles: Circle[] = [];
	const centerPoints: Point[] = [];
	const spiralJoinPoints: Point[] = [];
	const centerToSpiralLines: Line[] = [];
	const pathSegments: string[] = [];
	for (let ringRadius = distanceBetweenRings; ringRadius <= outerRadius; ringRadius += distanceBetweenRings) {
		circles.push({ x: 0, y: 0, r: ringRadius });
		const spiralRadius = ringRadius * Math.tan(numAnglesRadian);
		for (let i = 0; i < numAngles; i++) {
			const angle = angles[i];
			const center = radialPoint(angle, ringRadius / Math.cos(numAnglesRadian));
			const spiralJoinPoint = radialPoint(angle + 90 + 360 / numAngles / 2, spiralRadius, { center });
			centerToSpiralLines.push([center, spiralJoinPoint]);
			centerToSpiralLines.push([center, radialPoint(angle - 90 - 360 / numAngles / 2, spiralRadius, { center })]);
			i === 0 && pathSegments.push(`M${radialPointString(angle - 90 - 360 / numAngles / 2, spiralRadius, { center })}`);
			pathSegments.push(`A${spiralRadius} ${spiralRadius} 0 0 0 ${pointToString(spiralJoinPoint)}`);
			centerPoints.push(center);
			spiralJoinPoints.push(spiralJoinPoint);
		}
	}
</script>

<DrSvg {...{ width, height }}>
	<defs>
		<radialGradient id="rg" r={outerRadius} gradientUnits="userSpaceOnUse" cx={0} cy={0}>
			<stop offset="0" stop-color={chroma.oklch(0.5, 0.37, hue).hex()} />
			<stop offset="1" stop-color={chroma.oklch(0, 0, hue).hex()} />
		</radialGradient>
		<filter id="f" x={-width / 2} y={-height / 2} {...{ width, height }}>
			<feMorphology in="SourceGraphic" operator="erode" radius={2} />
			<feGaussianBlur stdDeviation={3} />
			<feColorMatrix
				values="
					0 1 0 0 0
					0 0 1 0 0
					1 0 0 0 0
					0 0 0 1 0
				"
			/>
			<feMerge>
				<feMergeNode in="SourceGraphic" />
				<feMergeNode />
			</feMerge>
		</filter>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill={chroma.oklch(0, 0.37, hue).hex()} />
	<g id="guide" display="none">
		<g id="lines">
			{#each linePaths as d}
				<path {d} stroke="#880000" fill="none" />
				<path {d} stroke="#884400" fill="none" transform={`rotate(${360 / numAngles / 2})`} />
			{/each}
		</g>
		<g id="circles">
			{#each circles as { x: cx, y: cy, r }}
				<circle {...{ cx, cy, r }} stroke="#4000c0" fill="none" />
			{/each}
		</g>
		<g id="points">
			{#each centerPoints as p}
				<circle cx={p.x} cy={p.y} r={2} fill="#888800" />
			{/each}
		</g>
		<g id="spiralJointPoints">
			{#each spiralJoinPoints as p}
				<circle cx={p.x} cy={p.y} r={2} fill="#884400" />
			{/each}
		</g>
		<g id="spiralJoinPointLines">
			{#each centerToSpiralLines as [{ x: x1, y: y1 }, { x: x2, y: y2 }]}
				<line {...{ x1, y1, x2, y2 }} stroke="#2000a0" />
			{/each}
		</g>
	</g>
	<path
		d={pathSegments.join(' ')}
		stroke={chroma.oklch(0.9, 0.37, hue).hex()}
		fill="url(#rg)"
		fill-rule="evenodd"
		filter="url(#f)"
	/>
</DrSvg>
