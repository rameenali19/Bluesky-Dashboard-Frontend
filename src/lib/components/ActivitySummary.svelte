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
			iconColor: 'bg-[#FF7A00]',
			icon: Flame,
			count: formattedTime,
			bgColor: 'bg-[#FFF0DB]',
			borderColor: 'border-[#FFD6A3]'
		},
		{
			text: 'Total Events',
			iconColor: 'bg-[#8B5CF6]',
			icon: ChartColumnIncreasing,
			count: totalEvents,
			bgColor: 'bg-[#F0E8FF]',
			borderColor: 'border-[#D8C5FF]'
		}
	]);
</script>

<div class="mt-6 flex justify-between gap-20">
	{#each summary as item}
		<div
			class={`flex w-full justify-start gap-2 ${item.bgColor} border ${item.borderColor} rounded-lg px-3 py-3 shadow`}
		>
			<div class="flex h-10 w-10 items-center justify-center rounded-full {item.iconColor}">
				<item.icon
					color="white"
					size={24}
					stroke-width={2.5}
					class={`${item.icon === Flame ? 'white' : ''}`}
				/>
			</div>

			<div class="flex flex-col gap-1">
				<h1 class="text-sm font-semibold text-[#56627F]">{item.text}</h1>
				<p class="text-2xl font-bold text-[#1A1A1A]">{item.count}</p>
			</div>
		</div>
	{/each}
</div>
