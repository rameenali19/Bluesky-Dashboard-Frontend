<script lang="ts">
	import './layout.css';
	import type { LayoutProps } from './$types';
	import Sidebar from '../lib/components/Sidebar.svelte';

	let { children }: LayoutProps = $props();
	let isOpen = $state(true);
</script>

<svelte:head>Bluesky Dashboard</svelte:head>

<div class="min-h-screen bg-[rgb(248,240,225)]">
	<Sidebar {isOpen} />

	<main
		class={`
            transition-all duration-300 ease-in-out
            ${isOpen ? 'ml-47' : 'ml-20'}
          `}
	>
		{@render children()}
	</main>
</div>
