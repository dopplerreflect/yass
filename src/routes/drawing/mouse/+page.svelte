<svelte:options namespace="svg" />

<script module>
	export const metadata = {
  createdAt: "2026-08-19 22:09:33.000 -05:00",
		description: '',
		tags: [],
		archived: true,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	const width = 1920;
	const height = 1080;
	let cursorX = $state(0);
	let cursorY = $state(0);
	let SVGEl = $state<SVGSVGElement | null>(null);
	function handleMouse(e: MouseEvent): void {
		if (SVGEl) {
			const point = SVGEl.createSVGPoint();
			point.x = e.clientX;
			point.y = e.clientY;
			const svgMatrix = SVGEl.getScreenCTM()?.inverse();
			const transformedPoint = point.matrixTransform(svgMatrix);
			cursorX = transformedPoint.x;
			cursorY = transformedPoint.y;
		}
	}
</script>

<svelte:window onmousemove={handleMouse} />
<DrSvg {...{ width, height, zoomState }} bind:svgElement={SVGEl}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<circle r={1} fill="white" />
	<path d={`M${-width / 2} ${cursorY}H${width}M${cursorX} ${-height / 2}V${height}`} stroke="white" />
	<text x={-width / 2} y={height / 2} fill="yellow" font-weight="bold">{cursorX} {cursorY}</text>
</DrSvg>
