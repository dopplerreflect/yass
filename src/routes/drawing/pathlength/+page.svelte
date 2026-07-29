<svelte:options namespace="svg" />

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { anglesArray, goldenCircles, radialPointString, type Circle } from '@dopplerreflect/geometry';
	import { onMount } from 'svelte';
	const width = 1920;
	const height = 1080;

	const angles = anglesArray(6, 0);
	const r0 = height * 0.24;

	const svgNamespace = 'http://www.w3.org/2000/svg';

	let _path: SVGPathElement;
	let gElement: SVGGElement;

	type Path = {
		id: string;
		d: string;
	};

	const circles: Circle[] = goldenCircles([r0], angles);

	const paths: Path[] = circles.map(({ x, y, r }, i) => ({
		id: `circle-${i}`,
		d: `M${radialPointString(0, r, { center: { x, y } })}A${r} ${r} 0 1 1 ${radialPointString(359.9, r, { center: { x, y } })}Z`,
	}));

	onMount(() => {
		paths.forEach((path) => {
			_path = document.createElementNS(svgNamespace, 'path');
			_path.setAttribute('id', path.id);
			_path.setAttribute('d', path.d);
			gElement.appendChild(_path);
		});
	});
</script>

<DrSvg {...{ width, height }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<g bind:this={gElement} stroke="white" fill="none"> </g>
</DrSvg>
