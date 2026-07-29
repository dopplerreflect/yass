<svelte:options namespace="svg" />

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { anglesArray, goldenCircles, radialPointString, type Circle } from '@dopplerreflect/geometry';
	import { onMount } from 'svelte';
	const width = 1920;
	const height = 1080;

	const angles = anglesArray(6, 0);
	const r0 = height * 0.24;

	type Path = {
		id: string;
		classes?: string[];
		d: string;
	};

	const circles: Circle[] = goldenCircles([r0], angles);

	const paths: Path[] = circles.map(({ x, y, r }, i) => ({
		id: `circle-${i}`,
		classses: ['circle'],
		d: `M${radialPointString(0, r, { center: { x, y } })}A${r} ${r} 0 1 1 ${radialPointString(359.9, r, { center: { x, y } })}Z`,
	}));

	const _pathEls: (SVGPathElement | null)[] = [];

	function animatePath(pathIndex: number, duration = 1000): Promise<void> {
		return new Promise<void>((resolve) => {
			// TypeScript Type Guard: narrows type from 'SVGPathElement | null' to 'SVGPathElement'
			const path = _pathEls[pathIndex];
			if (!path) {
				console.warn(`Path element not found.`);
				return resolve();
			}

			const length = path.getTotalLength();

			path.style.strokeDasharray = length.toString();
			path.style.strokeDashoffset = length.toString(); // Initialize offset so it starts hidden

			const startTime = performance.now();

			// 2. Type 'now' as DOMHighResTimeStamp for requestAnimationFrame compatibility
			function step(now: DOMHighResTimeStamp) {
				const progress = Math.min((now - startTime) / duration, 1);
				path!.style.strokeDashoffset = (length * (1 - progress)).toString();

				if (progress < 1) {
					requestAnimationFrame(step);
				} else {
					resolve();
				}
			}

			requestAnimationFrame(step);
		});
	}

	onMount(async () => {
		for (let i = 0; i < paths.length; i++) {
			await animatePath(i);
		}
	});
</script>

<DrSvg {...{ width, height }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<g stroke="blue" fill="none">
		{#each paths as { id, classes, d }, i}
			<path bind:this={_pathEls[i]} {...{ id, d }} class={classes ? classes.join(' ') : ''} stroke-dasharray="0 100%" />
		{/each}
	</g>
</DrSvg>
