<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import DashboardFooter from '#lib/components/DashboardFooter.svelte';
	import StatsCards from '#lib/components/StatsCards.svelte';
</script>

<div class="flex flex-col gap-10">
	<div class="mt-3 flex flex-col gap-6">
		<PageHeader title="Stats Overview" subtitle="An overview of Bluesky activity" />
		<StatsCards />
	</div>
	<DashboardFooter />
</div>
