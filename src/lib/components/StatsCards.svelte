<script lang="ts">
	import { SquareText, RotateCcwSquare, Heart, Trash } from '@lucide/svelte';
	import NumberFlow from '@number-flow/svelte';

	let {
		likeValue,
		postsValue,
		repostValue,
		likeText,
		postText,
		repostText
	}: {
		likeValue: Number;
		postsValue: Number;
		repostValue: Number;
		likeText: string;
		postText: string;
		repostText: string;
	} = $props();

	const statsCards = $derived([
		{ text: postText, bgColor: 'bg-[#1686FD]', icon: SquareText, count: postsValue },
		{ text: repostText, bgColor: 'bg-[#079B62]', icon: RotateCcwSquare, count: repostValue },
		{ text: likeText, bgColor: 'bg-[#f24747]', icon: Heart, count: likeValue }
	]);
</script>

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
				<h1 class="text-3xl font-bold text-[#17384A]">
					<NumberFlow
						value={card.count}
						trend={0}
						format={{ notation: 'compact', compactDisplay: 'short' }}
					/>
				</h1>
			</div>
		</div>
	{/each}
</div>
