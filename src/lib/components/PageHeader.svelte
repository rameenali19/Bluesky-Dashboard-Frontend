<script lang="ts">
	let { title, subtitle }: { title: string; subtitle: string } = $props();
</script>

<div class=" flex flex-col gap-2">
	<h1 class="text-3xl font-bold text-[#17384A]">{title}</h1>
	<p class="text-sm text-[#56627F]">{subtitle}</p>
</div>
