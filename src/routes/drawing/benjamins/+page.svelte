<svelte:options namespace="svg" />

<script module>
	export const metadata = {
  createdAt: "2026-08-10 21:02:33.000 -05:00",
		description: '',
		tags: [],
		archived: true,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	import { phylotaxis } from '@dopplerreflect/geometry';
	import { Delaunay } from 'd3-delaunay';
	import chroma from 'chroma-js';
	import BillImg from './100-dollar-bill.jpg';
	const scale = 1.0;
	const width = 1920 * scale;
	const height = 1080 * scale;

	const phylotaxicPoints = phylotaxis(2 ** 9, height / 2);

	//@ts-ignore
	const delaunay = Delaunay.from(phylotaxicPoints.map((p) => [p.x, p.y]));
	const voronoi = delaunay.voronoi([-width / 2, -height / 2, width / 2, height / 2]);
	const polygons: string[] = [];
	for (let i = 0; i < phylotaxicPoints.length - 55; i++) {
		polygons.push(
			voronoi
				.cellPolygon(i)
				.map((p) => `${p[0]},${p[1]}`)
				.join(' '),
		);
	}
	const path = voronoi.render();

	function hash01(input: string, salt = 3) {
		let h = 216613621 ^ salt;
		for (let i = 0; i < input.length; i++) {
			h = Math.imul(h ^ input.charCodeAt(i), 16777619);
		}
		return ((h >>> 0) % 1_000_000) / 1_000_000;
	}

	function cropFor(id: string) {
		return {
			x: -hash01(id, 1) * 1200,
			y: -hash01(id, 2) * 1022,
			scale: 1.1 + hash01(id, 3) * 0.8,
			rotate: -12 + hash01(id, 4) * 24,
		};
	}
</script>

<DrSvg {...{ width, height, zoomState }}>
	<defs>
		{#each polygons as p, i}
			<clipPath id={`clip-${i}`} clipPathUnits="userSpaceOnUse">
				<polygon points={p} />
			</clipPath>
		{/each}
	</defs>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill={chroma.oklch(0, 0.18, 300).hex()} />
	<g id="phylo">
		{#each polygons as p, i}
			<polygon points={p} />
		{/each}
		{#each polygons as p, i}
			{@const crop = cropFor(i.toString())}
			<g clip-path={`url(#clip-${i})`}>
				<image
					href={BillImg}
					x={crop.x}
					y={crop.y}
					width={1200 * crop.scale}
					height={1022 * crop.scale}
					preserveAspectRatio="xMidYMid slice"
					transform={`rotate(${crop.rotate} 600 611)`}
				/>
			</g>
		{/each}
	</g>
</DrSvg>
