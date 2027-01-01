<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import StatsCards from '#lib/components/StatsCards.svelte';
	import ActivityGraph from '#lib/components/ActivityGraph.svelte';
	import BlueskyApi from '#lib/api/blueskyApi.ts';
	import ActivitySummary from '#lib/components/ActivitySummary.svelte';
	import { onMount } from 'svelte';

	let range = $state('1h');
	let data: any[] = $state([]);

	let totalPosts = $derived(data.reduce((total, item) => total + item.posts, 0));
	let totalLikes = $derived(data.reduce((total, item) => total + item.likes, 0));
	let totalReposts = $derived(data.reduce((total, item) => total + item.reposts, 0));
	let postsPerMin = $derived(data.length ? totalPosts / data.length : 0);
	let likesPerMin = $derived(data.length ? totalLikes / data.length : 0);
	let repostsPerMin = $derived(data.length ? totalReposts / data.length : 0);

	async function fetchActivity() {
		const api = BlueskyApi.getApi();
		const result = await api.getActivityPerMinute(range);
		data = result.data;
	}

	onMount(() => {
		fetchActivity();

		const interval = setInterval(() => {
			fetchActivity();
		}, 60000);

		return () => {
			clearInterval(interval);
		};
	});
</script>

<div class="mt-4 mr-10 mb-5 flex flex-col gap-10">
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

	<ActivityGraph
		{range}
		{data}
		onClick={(selectedRange) => {
			range = selectedRange;
			fetchActivity();
		}}
	/>

	<ActivitySummary {data} />
</div>
