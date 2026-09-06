<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2025-08-09 22:49:23.000 -05:00',
		description: '',
		tags: ['pattern', 'hexagonal'],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	import GoldenHexCirclePattern from '$lib/components/GoldenHexCirclePattern.svelte';
	import themes from './themes';
	const scale = 1;
	const width = 1920 * scale;
	const height = 1080 * scale;
	// const width = (height / Math.sqrt(3)) * 2;
	const hexRadius = height / 6;
	const theme = themes.d;
</script>

<DrSvg {...{ width, height, zoomState }}>
	<defs>
		<filter id="lighting" x={-width / 2} y={-height / 2} {width} {height}>
			<feDiffuseLighting
				in="SourceGraphic"
				surfaceScale={3 * scale}
				diffuseConstant={theme.diffuseConstant * scale}
				lighting-color={theme.lighting}
				result="light"
			>
				<feDistantLight azimuth="-90" elevation="5" />
			</feDiffuseLighting>
			<feComposite
				in="SourceGraphic"
				in2="light"
				operator="arithmetic"
				result="lit"
				k1="0.0"
				k2="1.0"
				k3="1.5"
				k4="0"
			/>
		</filter>
		<mask id="m1">
			<radialGradient id="rg1" cx={0} cy={0} gradientUnits="userSpaceOnUse" r={Math.hypot(width / 2, height / 2)}>
				<stop offset="0%" stop-color="black" />
				<stop offset="38%" stop-color="white" />
			</radialGradient>
			<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="url(#rg1)" />
		</mask>
		<mask id="m2">
			<radialGradient id="rg2" cx={0} cy={0} gradientUnits="userSpaceOnUse" r={Math.hypot(width / 2, height / 2)}>
				<stop offset="0%" stop-color="black" />
				<stop offset="64%" stop-color="white" />
			</radialGradient>
			<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="url(#rg2)" />
		</mask>
		<mask id="m3">
			<radialGradient id="rg3" cx={0} cy={0} gradientUnits="userSpaceOnUse" r={Math.hypot(width / 2, height / 2)}>
				<stop offset="38%" stop-color="black" />
				<stop offset="100%" stop-color="white" />
			</radialGradient>
			<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="url(#rg3)" />
		</mask>
		<GoldenHexCirclePattern id="hp" {...{ hexRadius, theme, scale }} />
		<GoldenHexCirclePattern id="hp2" {...{ scale }} hexRadius={hexRadius / 2} theme={themes.c} />
		<GoldenHexCirclePattern id="hp3" {...{ scale }} hexRadius={hexRadius / 4} theme={themes.f} />
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill={'oklch(25% 100% 300)'} />
	<rect display="block" x={-width / 2} y={-height / 2} {...{ width, height }} fill="url(#hp)" filter="url(#lighting)" />
	<rect
		display="block"
		x={-width / 2}
		y={-height / 2}
		{...{ width, height }}
		fill="url(#hp2)"
		filter="url(#lighting)"
		mask="url(#m2)"
	/>
	<rect
		display="block"
		x={-width / 2}
		y={-height / 2}
		{...{ width, height }}
		fill="url(#hp3)"
		filter="url(#lighting)"
		mask="url(#m3)"
	/>
</DrSvg>
