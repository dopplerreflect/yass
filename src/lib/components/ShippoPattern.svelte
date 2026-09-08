<svelte:options namespace="svg" />

<script lang="ts">
	type Props = {
		id: string;
		size: number;
		bgFill?: string;
		fgFill?: string;
	};

	let { id, size, bgFill = 'black', fgFill = 'white' }: Props = $props();

	let r = $derived(size / 2);
	let a = $derived(`A${r} ${r} 0 0 0`);
	let path = $derived(['M', -r, -r, a, r, -r, a, r, r, a, -r, r, a, -r, -r, 'Z'].join(' '));
</script>

<pattern
	{id}
	viewBox={`${-size / 2} ${-size / 2} ${size} ${size}`}
	x={-size / 2}
	y={-size / 2}
	width={size}
	height={size}
	patternUnits="userSpaceOnUse"
>
	<path d={`M${-r} ${-r}h${size}v${size}h${-size}Z`} fill={bgFill} />
	<path d={path} fill={fgFill} />
</pattern>
