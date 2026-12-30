<script lang="ts">
	import DashboardHeader from '#lib/components/DashboardHeader.svelte';
	import DashboardFooter from '#lib/components/DashboardFooter.svelte';
	import StatsCards from '#lib/components/StatsCards.svelte';
</script>

<div class="flex flex-col mt-3 gap-10 mb-5">
	<DashboardHeader />
	<StatsCards />
	<DashboardFooter />
</div>
