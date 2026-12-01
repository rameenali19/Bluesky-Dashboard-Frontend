
<script lang="ts">
    import type { Post } from "#lib/types/dashboard.js";

    interface Props {
        title: string;
        posts: Post[];
        countType: "likes" | "reposts" | "popular";
    }

    interface OriginalPost {
        text: string;
        handle: string;
        displayName?: string;
        url: string;
    }

    let { title, posts, countType }: Props = $props();

    let originalPosts = $state<Record<string, OriginalPost>>({});
    let requestVersion = 0;

    function getBlueskyUrl(uri: string) {
        const parts = uri.replace("at://", "").split("/");

        if (parts.length < 3) {
            return "https://bsky.app";
        }

        return `https://bsky.app/profile/${encodeURIComponent(parts[0])}/post/${encodeURIComponent(parts[2])}`;
    }

    function getPopularityScore(post: Post) {
        return (post.like_count ?? 0) + (post.repost_count ?? 0);
    }

    $effect(() => {
        const currentPosts = posts;
        const currentVersion = ++requestVersion;

        async function fetchOriginalPosts() {
            if (currentPosts.length === 0) {
                originalPosts = {};
                return;
            }

            const results = await Promise.all(
                currentPosts.map(async (post) => {
                    const uri = post._id;

                    try {
                        const response = await fetch(
                            `https://public.api.bsky.app/xrpc/app.bsky.feed.getPostThread?uri=${encodeURIComponent(uri)}&depth=0`
                        );

                        if (!response.ok) {
                            throw new Error(`Bluesky API returned ${response.status}`);
                        }

                        const data = await response.json();
                        const original = data.thread.post;

                        return {
                            uri,
                            original: {
                                text: original.record?.text ?? post.text ?? "Post text unavailable.",
                                handle: original.author?.handle ?? "Unknown author",
                                displayName: original.author?.displayName,
                                url: getBlueskyUrl(uri),
                            },
                        };
                    } catch (err) {
                        console.error("Failed to fetch Bluesky post:", uri, err);

                        return {
                            uri,
                            original: {
                                text: post.text ?? "Unable to load original post.",
                                handle: "Original post unavailable",
                                url: getBlueskyUrl(uri),
                            },
                        };
                    }
                })
            );

            if (currentVersion !== requestVersion) return;

            const updatedPosts: Record<string, OriginalPost> = {};

            for (const result of results) {
                updatedPosts[result.uri] = result.original;
            }

            originalPosts = updatedPosts;
        }

        fetchOriginalPosts();
    });
</script>

<div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <h2 class="mb-5 border-b border-slate-200 pb-4 text-lg font-bold text-slate-900">
        {title}
    </h2>

    {#if posts.length === 0}
        <p class="text-sm text-slate-500">No posts available.</p>
    {:else}
        <div class="space-y-5">
            {#each posts as post, i (post._id)}
                <article class="overflow-hidden rounded-xl border border-indigo-100 bg-indigo-50/40 shadow-sm">

                    <!-- Post Header -->
                    <div class="flex items-center justify-between border-b border-indigo-100 bg-gradient-to-r from-indigo-50 to-white px-4 py-3">
                        <div>
                            <p class="font-bold text-slate-900">
                                {originalPosts[post._id]?.displayName ||
                                    originalPosts[post._id]?.handle ||
                                    "Loading author..."}
                            </p>

                            <p class="text-sm font-medium text-indigo-600">
                                @{originalPosts[post._id]?.handle ?? "Loading..."}
                            </p>
                        </div>

                        <span class="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">
                            #{i + 1}
                        </span>
                    </div>

                    <!-- Post Content -->
                    <div class="p-4">
                        <div class="rounded-lg border border-slate-100 bg-white p-4">
                            <p class="whitespace-pre-wrap break-words text-sm leading-7 text-slate-700">
                                {originalPosts[post._id]?.text ??
                                    "Loading original post..."}
                            </p>
                        </div>

                        <a
                            href={originalPosts[post._id]?.url ?? getBlueskyUrl(post._id)}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-800 hover:underline"
                        >
                            View original on Bluesky
                            <span aria-hidden="true">↗</span>
                        </a>
                    </div>

                    <!-- Engagement Statistics -->
                    <div class="flex flex-wrap items-center gap-3 border-t border-indigo-100 bg-white px-4 py-3">
                        <span class="rounded-lg border border-rose-100 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700">
                            ♥ {(post.like_count ?? 0).toLocaleString()} Likes
                        </span>

                        <span class="rounded-lg border border-sky-100 bg-sky-50 px-3 py-2 text-xs font-bold text-sky-700">
                            ↻ {(post.repost_count ?? 0).toLocaleString()} Reposts
                        </span>

                        {#if countType === "popular"}
                            <span class="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800">
                                ★ {getPopularityScore(post).toLocaleString()} Popularity Score
                            </span>
                        {/if}
                    </div>
                </article>
            {/each}
        </div>
    {/if}
</div>
