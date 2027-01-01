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
	let unsyncedPosts = $state(0);
	let unsyncedReposts = $state(0);
	let unsyncedLikes = $state(0);
	let totalPosts = $state(0);
	let totalReposts = $state(0);
	let totalLikes = $state(0);

	onMount(async () => {
		const api = BlueskyApi.getApi();
		const mongoResult = await api.getDocumentCount();
		mongoDBData = mongoResult.data;
		const postResult = await api.getDashboardStats();
		postCount = postResult.data.posts;
		const unsyncedRows = await api.getUnsyncedRows();
		unsyncedLikes = unsyncedRows.data.likes;
		unsyncedReposts = unsyncedRows.data.reposts;
		unsyncedPosts = unsyncedRows.data.posts;
		const totalRows = await api.getPostgresRowsCount();
		totalLikes = totalRows.data.likes;
		totalReposts = totalRows.data.reposts;
		totalPosts = totalRows.data.posts;
	});
</script>

<div class="mt-4 mr-10 mb-5 flex flex-col gap-10">
	<PageHeader
		title="Pipeline Health"
		subtitle="Monitor the health of your data pipeline and database synchronization status."
	/>

	<MongoDBHealth {mongoDBData} {postCount} />

	<PostgresHealth
		{unsyncedLikes}
		{unsyncedPosts}
		{unsyncedReposts}
		{totalLikes}
		{totalPosts}
		{totalReposts}
	/>
</div>
