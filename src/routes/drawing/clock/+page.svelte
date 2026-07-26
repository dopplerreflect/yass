<svelte:options namespace="svg" />

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { ObjectTracker } from '$lib/object-tracker';
	import { anglesArray, arrayMap, goldenCircles, phi } from '@dopplerreflect/geometry';
	const width = 1080;
	const height = 1080;
	const r = height * 0.2325;
	const angles = anglesArray(12);
	const radii = arrayMap(3, (n) => r * phi ** n);
	const ot = new ObjectTracker();
	goldenCircles(radii, angles).forEach((circle) => ot.add(circle));
</script>

<DrSvg {...{ width, height }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	{#each Object.entries(ot.circles) as [_, { x, y, r }]}
		<circle cx={x} cy={y} {r} stroke="#808080" fill="none" />
	{/each}
	{#each Object.entries(ot.intersections) as [i, { x, y }]}
		<circle cx={x} cy={y} r={3} fill="none" />
		<text {...{ x, y }} fill="yellow">{i}</text>
	{/each}
</DrSvg>
