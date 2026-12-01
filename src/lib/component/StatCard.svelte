<script lang="ts">
  interface Props {
    title: string;
    value: number;
  }

  let { title, value }: Props = $props();
</script>

<div class="rounded-lg bg-slate-800 p-5">
  <h2 class="text-sm text-slate-400">{title}</h2>

  <p class="mt-2 text-3xl font-bold text-white">
    {value.toLocaleString()}
  </p>
</div>
