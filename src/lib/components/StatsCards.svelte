<script lang="ts">
	import { SquareText, RotateCcwSquare, Heart, Trash } from '@lucide/svelte';
	import BlueskyApi from '../api/blueskyApi';
	import { onMount } from 'svelte';

	const statsCards = [
		{ text: 'Total Posts', bgColor: 'bg-[#1686FD]', icon: SquareText, id: 'posts' },
		{ text: 'Total Reposts', bgColor: 'bg-[#079B62]', icon: RotateCcwSquare, id: 'reposts' },
		{ text: 'Total Likes', bgColor: 'bg-[#f24747]', icon: Heart, id: 'likes' }
	] as const;

	const deleteCards = [
		{ text: 'Deleted Posts', bgColor: 'bg-[#7883AD]', icon: Trash },
		{ text: 'Deleted Reposts', bgColor: 'bg-[#7883AD]', icon: Trash },
		{ text: 'Deleted Likes', bgColor: 'bg-[#7883AD]', icon: Trash }
	];

	let data = $state({
		likes: 0,
		posts: 0,
		reposts: 0
	});

	onMount(async () => {
		const api = BlueskyApi.getApi();
		const result = await api.getDashboardStats();
		data = result.data;
	});
</script>

<div class="flex flex-col gap-5">
	<div class="flex justify-start gap-10">
		{#each statsCards as card}
			<div
				class="flex h-24 w-65 justify-start gap-3 rounded-lg border border-[#DFE3F5] px-4 py-3 shadow"
			>
				<div
					class={`${card.bgColor} rounded-3xl, flex h-12 w-12 items-center justify-center rounded-3xl`}
				>
					<card.icon
						size={32}
						strokeWidtH={3}
						class={`${
							card.text === 'Total Posts'
								? 'fill-white text-[#1686FD]'
								: card.text === 'Total Likes'
									? 'fill-white text-[#f24747]'
									: 'text-[white]'
						}`}
					/>
				</div>
				<div class="flex flex-col py-2">
					<h1 class="text-sm font-semibold text-[#56627F]">
						{card.text}
					</h1>
					<h1 class="text-3xl font-bold text-[#17384A]">{data[card.id]}</h1>
				</div>
			</div>
		{/each}
	</div>

	<div class="flex justify-start gap-10">
		{#each deleteCards as card}
			<div
				class="flex h-24 w-65 justify-start gap-3 rounded-lg border border-[#DFE3F5] px-4 py-3 shadow"
			>
				<div
					class={`${card.bgColor} rounded-3xl, flex h-12 w-12 items-center justify-center rounded-3xl`}
				>
					<card.icon size={32} strokeWidtH={3} color="white" />
				</div>
				<div class="flex flex-col py-2">
					<h1 class="text-sm font-semibold text-[#56627F]">
						{card.text}
					</h1>
					<h1 class="text-3xl font-bold text-[#17384A]">1000</h1>
				</div>
			</div>
		{/each}
	</div>
</div>
