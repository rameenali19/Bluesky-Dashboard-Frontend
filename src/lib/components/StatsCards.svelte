<script lang="ts">
	import { SquareText, RotateCcwSquare, Heart, Trash } from '@lucide/svelte';

	const statsCards = [
		{ text: 'Total Posts', bgColor: 'bg-[#1686FD]', icon: SquareText, color: '#1686FD' },
		{ text: 'Total Reposts', bgColor: 'bg-[#40BD87]', icon: RotateCcwSquare, color: '#40BD87' },
		{ text: 'Total Likes', bgColor: 'bg-[#E55A82]', icon: Heart, color: '#E55A82' }
	];

	const deleteCards = [
		{ text: 'Deleted Posts', bgColor: 'bg-[#7883AD]', icon: Trash, color: '#7883AD' },
		{ text: 'Deleted Reposts', bgColor: 'bg-[#7883AD]', icon: Trash, color: '#7883AD' },
		{ text: 'Deleted Likes', bgColor: 'bg-[#7883AD]', icon: Trash, color: '#7883AD' }
	];
</script>

<div class="flex flex-col gap-10">
	<div class="flex justify-start gap-10">
		{#each statsCards as card}
			<div
				class="flex h-30 w-70 justify-start gap-3 rounded-lg border border-[#DFE3F5] px-4 py-3 shadow"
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
									? 'fill-white text-[#E55A82]'
									: 'text-[white]'
						}`}
					/>
				</div>
				<div class="flex flex-col py-2">
					<h1 class="text-sm font-semibold text-[#56627F]">
						{card.text}
					</h1>
					<h1 class="text-4xl font-bold text-[#17384A]">1000</h1>
				</div>
			</div>
		{/each}
	</div>

	<div class="flex justify-start gap-10">
		{#each deleteCards as card}
			<div
				class="flex h-30 w-70 justify-start gap-3 rounded-lg border border-[#DFE3F5] px-4 py-3 shadow"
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
									? 'fill-white text-[#E55A82]'
									: 'text-[white]'
						}`}
					/>
				</div>
				<div class="flex flex-col py-2">
					<h1 class="text-sm font-semibold text-[#56627F]">
						{card.text}
					</h1>
					<h1 class="text-4xl font-bold text-[#17384A]">1000</h1>
				</div>
			</div>
		{/each}
	</div>
</div>
