<script lang="ts">
	import { iconMap } from '#lib/constants/icon.ts';

	let {
		name,
		className = ''
	}: {
		name: keyof typeof iconMap;
		className?: string;
	} = $props();
</script>

<img src={iconMap[name]} alt={name} class={`${className} object-contain`} />
