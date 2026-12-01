<script lang="ts">
  import type { Post } from "#lib/types/dashboard.js";

  interface Props {
    title: string;
    posts: Post[];
    countType: "likes" | "reposts";
  }

  let { title, posts, countType }: Props = $props();
</script>

<div class="rounded-xl border border-slate-700 bg-slate-800 p-5">
  <h2 class="mb-4 text-lg font-semibold text-white">
    {title}
  </h2>

  {#if posts.length === 0}
    <p class="text-sm text-slate-400">No posts available.</p>
  {:else}
    {#each posts as post}
      <div class="border-b border-slate-700 py-4 last:border-0">
        <p class="text-sm text-slate-200">
          {post.text || "No post text available."}
        </p>

        <p class="mt-2 text-xs text-slate-400">
          {countType === "likes"
            ? `${(post.like_count ?? 0).toLocaleString()} likes`
            : `${(post.repost_count ?? 0).toLocaleString()} reposts`}
        </p>
      </div>
    {/each}
  {/if}
</div>
