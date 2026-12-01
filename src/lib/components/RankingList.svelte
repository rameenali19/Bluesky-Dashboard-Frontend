<script lang="ts">
    interface Props {
        title: string;
        items: string[];
    }

    let { title, items }: Props = $props();
</script>

<div class="rounded-lg bg-slate-800 p-5">
    <h2 class="mb-4 text-lg font-semibold text-white">{title}</h2>

    {#each items as item, i}
        <div class="flex items-center gap-3 border-b border-slate-700 py-3 last:border-0">
            <span class="font-semibold text-slate-400">{i + 1}.</span>
            <span class="text-slate-200">{item}</span>
        </div>
    {/each}
</div>