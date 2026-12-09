<script lang="ts">
	import { onMount } from 'svelte';
	import { api, apiErrorMessage } from '$lib/api';
	import { notice } from '$lib/notice.svelte';
	import { getMe } from '$lib/session';
	import { goto } from '$app/navigation';
	import { withBase } from '$lib/path';
	import type { TagStat } from '$lib/types';
	import { PAGE_SIZE, totalPagesFor, pagedSlice } from '$lib/pagination';
	import Pagination from '$lib/components/Pagination.svelte';

	let tags = $state<TagStat[]>([]);
	let filter = $state('');
	let editing = $state('');
	let editName = $state('');
	let page = $state(1);

	let filteredTags = $derived.by(() => {
		const q = filter.trim().toLowerCase();
		if (!q) return tags;
		return tags.filter((t) => t.name.toLowerCase().includes(q));
	});

	let totalPages = $derived(totalPagesFor(filteredTags.length, PAGE_SIZE));
	let pagedItems = $derived(pagedSlice(filteredTags, page, PAGE_SIZE));

	async function reload() {
		tags = await api<TagStat[]>('GET', '/api/v1/tags');
	}

	onMount(async () => {
		const me = getMe();
		if (!me?.isSupporter) {
			goto(withBase('/'));
			return;
		}
		await reload();
	});

	$effect(() => {
		filter;
		page = 1;
	});

	async function saveRename(from: string) {
		try {
			await api('PUT', '/api/v1/tags', { from, to: editName });
			editing = '';
			await reload();
			notice.show({ message: 'タグ名を更新しました', type: 'success' });
		} catch (e) {
			notice.show({ message: apiErrorMessage(e, '更新に失敗しました'), type: 'error' });
		}
	}

	async function deleteTag(name: string) {
		if (!confirm(`「${name}」をすべての質問から削除しますか？`)) return;
		try {
			await api('DELETE', '/api/v1/tags', { name });
			await reload();
			notice.show({ message: 'タグを削除しました', type: 'success' });
		} catch (e) {
			notice.show({ message: apiErrorMessage(e, '削除に失敗しました'), type: 'error' });
		}
	}
</script>

<svelte:head><title>タグ管理 - Solvi</title></svelte:head>

<div class="mb-4 flex w-full flex-wrap items-center justify-between gap-3">
	<input
		type="search"
		class="input input-bordered w-full placeholder-base-content/60"
		placeholder="タグ名で検索"
		bind:value={filter} />
</div>

<div class="overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm">
	<table class="table">
		<thead>
			<tr>
				<th>タグ名</th>
				<th>使用数</th>
				<th class="text-right">操作</th>
			</tr>
		</thead>
		<tbody>
			{#each pagedItems as tag (tag.name)}
				<tr>
					<td>
						{#if editing === tag.name}
							<input type="text" class="input input-bordered input-sm" bind:value={editName} />
						{:else}
							{tag.name}
						{/if}
					</td>
					<td>{tag.count}</td>
					<td class="text-right">
						{#if editing === tag.name}
							<button type="button" class="btn btn-ghost btn-xs" onclick={() => saveRename(tag.name)}
								>保存</button>
							<button
								type="button"
								class="btn btn-ghost btn-xs text-error"
								onclick={() => deleteTag(tag.name)}>削除</button>
							<button type="button" class="btn btn-ghost btn-xs" onclick={() => (editing = '')}
								>取消</button>
						{:else}
							<button
								type="button"
								class="btn btn-ghost btn-xs"
								onclick={() => {
									editing = tag.name;
									editName = tag.name;
								}}>編集</button>
						{/if}
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<Pagination page={page} {totalPages} onPage={(n) => (page = n)} />

{#if filteredTags.length === 0}
	<p class="mt-6 text-center text-sm text-base-content/50">タグがありません</p>
{/if}