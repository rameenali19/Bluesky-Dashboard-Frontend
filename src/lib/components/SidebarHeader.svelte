<script lang="ts">
	import blueskyIcon from '../assets/icons/bluesky_logo.png';

	let { isOpen } = $props();
</script>

<div class="flex items-center gap-3 py-3 text-xl font-bold text-[#17384A]">
	<button
		onclick={() => {
			isOpen = !isOpen;
		}}
	>
		<img src={blueskyIcon} alt="bluesky icon" class="h-10" />
	</button>
	{#if isOpen}
		<div>
			<h1>Bluesky</h1>
			<h1>Analytics</h1>
		</div>
	{/if}
</div>
