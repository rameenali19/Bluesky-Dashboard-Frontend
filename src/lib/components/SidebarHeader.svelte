<script lang="ts">
	import blueskyIcon from '../assets/images/bluesky_logo.png';

	let { isOpen, toggleSidebar } = $props();
</script>

<div class="flex h-16 w-full items-center gap-3 px-2 text-xl font-bold text-[#17384A]">
	<button onclick={toggleSidebar} class="shrink-0">
		<img
			src={blueskyIcon}
			alt="bluesky icon"
			class="hover: h-10 cursor-pointer transition hover:scale-110"
		/>
	</button>
	<div
		class={`transition duration-300 ${isOpen ? 'w-auto opacity-100' : 'w-0 opacity-0'} overflow-hidden`}
	>
		<h1>Bluesky</h1>
		<h1>Analytics</h1>
	</div>
</div>
