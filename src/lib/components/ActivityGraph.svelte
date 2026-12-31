<script lang="ts">
	import { TrendingUp } from '@lucide/svelte';
	import { Line } from 'svelte-chartjs';
	import {
		Chart as ChartJS,
		CategoryScale,
		LinearScale,
		PointElement,
		LineElement,
		Tooltip,
		Legend
	} from 'chart.js';
	ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

	let { onClick, range, data }: { onClick: (range: string) => void; range: string; data: any[] } =
		$props();

	const timeRange = [
		{ value: '15m' },
		{ value: '30m' },
		{ value: '1h' },
		{ value: '6h' },
		{ value: '24h' }
	];

	const activity = [
		{ text: 'Posts', bgColor: 'bg-[#1686FD]' },
		{ text: 'Reposts', bgColor: 'bg-[#079B62]' },
		{ text: 'Likes', bgColor: 'bg-[#f24747]' }
	];

	const labels = $derived(
		data.map((item) => {
			return new Date(item.timestamp).toLocaleTimeString([], {
				hour: '2-digit',
				minute: '2-digit'
			});
		})
	);

	const postsData = $derived(data.map((item) => item.posts));
	const likesData = $derived(data.map((item) => item.likes));
	const repostsData = $derived(data.map((item) => item.reposts));

	const chartData = $derived({
		labels,
		datasets: [
			{
				data: postsData,
				label: 'Posts',
				borderColor: '#1686FD',
				backgroundColor: '#EAF3FF',
				tension: 0.3
			},
			{
				data: repostsData,
				label: 'Reposts',
				borderColor: '#079B62',
				backgroundColor: '#E5F5E9',
				tension: 0.3
			},
			{
				data: likesData,
				label: 'Likes',
				borderColor: '#f24747',
				backgroundColor: '#FCE8E8',
				tension: 0.3
			}
		]
	});

	const chartOptions = {
		responsive: true,
		maintainAspectRatio: false,

		plugins: {
			legend: {
				display: false
			},
			tooltip: {
				mode: 'index' as const,
				intersect: false
			}
		},

		interaction: {
			mode: 'index' as const,
			intersect: false
		},

		scales: {
			x: {
				grid: {
					display: false
				},
				ticks: {
					maxTicksLimit: 10
				}
			},
			y: {
				beginAtZero: true,
				ticks: {
					precision: 0
				}
			}
		}
	};
</script>

<div class="flex h-85 w-243 flex-col gap-3 rounded-lg border border-[#DFE3F5] px-3 py-3">
	<div class="flex justify-between">
		<div class="flex items-center gap-2">
			<TrendingUp color="#0767ce" />
			<h1 class="text-lg font-bold text-[#17384A]">Activity Over Time</h1>
		</div>

		<div class="flex gap-3">
			{#each timeRange as time}
				<button
					class={`rounded-lg border border-[#B8D8FF] px-2 py-1 text-center text-xs font-semibold text-[#1686FD] transition hover:scale-105 hover:cursor-pointer ${range === time.value ? 'bg-[#1686FD] text-white' : 'bg-[#EAF3FF]'}`}
					onclick={() => {
						onClick(time.value);
					}}
				>
					{time.value}
				</button>
			{/each}
		</div>
	</div>

	<div class="flex items-center gap-2">
		{#each activity as a}
			<div class={`rounded-3xl ${a.bgColor} h-3 w-3`}></div>
			<div class="text-xs font-semibold text-[#56627F]">{a.text}</div>
		{/each}
	</div>

	<div class="min-h-0 flex-1">
		<Line data={chartData} options={chartOptions} />
	</div>
</div>
