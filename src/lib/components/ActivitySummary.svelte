<script lang="ts">
	import { Flame, ChartColumnIncreasing, Clock8 } from '@lucide/svelte';
	let { data }: { data: any[] } = $props();

	let maxTimeEvents = $derived(Math.max(0, ...data.map((item) => item.total_activity)));
	let maxEventTime = $derived(
		data.find((item) => item.total_activity === maxTimeEvents)?.timestamp
	);

	let formattedTime = $derived(
		maxEventTime
			? new Date(maxEventTime).toLocaleTimeString([], {
					hour: '2-digit',
					minute: '2-digit'
				})
			: ''
	);
	let totalEvents = $derived(data.reduce((acc, item) => acc + item.total_activity, 0));

	const summary = $derived([
		{
			text: 'Peak Time',
			iconColor: 'bg-[#8793A8]',
			icon: Clock8,
			count: formattedTime,
			explanation: 'Time of highest activity'
		},
		{
			text: 'Peak Activity',
			iconColor: 'bg-[#FF7A00]',
			icon: Flame,
			count: maxTimeEvents,
			explanation: 'Events in highest activity'
		},
		{
			text: 'Combined Activity',
			iconColor: 'bg-[#8B5CF6]',
			icon: ChartColumnIncreasing,
			count: totalEvents,
			explanation: 'Events in selected range'
		}
	]);
</script>

<div class="mt-6 flex justify-between gap-20">
	{#each summary as item}
		<div class={`flex w-full justify-start gap-2 rounded-lg px-3 py-3 shadow`}>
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
				<p class="text-sm font-semibold text-[#56627F]">{item.explanation}</p>
			</div>
		</div>
	{/each}
</div>
