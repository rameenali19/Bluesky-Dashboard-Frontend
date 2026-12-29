<script lang="ts">
	import blueskyIcon from '../assets/icons/bluesky_logo.png';

	let { isOpen, toggleSidebar } = $props();
</script>

<div class="flex h-16 items-center gap-3 text-xl font-bold text-[#17384A]">
	<button onclick={toggleSidebar}>
		<img
			src={blueskyIcon}
			alt="bluesky icon"
			class="hover: h-10 cursor-pointer transition
     duration-200 hover:scale-110"
		/>
	</button>
	{#if isOpen}
		<div>
			<h1>Bluesky</h1>
			<h1>Analytics</h1>
		</div>
	{/if}
</div>
