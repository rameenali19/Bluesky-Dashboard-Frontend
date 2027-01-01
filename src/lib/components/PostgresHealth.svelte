<script lang="ts">
	import PostgresLogo from '../assets/images/postgres_logo.png';
	import { RefreshCcw, Database } from '@lucide/svelte';

	const postgresData = $derived([
		{
			text: 'Unsynced (Pending Sync)',
			explanation: 'Records waiting to be processed by the CDC pipeline',
			likes: 0,
			posts: 0,
			reposts: 0,
			type: 'Unsyned',
			icon: RefreshCcw,
			bgColor: 'bg-[#FEF7F7]',
			borderColor: 'border-[#EBCFD4]'
		},
		{
			text: 'Total Records',
			explanation: 'Total records in PostgreSQL (source of truth)',
			likes: 0,
			posts: 0,
			reposts: 0,
			type: 'Total',
			icon: Database,
			bgColor: 'bg-[#F5FBF7]',
			borderColor: 'border-[#CBE5D9]'
		}
	]);
</script>

<div class="flex h-85 w-full flex-col gap-4 rounded-xl border border-[#DFE3F5] px-5 py-4 shadow">
	<div class="flex items-center gap-3">
		<img src={PostgresLogo} alt="Postgres Logo" class="h-9 w-9" />
		<div class="flex flex-col gap-1">
			<h1 class="text-lg font-bold text-[#17384A]">PostgreSQL Pipeline Status</h1>
			<h1 class="text-sm text-[#56627F]">
				Track unsynced data and total records from your source database.
			</h1>
		</div>
	</div>

	<div class="flex items-center gap-3"></div>
</div>
