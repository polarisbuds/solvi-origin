<script lang="ts">
	import { pageWindow } from '$lib/pagination';

	let {
		page,
		totalPages,
		onPage
	}: {
		page: number;
		totalPages: number;
		onPage: (n: number) => void;
	} = $props();

	let items = $derived(pageWindow(page, totalPages));
</script>

{#if totalPages > 1}
	<div class="mt-4 flex justify-center">
		<div class="join">
			<button
				type="button"
				class="join-item btn btn-sm"
				disabled={page <= 1}
				onclick={() => onPage(page - 1)}>«</button>
			{#each items as item (item.key)}
				<button
					type="button"
					class="join-item btn btn-sm {!item.ellipsis && item.page === page
						? 'btn-active'
						: ''}"
					disabled={item.ellipsis}
					onclick={() => item.page && onPage(item.page)}>{item.label}</button>
			{/each}
			<button
				type="button"
				class="join-item btn btn-sm"
				disabled={page >= totalPages}
				onclick={() => onPage(page + 1)}>»</button>
		</div>
	</div>
{/if}