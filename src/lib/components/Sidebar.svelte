<script lang="ts">
	let { isOpen } = $props();
	import SidebarNavigation from './SidebarNavigation.svelte';
	import background from '../assets/icons/background.png';
	import SidebarHeader from './SidebarHeader.svelte';
</script>

<nav
	class={`fixed top-0 left-0 z-50 h-screen text-white shadow-xl ${isOpen ? 'w-49' : 'w-20'}
  flex flex-col items-center gap-3 bg-cover bg-center bg-no-repeat duration-300 ease-in-out`}
	style={`background-image:url("${background}")`}
>
	<SidebarHeader {isOpen} />
	<SidebarNavigation {isOpen} />
</nav>
