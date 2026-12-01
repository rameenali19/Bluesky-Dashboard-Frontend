<script lang="ts">
  interface Props {
    title: string;
    value: number | null | undefined;
  }

  let { title, value }: Props = $props();
</script>

<div class="rounded-xl border border-slate-200 bg-white p-5">
  <h2 class="text-sm font-medium text-slate-500">
    {title}
  </h2>

  <p class="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
    {(value ?? 0).toLocaleString()}
  </p>
</div>
