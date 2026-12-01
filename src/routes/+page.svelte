<script lang="ts">
  import { onMount } from "svelte";

  import DashboardApi from "#lib/api/DashboardApi.js";

  import StatCard from "#lib/components/StatCard.svelte";
  import RankingList from "#lib/components/RankingList.svelte";
  import PostList from "#lib/components/PostList.svelte";
  import ActivityChart from "#lib/components/ActivityChart.svelte";

  import type {
    DashboardStats,
    Post,
    ActivityPerMinute,
    TrendingKeyword,
    TrendingHashtag,
    DocumentCounts,
    UnsyncedRows,
  } from "#lib/types/dashboard.js";

  const dashboardApi = DashboardApi.getAPI();

  let stats = $state<DashboardStats>({
    posts: 0,
    likes: 0,
    reposts: 0,
  });

  let mostLikedPosts = $state<Post[]>([]);
  let mostRepostedPosts = $state<Post[]>([]);
  let activities = $state<ActivityPerMinute[]>([]);
  let keywords = $state<TrendingKeyword[]>([]);
  let hashtags = $state<TrendingHashtag[]>([]);

  let documentCounts = $state<DocumentCounts>({
    posts: 0,
    dashboard: 0,
    hashtags: 0,
    keywords: 0,
    activity: 0,
  });

  let unsyncedRows = $state<UnsyncedRows>({
    posts: 0,
    likes: 0,
    reposts: 0,
  });

  let lastSeq = $state(0);
  let loading = $state(true);
  let error = $state("");

  onMount(async () => {
    try {
      const [
        statsData,
        likedPostsData,
        repostedPostsData,
        activityData,
        keywordsData,
        hashtagsData,
        documentCountsData,
        unsyncedRowsData,
        lastSeqData,
      ] = await Promise.all([
        dashboardApi.getDashboardStats(),
        dashboardApi.getMostLikedPosts(),
        dashboardApi.getMostRepostedPosts(),
        dashboardApi.getActivityPerMinute(),
        dashboardApi.getKeywords(),
        dashboardApi.getHashtags(),
        dashboardApi.getDocumentCount(),
        dashboardApi.getUnsyncedRows(),
        dashboardApi.getLastSeq(),
      ]);

      stats = statsData;
      mostLikedPosts = likedPostsData;
      mostRepostedPosts = repostedPostsData;
      activities = activityData.reverse();
      keywords = keywordsData;
      hashtags = hashtagsData;
      documentCounts = documentCountsData;
      unsyncedRows = unsyncedRowsData;
      lastSeq = lastSeqData.last_seq;
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
      error =
        "Failed to load dashboard data. Make sure the API server is running.";
    } finally {
      loading = false;
    }
  });
</script>

<svelte:head>
  <title>Bluesky Dashboard</title>
  <meta name="description" content="Live analytics dashboard for Bluesky" />
</svelte:head>

<main class="min-h-screen bg-slate-950 p-6 text-white">
  <div class="mx-auto max-w-7xl">
    <header class="mb-8">
      <h1 class="text-3xl font-bold">Bluesky Dashboard</h1>
      <p class="mt-2 text-slate-400">Live analytics and pipeline monitoring</p>
    </header>

    {#if loading}
      <p class="text-slate-400">Loading dashboard...</p>
    {:else if error}
      <p class="text-red-400">{error}</p>
    {:else}
      <section
        class="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        <StatCard title="Total Posts" value={stats.posts} />
        <StatCard title="Total Likes" value={stats.likes} />
        <StatCard title="Total Reposts" value={stats.reposts} />
      </section>

      <section class="mb-8">
        <ActivityChart {activities} />
      </section>

      <section class="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RankingList
          title="Trending Keywords"
          items={keywords.map((item) => item.keyword)}
        />

        <RankingList
          title="Trending Hashtags"
          items={hashtags.map((item) => item.hashtag)}
        />
      </section>

      <section class="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PostList
          title="Most Liked Posts"
          posts={mostLikedPosts}
          countType="likes"
        />

        <PostList
          title="Most Reposted Posts"
          posts={mostRepostedPosts}
          countType="reposts"
        />
      </section>

      <section class="mb-8">
        <h2 class="mb-4 text-xl font-semibold">Pipeline Monitoring</h2>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard title="MongoDB Posts" value={documentCounts.posts} />
          <StatCard
            title="MongoDB Dashboard"
            value={documentCounts.dashboard}
          />
          <StatCard title="MongoDB Hashtags" value={documentCounts.hashtags} />
          <StatCard title="MongoDB Keywords" value={documentCounts.keywords} />
          <StatCard title="MongoDB Activity" value={documentCounts.activity} />
          <StatCard title="Last Jetstream Sequence" value={lastSeq} />
        </div>

        <h3 class="mb-4 mt-8 text-lg font-semibold">
          Unsynced PostgreSQL Rows
        </h3>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard title="Unsynced Posts" value={unsyncedRows.posts} />
          <StatCard title="Unsynced Likes" value={unsyncedRows.likes} />
          <StatCard title="Unsynced Reposts" value={unsyncedRows.reposts} />
        </div>
      </section>
    {/if}
  </div>
</main>
