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
		<GoldenHexCirclePattern id="hp" {...{ hexRadius, theme, scale }} />
		<filter id="lighting" x={-width / 2} y={-height / 2} {width} {height}>
			<feDiffuseLighting
				in="SourceGraphic"
				surfaceScale={2 * scale}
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
				k1="1.0"
				k2="1.0"
				k3="1.0"
				k4="0"
			/>
		</filter>
		<filter id="glowshadow">
			<feMorphology operator="dilate" radius={10 * scale} />
			<feGaussianBlur stdDeviation={15 * scale} />
			<feColorMatrix
				values="
				1 0 0 0.2 1.0
				0 1 0 0.0 1.0
				0 0 1 1.0 1.0
				0 0 0 1.0 0
				"
				result="glow"
			/>
			<feMorphology in="SourceAlpha" operator="dilate" radius={1 * scale} />
			<feGaussianBlur stdDeviation={10 * scale} />
			<feOffset dy={20 * scale} result="shadow" />
			<feMerge>
				<feMergeNode in="shadow" />
				<feMergeNode in="glow" />
			</feMerge>
		</filter>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill={'white'} />
	<rect display="block" x={-width / 2} y={-height / 2} {...{ width, height }} fill="url(#hp)" filter="url(#lighting)" />
	<mask id="hp-paths-mask">
		<circle r={hexRadius * Math.sqrt(3)} fill="white" />
	</mask>
	<use display="none" href="#hp-paths" filter="url(#glowshadow)" />
	<use display="none" href="#hp-paths" mask="url(#hp-paths-mask)" filter="url(#lighting)" />
	<use display="none" href="#hp-g0" />
	<use display="none" href="#hp-g1" />
	<use display="none" href="#hp-g2" />
	<use display="none" href="#hp-guide" />
</DrSvg>
