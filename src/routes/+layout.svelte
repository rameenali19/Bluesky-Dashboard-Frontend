<script lang="ts">
	import './layout.css';
	import type { LayoutProps } from './$types';
	import Sidebar from '../lib/components/Sidebar.svelte';

	let { children }: LayoutProps = $props();
	let isOpen = $state(true);
</script>

<div class="min-h-screen">
	<Sidebar {isOpen} toggleSidebar={() => (isOpen = !isOpen)} />

	<main
		class={`
            transition-all duration-200
            ${isOpen ? 'ml-55' : 'ml-30'}
          `}
	>
		{@render children()}
	</main>
</div>
