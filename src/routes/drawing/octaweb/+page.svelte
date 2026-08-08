<svelte:options namespace="svg" />

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { anglesArray, radialPointString } from '@dopplerreflect/geometry';
	const width = 1920;
	const height = 1080;
	const numAngles = 4;
	const angles = anglesArray(numAngles);
	const r = Math.hypot(width / 2, height / 2);
	const d = 10;
	const radii = [...Array(d).keys()].map((k) => (r / d) * k);
	function path(r: number): string {
		const radius = r * Math.tan(Math.PI / numAngles);
		const x = r / Math.cos(Math.PI / numAngles);
		const y = 0;
		return `M${radialPointString(90 + 360 / numAngles / 2, radius, { center: { x, y } })}A${radius} ${radius} 0 0 1 ${radialPointString(270 - 360 / numAngles / 2, radius, { center: { x, y } })}`;
	}
</script>

<DrSvg {...{ width, height }}>
	<defs>
		<g id="ray">
			{#each radii as r}
				<path d={path(r)} />
			{/each}
		</g>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<g stroke="green" fill="none">
		{#each angles as a}
			<use href="#ray" transform={`rotate(${a})`} />
		{/each}
	</g>
</DrSvg>
