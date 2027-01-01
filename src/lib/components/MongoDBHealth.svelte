<script lang="ts">
	import mongodbLogo from '../assets/images/mongodb_logo.png';
	import { FileText, Hash, Tags, ChartNoAxesCombined } from '@lucide/svelte';
	import NumberFlow from '@number-flow/svelte';

	let {
		mongoDBData,
		postCount
	}: {
		mongoDBData: { keywords: number; hashtags: number; activity: number; dashboard: number };
		postCount: number;
	} = $props();

	const documents = $derived([
		{
			text: 'Posts',
			count: postCount,
			icon: FileText,
			iconColor: '#1686FD',
			iconBg: 'bg-[#D7EBFF]',
			borderColor: 'border-[#C9DDED]',
			backgroundColor: 'bg-[#F7FBFE]'
		},
		{
			text: 'Trending Keywords',
			count: mongoDBData.keywords,
			icon: Hash,
			iconColor: '#764FCC',
			iconBg: 'bg-[#E7DFFF]',
			borderColor: 'border-[#D8CEEB]',
			backgroundColor: 'bg-[#F9F8FD]'
		},
		{
			text: 'Trending Hashtags',
			count: mongoDBData.hashtags,
			icon: Tags,
			iconColor: '#2E8769',
			iconBg: 'bg-[#C7F7E7]',
			borderColor: 'border-[#CBE5D9]',
			backgroundColor: 'bg-[#F7FCFA]'
		},
		{
			text: 'Activity Per Minute',
			count: mongoDBData.activity,
			icon: ChartNoAxesCombined,
			iconColor: '#F24747',
			iconBg: 'bg-[#FFDBDA]',
			borderColor: 'border-[#EBCFD4]',
			backgroundColor: 'bg-[#FEF9FA]'
		},
		{
			text: 'Dashboard Stats',
			count: mongoDBData.dashboard,
			icon: FileText,
			iconColor: '#243A59',
			iconBg: 'bg-[#E2EAF2]',
			borderColor: 'border-[#D3DDE6]',
			backgroundColor: 'bg-[#F9FBFC]'
		}
	]);
</script>

<div class="flex h-73 w-full flex-col gap-4 rounded-xl border border-[#DFE3F5] px-5 py-4 shadow">
	<div class="flex">
		<img src={mongodbLogo} alt="MongoDB Logo" class="h-11 w-11" />
		<div class="flex flex-col gap-1">
			<h1 class="text-lg font-bold text-[#17384A]">MongoDB Documents</h1>
			<h1 class="text-sm text-[#56627F]">Current document counts in your analytical database.</h1>
		</div>
	</div>

	<div class="flex items-center justify-around gap-3">
		{#each documents as item}
			<div
				class={`w-full p-3 ${item.backgroundColor} ${item.borderColor} flex flex-col gap-1 rounded-lg border `}
			>
				<div
					class={`flex flex-col items-center justify-center ${item.iconBg} h-12 w-12 rounded-lg `}
				>
					<item.icon color={item.iconColor} size={27} />
				</div>
				<h1 class="mb-1 text-sm font-semibold text-[#56627F]">{item.text}</h1>
				<h1 class="text-2xl font-bold text-[#17384A]">
					<NumberFlow
						value={item.count}
						trend={0}
						format={{ notation: 'compact', compactDisplay: 'short' }}
					/>
				</h1>
				<h1 class="mt-1 mb-1 text-sm text-[#56627F]">Total Documents</h1>
			</div>
		{/each}
	</div>
</div>
