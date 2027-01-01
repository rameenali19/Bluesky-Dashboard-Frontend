<script lang="ts">
	import { Flame, ChartColumnIncreasing } from '@lucide/svelte';
	let { data }: { data: any[] } = $props();

	let totalEvents = $derived(Math.max(0, ...data.map((item) => item.total_activity)));
	let maxEventTime = $derived(data.find((item) => item.total_activity === totalEvents)?.timestamp);

	let formattedTime = $derived(
		maxEventTime
			? new Date(maxEventTime).toLocaleTimeString([], {
					hour: '2-digit',
					minute: '2-digit'
				})
			: ''
	);

	const summary = $derived([
		{
			text: 'Peak Activity',
			bgColor: 'bg-[#FFF0DB]',
			iconColor: '#FF7A00',
			icon: Flame,
			count: formattedTime
		},
		{
			text: 'Total Events',
			bgColor: 'bg-[#F0E8FF]',
			iconColor: '#8B5CF6',
			icon: ChartColumnIncreasing,
			count: totalEvents
		}
	]);
</script>

<div class="mt-6 flex justify-between">
	{#each summary as item}
		<div class="flex w-full justify-start gap-2">
			<div class="flex h-10 w-10 items-center justify-center rounded-full {item.bgColor}">
				<item.icon
					color={item.iconColor}
					size={24}
					stroke-width={2.5}
					class={`${item.icon === Flame ? 'fill-[#FF7A00]' : ''}`}
				/>
			</div>

			<div class="flex flex-col gap-1">
				<h1 class="text-sm font-semibold text-[#56627F]">{item.text}</h1>
				<p class="text-2xl font-bold text-[#1A1A1A]">{item.count}</p>
			</div>
		</div>
	{/each}
</div>
