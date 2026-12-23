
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

    // Extract data from either a direct response or a response envelope.
    function extractData<T>(response: any): T {
        return response?.data !== undefined
            ? response.data
            : response;
    }

    // Ensure the API returned an array.
    function extractArray<T>(response: any, name: string): T[] {
        const data = extractData<T[]>(response);

        if (!Array.isArray(data)) {
            throw new Error(`${name} API did not return an array.`);
        }

        return data;
    }

    let stats = $state<DashboardStats>({
        posts: 0,
        likes: 0,
        reposts: 0,
    });

    let mostLikedPosts = $state<Post[]>([]);
    let mostRepostedPosts = $state<Post[]>([]);
    let topPopularPosts = $state<Post[]>([]);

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

    let loading = $state(true);
    let error = $state("");

    onMount(async () => {
        try {
            const [
                statsResponse,
                likedPostsResponse,
                repostedPostsResponse,
                activityResponse,
                keywordsResponse,
                hashtagsResponse,
                documentCountsResponse,
                unsyncedRowsResponse,
            ] = await Promise.all([
                dashboardApi.getDashboardStats(),
                dashboardApi.getMostLikedPosts(),
                dashboardApi.getMostRepostedPosts(),
                dashboardApi.getActivityPerMinute(),
                dashboardApi.getKeywords(),
                dashboardApi.getHashtags(),
                dashboardApi.getDocumentCount(),
                dashboardApi.getUnsyncedRows(),
            ]);

            stats = extractData<DashboardStats>(statsResponse);

            mostLikedPosts = extractArray<Post>(
                likedPostsResponse,
                "Most liked posts"
            );

            mostRepostedPosts = extractArray<Post>(
                repostedPostsResponse,
                "Most reposted posts"
            );

            activities = extractArray<ActivityPerMinute>(
                activityResponse,
                "Activity"
            ).reverse();

            keywords = extractArray<TrendingKeyword>(
                keywordsResponse,
                "Keywords"
            );

            hashtags = extractArray<TrendingHashtag>(
                hashtagsResponse,
                "Hashtags"
            );

            // Use dashboard statistics for the total post count.
            documentCounts = {
                ...extractData<DocumentCounts>(documentCountsResponse),
                posts: stats.posts,
            };

            unsyncedRows = extractData<UnsyncedRows>(
                unsyncedRowsResponse
            );

            // Combine both post lists.
            const combinedPosts: Post[] = [
                ...mostLikedPosts,
                ...mostRepostedPosts,
            ];

            // Remove duplicate posts using their post URI.
            const uniquePosts = Array.from(
                new Map(
                    combinedPosts.map((post) => [
                        post._id,
                        post,
                    ])
                ).values()
            );

            // Calculate popularity using likes + reposts.
            topPopularPosts = uniquePosts
                .sort((a, b) => {
                    const scoreA =
                        (a.like_count ?? 0) +
                        (a.repost_count ?? 0);

                    const scoreB =
                        (b.like_count ?? 0) +
                        (b.repost_count ?? 0);

                    return scoreB - scoreA;
                })
                .slice(0, 2);

        } catch (err) {
            console.error("Failed to load dashboard data:", err);

            error = err instanceof Error
                ? err.message
                : "Failed to load dashboard data. Check your API server.";

        } finally {
            loading = false;
        }
    });
</script>

<svelte:head>
    <title>Bluesky Dashboard</title>
    <meta
        name="description"
        content="Live analytics dashboard for Bluesky"
    />
</svelte:head>

<main class="min-h-screen bg-white px-6 py-8 text-slate-900">
    <div class="mx-auto max-w-7xl">

        <header class="mb-10 border-b border-slate-200 pb-6">
            <h1 class="text-3xl font-bold tracking-tight">
                Bluesky Dashboard
            </h1>

            <p class="mt-2 text-sm text-slate-500">
                Live analytics and pipeline monitoring
            </p>
        </header>

        {#if loading}
            <p class="text-slate-500">Loading dashboard...</p>

        {:else if error}
            <p class="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
                {error}
            </p>

        {:else}

            <!-- Dashboard Statistics -->
            <section class="mb-10">
                <h2 class="mb-4 text-lg font-semibold">
                    Overview
                </h2>

                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <StatCard title="Total Posts" value={stats.posts} />
                    <StatCard title="Total Likes" value={stats.likes} />
                    <StatCard title="Total Reposts" value={stats.reposts} />
                </div>
            </section>

            <!-- Activity Chart -->
            <section class="mb-10">
                <ActivityChart {activities} />
            </section>

            <!-- Trending -->
            <section class="mb-10">
                <h2 class="mb-4 text-lg font-semibold">
                    Trending
                </h2>

                <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <RankingList
                        title="Trending Keywords"
                        items={keywords.map((item) => item.keyword)}
                    />

                    <RankingList
                        title="Trending Hashtags"
                        items={hashtags.map((item) => item.hashtag)}
                    />
                </div>
            </section>

            <!-- Most Popular Posts -->
            <section class="mb-10">
                <h2 class="mb-4 text-lg font-semibold">
                    Top 2 Most Popular Posts
                </h2>

                <PostList
                    title="Highest Combined Engagement"
                    posts={topPopularPosts}
                    countType="popular"
                />
            </section>

            <!-- Most Liked and Reposted Posts -->
            <section class="mb-10">
                <h2 class="mb-4 text-lg font-semibold">
                    Popular Posts
                </h2>

                <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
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
                </div>
            </section>

            <!-- Pipeline Monitoring -->
            <section class="mb-10">
                <h2 class="mb-4 text-lg font-semibold">
                    Pipeline Monitoring
                </h2>

                <h3 class="mb-3 text-sm font-medium text-slate-500">
                    MongoDB Document Counts
                </h3>

                <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <StatCard title="Posts" value={documentCounts.posts} />
                    <StatCard title="Dashboard" value={documentCounts.dashboard} />
                    <StatCard title="Hashtags" value={documentCounts.hashtags} />
                    <StatCard title="Keywords" value={documentCounts.keywords} />
                    <StatCard title="Activity" value={documentCounts.activity} />
                </div>

                <h3 class="mb-3 mt-8 text-sm font-medium text-slate-500">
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
