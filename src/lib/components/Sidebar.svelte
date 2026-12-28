<script lang="ts">
	let { isOpen } = $props();
	import SidebarNavigation from './SidebarNavigation.svelte';
	import blueskyIcon from '../assets/icons/bluesky_logo.png';
</script>

<nav
	class="fixed top-0 left-0 z-50 h-screen
     bg-[#17384A] text-white shadow-xl ${isOpen ? 'w-49' : 'w-20'}
      duration-300 ease-in-out"
>
	<div class="flex items-center">
		<img src="blueskyIcon" alt="bluesky icon" />
		<div>
			<h1>Bluesky</h1>
			<h1>Analytics</h1>
		</div>
	</div>
	<SidebarNavigation {isOpen} />
</nav>
