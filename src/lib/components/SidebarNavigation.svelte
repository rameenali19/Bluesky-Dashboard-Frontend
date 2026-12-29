<script lang="ts">
	import { Layers, House, Trophy, Flame, Activity, PanelBottom } from 'lucide-svelte';
	import { page } from '$app/state';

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
			text: 'Pipeline Check',
			icon: Layers
		}
	] as const;
</script>

<div class="mt-3 flex flex-col px-2 text-sm">
	{#each navigation as panel}
		<a
			href={panel.href}
			class={`flex gap-2 rounded-lg px-3 py-3 font-medium
			 ${page.url.pathname === panel.href ? 'bg-[#d8e7fa] text-[#0767ce]' : 'text-[#56627F]'}
      transition duration-200 hover:scale-105`}
		>
			<panel.icon strokeWidth={2.5} />
			{#if isOpen}
				<h1>{panel.text}</h1>
			{/if}
		</a>
	{/each}
</div>
