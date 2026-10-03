<svelte:options namespace="svg" />

<script module>
	export const metadata = {
		createdAt: '2026-10-13 21:46:15.000 -05:00',
		description: '',
		tags: [],
		archived: false,
	};
</script>

<script lang="ts">
	import DrSvg from '$lib/components/DrSvg.svelte';
	import { createZoomState } from '$lib/zoom.svelte';
	const zoomState = createZoomState();
	const width = 1920;
	const height = 1080;

	import { onMount } from 'svelte';

	let deviation = $state(0);
	let sampleCount = $state(0);
	let zoom = $state(100000);

	onMount(() => {
		const workerCode = `
			let sum = 0;
			let count = 0;

			self.onmessage = () => {
				self.postMessage({ sum, count });
				sum = 0;
				count = 0;
			};

			function generate() {
				const start = performance.now();
				while (performance.now() - start < 12) {
					for (let i = 0; i < 100000; i++) {
						sum += Math.random();
						count++;
					}
				}
				setTimeout(generate, 0);
			}
			generate();
		`;

		const blob = new Blob([workerCode], { type: 'application/javascript' });
		const worker = new Worker(URL.createObjectURL(blob));
		let frameId: number;

		worker.onmessage = (e) => {
			const { sum, count } = e.data;
			if (count > 0) {
				const average = sum / count;
				deviation = average - 0.5;
			}
		};

		const tick = () => {
			worker.postMessage('fetch');
			frameId = requestAnimationFrame(tick);
		};
		frameId = requestAnimationFrame(tick);

		return () => {
			cancelAnimationFrame(frameId);
			worker.terminate();
		};
	});
</script>

<DrSvg {...{ width, height, zoomState }}>
	<rect x={-width / 2} y={-height / 2} {...{ width, height }} fill="black" />
	<line x1={-width / 2} x2={width / 2} />
	<circle cx={0} cy={deviation * zoom} r={150} />
</DrSvg>

<style>
	line {
		stroke: white;
	}
	circle {
		fill: white;
	}
</style>
