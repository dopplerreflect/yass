<svelte:options namespace="svg" />

<script module>
	export const metadata = {
  createdAt: "2026-07-28 21:50:38.000 -05:00",
		description: '',
		tags: [],
		archived: true,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	import { anglesArray, goldenCircles, radialPoint, radialPointString, type Circle } from '@dopplerreflect/geometry';
	import { onMount } from 'svelte';
	const width = 1920;
	const height = 1080;

	const animate = true;

	const angles = anglesArray(6, 0);
	const r0 = height / 6;

	type Path = {
		id: string;
		classes?: string[];
		type: 'line' | 'circle';
		d: string;
		// x and y for center of circles.
		x?: number;
		y?: number;
	};

	const circles: Circle[] = goldenCircles([r0], angles);

	angles.forEach((a) => {
		circles.push({ ...radialPoint(a + 30, r0 * Math.sqrt(3)), r: r0 });
	});
	angles.forEach((a) => {
		circles.push({ ...radialPoint(a, r0 * 2), r: r0 });
	});
	const paths: Path[] = [
		{ type: 'line', id: 'centerline-0', classes: ['guide'], d: `M${-width / 2} 0 ${width / 2} 0` } as Path,
		...circles.map(
			({ x, y, r }, i) =>
				({
					id: `circle-${i}`,
					type: 'circle',
					d: `M${radialPointString(0, r, { center: { x, y } })}A${r} ${r} 0 1 1 ${radialPointString(359.9, r, { center: { x, y } })}Z`,
					x,
					y,
				}) as Path,
		),
	].flat();

	type PathElement = SVGPathElement | null;
	const _pathEls: PathElement[] = [];
	let _compassEl: PathElement;

	function animatePath(pathIndex: number, duration = 2000): Promise<void> {
		return new Promise<void>((resolve) => {
			const { type, x, y } = paths[pathIndex];
			// TypeScript Type Guard: narrows type from 'SVGPathElement | null' to 'SVGPathElement'
			const pathEl = _pathEls[pathIndex];
			if (!pathEl) {
				console.warn(`Path element not found.`);
				return resolve();
			}
			const length = pathEl.getTotalLength();

			const startTime = performance.now();

			// 2. Type 'now' as DOMHighResTimeStamp for requestAnimationFrame compatibility
			function step(now: DOMHighResTimeStamp) {
				const progress = Math.min((now - startTime) / duration, 1);
				const dashOffset = length * (1 - progress);
				const { x: tox, y: toy } = pathEl?.getPointAtLength(length - dashOffset) as DOMPoint;
				pathEl!.style.strokeDasharray = `${length - dashOffset} ${dashOffset}`;
				if (type === 'circle') _compassEl?.setAttribute('d', `M${x} ${y} ${tox} ${toy}`);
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
			animate && (await animatePath(i, 3157));
			_compassEl && _compassEl.setAttribute('d', '');
		}
	});
</script>

<DrSvg {...{ width, height, zoomState }}>
	<defs>
		<style>
			.guide {
				stroke: #f04040;
				stroke-dasharray: '20';
			}
		</style>
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<g stroke="white" fill="none">
		{#each paths as { id, d, classes }, i}
			<path
				bind:this={_pathEls[i]}
				{...{ id, d }}
				class={classes && classes.length ? classes.join(' ') : ''}
				stroke-dasharray={animate ? '0 100%' : ''}
			/>
		{/each}
	</g>
	<path bind:this={_compassEl} id="compass" d={`M0 0 ${radialPointString(0, r0)}`} stroke="white" />
</DrSvg>
