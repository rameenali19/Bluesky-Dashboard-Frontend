<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import MongoDBHealth from '#lib/components/MongoDBHealth.svelte';
</script>

<div class="mt-4 mr-10 mb-5 flex flex-col gap-10">
	<PageHeader
		title="Pipeline Health"
		subtitle="Monitor the health of your data pipeline and database synchronization status."
	/>

	<MongoDBHealth />
</div>
