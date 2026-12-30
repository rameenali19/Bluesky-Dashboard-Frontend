<script lang="ts">
	import { Layers, House, Trophy, Flame, Activity, PanelBottom } from '@lucide/svelte';
	import { page } from '$app/state';
	import { Tooltip } from 'bits-ui';

	let { isOpen } = $props();

	const navigation = [
		{ href: '/', text: 'Stats', icon: House },
		{ href: '/Activity', text: 'Activity', icon: Activity },
		{ href: '/Trending', text: 'Trending', icon: Flame },
		{ href: '/Posts', text: 'Top Posts', icon: Trophy },
		{ href: '/Pipeline', text: 'Pipeline Check', icon: Layers }
	] as const;
</script>

<div class="mt-3 flex w-full flex-col text-sm">
	<Tooltip.Provider delayDuration={200}>
		{#each navigation as panel}
			<Tooltip.Root>
				<Tooltip.Trigger>
					<a
						href={panel.href}
						class={`flex gap-2 rounded-lg px-4 py-3 font-medium
			 ${page.url.pathname === panel.href ? 'bg-[#d8e7fa] text-[#0767ce]' : 'text-[#56627F]'} hover:scale-105`}
					>
						<panel.icon strokeWidth={2.5} class="shrink-0" />
						<h1
							class={`whitespace-nowrap transition duration-200 ${isOpen ? 'w-auto opacity-100' : 'w-0 opacity-0'}`}
						>
							{panel.text}
						</h1>
					</a>
				</Tooltip.Trigger>

				<Tooltip.Portal>
					<Tooltip.Content
						side="right"
						class="z-9999 mx-3 rounded-md bg-[#d8e7fa] px-2 py-2 text-xs shadow-md"
					>
						{panel.text}
					</Tooltip.Content>
				</Tooltip.Portal>
			</Tooltip.Root>
		{/each}
	</Tooltip.Provider>
	<!-- 
		
	 -->
</div>
