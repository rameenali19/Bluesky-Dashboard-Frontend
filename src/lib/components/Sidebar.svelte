<script lang="ts">
	let { isOpen } = $props();
	import SidebarNavigation from './SidebarNavigation.svelte';
	import blueskyIcon from '../assets/icons/bluesky_logo.png';
</script>

<nav
	class={`fixed top-0 left-0 z-50 h-screen
     bg-[#17384A] text-white shadow-xl ${isOpen ? 'w-49' : 'w-20'}
      flex flex-col gap-10 duration-300 ease-in-out`}
>
	<div class="flex items-center gap-3 text-xl font-semibold">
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
	<SidebarNavigation {isOpen} />
</nav>
