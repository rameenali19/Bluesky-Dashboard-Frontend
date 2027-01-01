<script lang="ts">
	import PostgresLogo from '../assets/images/postgres_logo.png';
	import { RefreshCcw, Database, SquareText, RotateCcwSquare, Heart } from '@lucide/svelte';
	import NumberFlow from '@number-flow/svelte';

	let {
		unsyncedPosts,
		unsyncedReposts,
		unsyncedLikes,
		totalPosts,
		totalLikes,
		totalReposts
	}: {
		unsyncedPosts: Number;
		unsyncedReposts: Number;
		unsyncedLikes: Number;
		totalPosts: Number;
		totalLikes: Number;
		totalReposts: Number;
	} = $props();

	const postgresData = $derived([
		{
			text: 'Unsynced (Pending Sync)',
			explanation: 'Records waiting to be processed by the CDC pipeline',
			likes: unsyncedLikes,
			posts: unsyncedPosts,
			reposts: unsyncedReposts,
			type: 'Unsynced',
			icon: RefreshCcw,
			bgColor: 'bg-[#FEF7F7]',
			borderColor: 'border-[#EBCFD4]',
			iconColor: '#F24747',
			iconBg: 'bg-[#FFDBDA]'
		},
		{
			text: 'Total Records',
			explanation: 'Total records in PostgreSQL (source of truth)',
			likes: totalLikes,
			posts: totalPosts,
			reposts: totalReposts,
			type: 'Total',
			icon: Database,
			bgColor: 'bg-[#F5FBF7]',
			borderColor: 'border-[#CBE5D9]',
			iconColor: '#1686FD',
			iconBg: 'bg-[#D7EBFF]'
		}
	]);

	const icons: {
		icon: typeof Heart;
		iconColor: string;
		iconBg: string;
		text: string;
		key: 'likes' | 'posts' | 'reposts';
	}[] = [
		{
			icon: Heart,
			iconColor: '#F24747',
			iconBg: 'bg-[#FFDBDA]',
			text: 'Likes',
			key: 'likes'
		},
		{
			icon: SquareText,
			iconColor: '#1686FD',
			iconBg: 'bg-[#D7EBFF]',
			text: 'Posts',
			key: 'posts'
		},
		{
			icon: RotateCcwSquare,
			iconColor: '#2E8769',
			iconBg: 'bg-[#C7F7E7]',
			text: 'Reposts',
			key: 'reposts'
		}
	];
</script>

<div class="flex h-90 w-full flex-col gap-4 rounded-xl border border-[#DFE3F5] px-5 py-4 shadow">
	<div class="flex items-center gap-3">
		<img src={PostgresLogo} alt="Postgres Logo" class="h-9 w-9" />
		<div class="flex flex-col gap-1">
			<h1 class="text-lg font-bold text-[#17384A]">PostgreSQL Pipeline Status</h1>
			<h1 class="text-sm text-[#56627F]">
				Track unsynced data and total records from your source database.
			</h1>
		</div>
	</div>

	<div class="flex items-center gap-3">
		{#each postgresData as item}
			<div
				class={`${item.bgColor} ${item.borderColor} w-full rounded-lg ${item.borderColor} flex h-65 flex-col gap-7 border p-5`}
			>
				<div class="flex items-center gap-3">
					<div class={`flex h-10 w-10 items-center justify-center ${item.iconBg} rounded-lg`}>
						<item.icon color={item.iconColor} size={24} />
					</div>
					<div class="flex flex-col gap-2">
						<h1 class="text-lg font-bold text-[#17384A]">{item.text}</h1>
						<h1 class="text-xs font-semibold text-[#56627F]">{item.explanation}</h1>
					</div>
				</div>

				<div class="item-center flex gap-2">
					{#each icons as iconItem}
						<div class="flex w-full flex-col items-center gap-2">
							<div
								class={`flex h-10 w-10 items-center justify-center ${iconItem.iconBg} rounded-lg`}
							>
								<iconItem.icon color={iconItem.iconColor} size={24} />
							</div>
							<h1 class="text-xs font-semibold text-[#56627F]">{iconItem.text}</h1>
							<h1 class="text-lg font-bold text-[#17384A]">
								<NumberFlow
									value={item[iconItem.key]}
									trend={0}
									format={{ notation: 'compact', compactDisplay: 'short' }}
								/>
							</h1>
							<h1 class="text-xs font-semibold text-[#56627F]">{item.type}</h1>
						</div>
					{/each}
				</div>
			</div>
		{/each}
	</div>
</div>
