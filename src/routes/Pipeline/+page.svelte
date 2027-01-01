<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import MongoDBHealth from '#lib/components/MongoDBHealth.svelte';
	import BlueskyApi from '#lib/api/blueskyApi.ts';
	import { onMount } from 'svelte';
	import PostgresHealth from '#lib/components/PostgresHealth.svelte';

	let mongoDBData = $state({
		keywords: 0,
		hashtags: 0,
		activity: 0,
		dashboard: 0
	});

	let postCount = $state(0);

	onMount(async () => {
		const api = BlueskyApi.getApi();
		const result = await api.getDocumentCount();
		mongoDBData = result.data;
		const postResult = await api.getDashboardStats();
		postCount = postResult.data.posts;
	});
</script>

<div class="mt-4 mr-10 mb-5 flex flex-col gap-10">
	<PageHeader
		title="Pipeline Health"
		subtitle="Monitor the health of your data pipeline and database synchronization status."
	/>

	<MongoDBHealth {mongoDBData} {postCount} />

	<PostgresHealth />
</div>
