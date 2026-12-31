<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import StatsCards from '#lib/components/StatsCards.svelte';
	import ActivityGraph from '#lib/components/ActivityGraph.svelte';
	import BlueskyApi from '#lib/api/blueskyApi.ts';
	import { onMount } from 'svelte';

	let likesPerMin = $state(0);
	let postsPerMin = $state(0);
	let repostsPerMin = $state(0);

	onMount(async () => {
		const api = BlueskyApi.getApi();
		
	});
</script>

<div class="mt-3 mb-4 flex flex-col gap-8">
	<PageHeader
		title="Activity Overview"
		subtitle="Monitor real-time Bluesky engagement and event trends"
	/>

	<StatsCards
		likeValue={likesPerMin}
		postsValue={postsPerMin}
		repostValue={repostsPerMin}
		likeText="Likes Per Min"
		postText="Posts Per Min"
		repostText="Reposts Per Min"
	/>

	<ActivityGraph />
</div>
