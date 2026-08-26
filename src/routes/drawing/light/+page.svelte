<svelte:options namespace="svg" />

<script module>
	export const metadata = {
  createdAt: "2026-08-02 22:24:23.000 -05:00",
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	import { anglesArray, arrayMap, goldenCircles, phi } from '@dopplerreflect/geometry';
	import AlphaGradientTrianglePattern from '$lib/components/AlphaGradientTrianglePattern.svelte';
	import chroma from 'chroma-js';
	const oklch = chroma.oklch;
	const width = 1920;
	const height = 1080;
	const r = height * 0.24;
	const angles = anglesArray(6);
	const radii = arrayMap(4, (n) => r * phi ** n);
	const circles = goldenCircles(radii, angles);
</script>

<DrSvg {...{ width, height, zoomState }}>
	<defs>
		<AlphaGradientTrianglePattern id="agtp" size={radii[0]} stopColor={oklch(0.2, 0.37, 240).hex()} />
		<filter id="light" x="-20%" y="-20%" width="140%" height="140%">
			<feMorphology in="SourceAlpha" operator="dilate" radius={Math.round(radii[3] * phi ** 3)} result="grow" />
			<feGaussianBlur in="grow" stdDeviation={Math.round(radii[3] * phi ** 3)} result="heightMap" />
			<feSpecularLighting
				in="heightMap"
				surfaceScale="6"
				specularConstant="1"
				specularExponent="60"
				lighting-color={oklch(0.5, 0.37, 240).hex()}
				result="rawLight"
			>
				<fePointLight x={0} y={0} z={height * 0.5} />
			</feSpecularLighting>
			<feComposite in="all" in2="heightMap" operator="in" result="sharpLight" />
			<feComposite in="SourceGraphic" in2="sharpLight" operator="arithmetic" k1="1" k2="0.5" k3="1" k4="0" />
		</filter>
		<filter id="light2" x="-20%" y="-20%" width="140%" height="140%">
			<feDiffuseLighting
				in="SourceGraphic"
				surfaceScale="6"
				diffuseConstant="1"
				lighting-color={oklch(0.1, 0.37, 300).hex()}
				result="rawLight"
			>
				<feDistantLight azimuth={-90} elevation={20} />
			</feDiffuseLighting>
			<feComposite in="SourceGraphic" in2="rawLight" operator="arithmetic" k1="1" k2="0.2" k3="0.8" k4="0" />
		</filter>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill={oklch(0.0, 0.175, 240).hex()} />
	<rect display="block" x={-width / 2} y={-height / 2} {...{ width, height }} fill="url(#agtp)" filter="url(#light2)" />
	<g display="block" stroke={oklch(0.5, 0.37, 300).hex()} stroke-width={3} fill="none" filter="url(#light)">
		{#each circles.slice(4, 30) as { x: cx, y: cy, r }}
			<circle {...{ cx, cy, r }} filter="url(#light)" />
		{/each}
	</g>
</DrSvg>
