<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import {
		buttonVariants,
		baseButtonStyle,
		textSizes,
		fontWeights
	} from '#lib/constants/button.ts';
	import type { iconMap } from '#lib/constants/icon.ts';

	type iconName = keyof typeof iconMap;
	let {
		text = '',
		variant,
		textSize,
		fontWeight,
		onclick = () => {},
		imageName = '',
		imageClassName = '',
		onmouseenter = () => {},
		onmouseleave = () => {}
	}: {
		text: string;
		variant: keyof typeof buttonVariants;
		textSize: keyof typeof textSizes;
		fontWeight: keyof typeof fontWeights;
		onclick: () => void;
		imageName: iconName | '';
		imageClassName?: string;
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
	{#if imageName}
		<Icon name={imageName} className={imageClassName} />
	{/if}
	{text}
</button>
