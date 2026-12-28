<script lang="ts">
	import type { Component } from 'svelte';

	export const buttonVariants = {} as const;
	export const fontWeights = {} as const;

	export const textSizes = {} as const;

	export const baseButtonStyle = ' ';

	let {
		text = '',
		variant,
		textSize,
		icon: Icon,
		iconClassName,
		fontWeight,
		onclick = () => {},
		onmouseenter = () => {},
		onmouseleave = () => {}
	}: {
		text: string;
		variant: keyof typeof buttonVariants;
		textSize: keyof typeof textSizes;
		fontWeight: keyof typeof fontWeights;
		icon?: Component;
		iconClassName?: string;
		onclick: () => void;
		onmouseenter: () => void;
		onmouseleave: () => void;
	} = $props();

	const className = $derived(
		[baseButtonStyle, buttonVariants[variant], textSizes[textSize], fontWeights[fontWeight]].join(
			' '
		)
	);
</script>

<button class={className} {onclick} {onmouseenter} {onmouseleave}>
	{#if Icon}
		<Icon class={iconClassName} />
	{/if}
	{text}
</button>
