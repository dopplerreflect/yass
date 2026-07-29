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

	type PathElement = SVGPathElement | null;
	const _pathEls: PathElement[] = [];
	let _compassEl: PathElement;

	function animatePath(pathIndex: number, duration = 2000): Promise<void> {
		return new Promise<void>((resolve) => {
			const { x, y } = circles[pathIndex];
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
				const dashOffset = length * (1 - progress);
				const { x: tox, y: toy } = path?.getPointAtLength(length - dashOffset) as DOMPoint;
				path!.style.strokeDashoffset = dashOffset.toString();
				_compassEl?.setAttribute('d', `M${x} ${y} ${tox} ${toy}`);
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
			_compassEl && _compassEl.setAttribute('d', '');
			await animatePath(i);
			_compassEl && _compassEl.setAttribute('d', '');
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
	<path bind:this={_compassEl} id="compass" d={`M0 0 ${radialPointString(0, r0)}`} stroke="white" />
</DrSvg>
