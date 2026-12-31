<script lang="ts">
	import DashboardHeader from '#lib/components/DashboardHeader.svelte';
	import DashboardFooter from '#lib/components/DashboardFooter.svelte';
	import StatsCards from '#lib/components/StatsCards.svelte';
</script>

<div class="flex flex-col gap-10">
	<div class="mt-3 flex flex-col gap-6">
		<DashboardHeader />
		<StatsCards />
	</div>
	<DashboardFooter />
</div>
