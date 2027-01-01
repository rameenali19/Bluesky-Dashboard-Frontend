<script lang="ts">
	import blueskyIcon from '../assets/images/bluesky_logo.png';
	import { PencilSparkles, ArrowRight } from '@lucide/svelte';
</script>

<div class="flex h-50 w-full flex-col gap-5 rounded-xl border-[#DFE3F5] px-5 py-4 shadow">
	<div class="flex items-center gap-3">
		<div class="flex h-8 w-8 items-center justify-center rounded-4xl bg-[#1686FD]">
			<PencilSparkles color="white" size={18} />
		</div>
		<h1 class="text-xl font-bold text-[#17384A]">Project Overview</h1>
	</div>

	<div class="flex gap-5">
		<div class="flex h-22 w-25 items-center justify-center rounded-md border border-[#DFE3F5]">
			<img src={blueskyIcon} alt="bluesky icon" class="h-17 w-20" />
		</div>
		<div class="flex flex-col gap-2 self-start">
			<div>
				<h1 class="font-bold text-[#17384A]">Bluesky is Buzzing!</h1>
				<h1 class="text-[#56627F]">Track posts, engagement and trends <br />all in one place</h1>
			</div>
			<a
				href="/Activity"
				class="flex w-30 items-center justify-center gap-1 rounded-4xl bg-[#d8e7fa] py-2 transition hover:scale-105 hover:cursor-pointer"
			>
				<h1 class="text-xs font-semibold text-[#1686FD]">View Details</h1>
				<ArrowRight color="#1686FD" strokeWidth={2.5} size={16} />
			</a>
		</div>
	</div>
</div>
