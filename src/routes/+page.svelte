<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import DashboardFooter from '#lib/components/DashboardFooter.svelte';
	import StatsCards from '#lib/components/StatsCards.svelte';
	import { onMount } from 'svelte';
	import BlueskyApi from '#lib/api/blueskyApi.ts';

	let data = $state({
		likes: 0,
		posts: 0,
		reposts: 0
	});
	let likeCount = $state(0);
	let postsCount = $state(0);
	let repostCount = $state(0);

	onMount(async () => {
		const api = BlueskyApi.getApi();
		const result = await api.getDashboardStats();
		data = result.data;
		likeCount = data.likes;
		postsCount = data.posts;
		repostCount = data.reposts;
	});
</script>

<div class="mt-3 mr-10 flex flex-col gap-10">
	<div class=" flex flex-col gap-6">
		<PageHeader title="Stats Overview" subtitle="An overview of Bluesky activity" />
		<StatsCards
			likeValue={likeCount}
			postsValue={postsCount}
			repostValue={repostCount}
			likeText="Total Likes"
			postText="Total Posts"
			repostText="Total Reposts"
		/>
	</div>
	<DashboardFooter />
</div>
