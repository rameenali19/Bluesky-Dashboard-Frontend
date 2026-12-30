<script lang="ts">
	let { isOpen, toggleSidebar } = $props();
	import SidebarNavigation from './SidebarNavigation.svelte';
	import background from '../assets/images/background.png';
	import SidebarHeader from './SidebarHeader.svelte';
</script>

<nav
	class={`fixed top-0 left-0 z-50 h-screen text-white shadow-xl ${isOpen ? 'w-49' : 'w-20'}
  flex flex-col items-center bg-cover bg-center bg-no-repeat p-3 duration-500 ease-in-out
	`}
	style={`background-image:url("${background}")`}
>
	<SidebarHeader {isOpen} {toggleSidebar} />
	<SidebarNavigation {isOpen} />
</nav>
