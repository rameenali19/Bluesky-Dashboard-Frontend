<script lang="ts">
    interface Props {
        title: string;
        items: string[];
    }

    let { title, items }: Props = $props();
</script>

<div class="rounded-xl border border-slate-200 bg-white p-5">
    <h2 class="mb-4 text-lg font-semibold text-slate-900">
        {title}
    </h2>

    {#if items.length === 0}
        <p class="text-sm text-slate-500">No data available.</p>
    {:else}
        {#each items as item, i}
            <div
                class="flex items-center gap-3 border-b border-slate-100 py-3 last:border-0"
            >
                <span class="text-sm font-medium text-slate-400">
                    {i + 1}.
                </span>

                <span class="text-sm text-slate-700">
                    {item}
                </span>
            </div>
        {/each}
    {/if}
</div>
