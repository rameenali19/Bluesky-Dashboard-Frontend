<script lang="ts">
	import { Layers, House, Trophy, Flame, Activity, PanelBottom } from 'lucide-svelte';

	let { isOpen } = $props();

	const navigation = [
		{
			href: '/',
			text: 'Stats',
			icon: House
		},
		{
			href: '/Activity',
			text: 'Activity',
			icon: Activity
		},
		{
			href: '/Trending',
			text: 'Trending',
			icon: Flame
		},
		{
			href: '/Posts',
			text: 'Top Posts',
			icon: Trophy
		},
		{
			href: '/Pipeline',
			text: 'Pipeline Health',
			icon: Layers
		}
	] as const;
</script>

<div
	class={`mt-3 flex flex-col px-2 text-sm text-[#17384A]
     ${isOpen && 'duration-500'}`}
>
	{#each navigation as panel}
		<a href={panel.href} class="flex gap-3 py-3"
    >
			<panel.icon />
			{#if isOpen}
				{panel.text}
			{/if}
		</a>
	{/each}
</div>
