<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import StatsCards from '#lib/components/StatsCards.svelte';

	let likesPerMin = $state(0);
	let postsPerMin = $state(0);
	let repostsPerMin = $state(0);
</script>

<div class="mt-3 flex flex-col gap-6">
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
</div>
