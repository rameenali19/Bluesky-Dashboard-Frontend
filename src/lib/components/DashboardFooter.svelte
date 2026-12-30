<script lang="ts">
	import blueskyIcon from '../assets/images/bluesky_logo.png';
	import { PencilSparkles, Sparkles } from '@lucide/svelte';
</script>

<div class="mt-13 flex h-45 w-231 flex-col gap-5 rounded-xl border-[#DFE3F5] px-5 py-4 shadow">
	<div class="flex items-center gap-3">
		<div class="flex h-8 w-8 items-center justify-center rounded-4xl bg-[#1686FD]">
			<PencilSparkles color="white" size={18} />
		</div>
		<h1 class="text-xl font-bold text-[#17384A]">Project Overview</h1>
	</div>

	<div class="flex items-center gap-5">
		<div class="flex h-22 w-25 items-center justify-center rounded-md border border-[#DFE3F5]">
			<img src={blueskyIcon} alt="bluesky icon" class="h-17 w-20" />
		</div>
		<div class="flex flex-col gap-3">
			<h1 class="text-[#56627F]">
				Your Bluesky analytics dashboard is up and running!<br />Track posts, engagement and more in
				real-time
			</h1>
			<div
				class="flex w-30 items-center justify-center gap-1 rounded-4xl bg-[#d8e7fa] px-3 py-1 transition hover:scale-105 hover:cursor-pointer"
			>
				<Sparkles color="#1686FD" fill="#1686FD" strokeWidth={0.5} />
				<h1 class="font-medium text-[#1686FD]">Explore</h1>
			</div>
		</div>
	</div>
</div>
