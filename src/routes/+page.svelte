<script lang="ts">
  import DashboardApi from "#lib/api/DashboardApi.ts";
  import StatCard from "#lib/components/StatCard.svelte";
  import RankingList from "#lib/components/RankingList.svelte";

  const dashboardApi = DashboardApi.getAPI();
</script>

<svelte:head>
  <title>Bluesky Dashboard</title>
</svelte:head>

<main class="min-h-screen bg-slate-950 p-8">
  <h1 class="mb-8 text-3xl font-bold text-white">Bluesky Dashboard</h1>

  <!-- Dashboard Statistics -->
  <section class="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
    <StatCard title="Total Posts" value={0} />
    <StatCard title="Total Likes" value={0} />
    <StatCard title="Total Reposts" value={0} />
  </section>

  <!-- Rankings -->
  <section class="grid grid-cols-1 gap-6 md:grid-cols-2">
    <RankingList title="Trending Keywords" items={[]} />
    <RankingList title="Trending Hashtags" items={[]} />
  </section>
</main>
