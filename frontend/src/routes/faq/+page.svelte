<script lang="ts">
	import { onMount } from 'svelte';
	import { api, apiErrorMessage } from '$lib/api';
	import { notice } from '$lib/notice.svelte';
	import { getMe } from '$lib/session';
	import type { FAQUpdatePayload, SummaryListItem } from '$lib/types';
	import {
		activeOutlineClass,
		isTableView,
		isCardView,
		joinDateTime,
		selectionCountLabel,
		excerpt,
		modalOpenClass
	} from '$lib/display';
	import { PAGE_SIZE, totalPagesFor, pagedSlice } from '$lib/pagination';
	import Pagination from '$lib/components/Pagination.svelte';
	import { asFAQUpdate } from '$lib/sse';
	import Trash2 from 'lucide-svelte/icons/trash-2';

	const VIEW_MODE_KEY = 'solvi.faq.viewMode';

	let summaries = $state<SummaryListItem[]>([]);
	let filter = $state('');
	let viewMode = $state<'table' | 'card'>('table');
	let selectedTags = $state<string[]>([]);
	let page = $state(1);
	let selectedSummary = $state<SummaryListItem | null>(null);
	let showDetailModal = $state(false);
	let showDeleteModal = $state(false);
	let deleting = $state(false);

	let me = $derived(getMe());
	let isAdmin = $derived(Boolean(me?.isAdmin));

	let availableTags = $derived.by(() => {
		const tags = new Set<string>();
		for (const item of summaries) {
			for (const tag of item.tags || []) tags.add(tag);
		}
		return [...tags].sort((a, b) => a.localeCompare(b, 'ja'));
	});

	let visibleSummaries = $derived.by(() => {
		let items = [...summaries];
		const keyword = filter.trim().toLowerCase();
		if (keyword) {
			items = items.filter(
				(item) =>
					item.title?.toLowerCase().includes(keyword) ||
					item.content?.toLowerCase().includes(keyword) ||
					item.answer?.toLowerCase().includes(keyword)
			);
		}
		if (selectedTags.length) {
			items = items.filter((item) =>
				(item.tags || []).some((t) => selectedTags.includes(t))
			);
		}
		return items;
	});

	let totalPages = $derived(totalPagesFor(visibleSummaries.length, PAGE_SIZE));
	let pagedItems = $derived(pagedSlice(visibleSummaries, page, PAGE_SIZE));

	function applyFAQUpdate(detail: FAQUpdatePayload) {
		if (!detail) return;
		const summary = detail.summary;
		const summaryUUID = summary?.uuid;
		if (detail.supportStatus === 'done' && summaryUUID && summary) {
			const idx = summaries.findIndex((s) => s.uuid === summaryUUID);
			if (idx >= 0) {
				summaries = [
					...summaries.slice(0, idx),
					summary,
					...summaries.slice(idx + 1)
				];
			} else {
				summaries = [summary, ...summaries];
			}
			if (selectedSummary?.uuid === summaryUUID && showDetailModal) {
				selectedSummary = summary;
			}
			return;
		}
		if (summaryUUID) {
			summaries = summaries.filter((s) => s.uuid !== summaryUUID);
			if (selectedSummary?.uuid === summaryUUID) {
				showDetailModal = false;
				showDeleteModal = false;
				selectedSummary = null;
			}
		}
	}

	onMount(async () => {
		const saved = localStorage.getItem(VIEW_MODE_KEY);
		if (saved === 'table' || saved === 'card') viewMode = saved;
		summaries = await api<SummaryListItem[]>('GET', '/api/v1/faqs');
		const onFaq = (e: Event) => applyFAQUpdate(asFAQUpdate((e as CustomEvent).detail));
		window.addEventListener('update-faq', onFaq);
		return () => window.removeEventListener('update-faq', onFaq);
	});

	$effect(() => {
		filter;
		selectedTags;
		page = 1;
	});

	function setViewMode(mode: 'table' | 'card') {
		viewMode = mode;
		localStorage.setItem(VIEW_MODE_KEY, mode);
	}

	async function confirmDelete() {
		if (deleting || !selectedSummary?.uuid) return;
		deleting = true;
		try {
			await api('DELETE', `/api/v1/faqs/${selectedSummary.uuid}`);
			const uuid = selectedSummary.uuid;
			summaries = summaries.filter((s) => s.uuid !== uuid);
			showDeleteModal = false;
			showDetailModal = false;
			selectedSummary = null;
			notice.show({ message: 'FAQを削除しました', type: 'success' });
		} catch (e) {
			notice.show({ message: apiErrorMessage(e, '削除に失敗しました'), type: 'error' });
		} finally {
			deleting = false;
		}
	}
</script>

<svelte:head><title>FAQ - Solvi</title></svelte:head>

<div class="mb-4 flex w-full flex-wrap items-center justify-between gap-3">
	<div class="join">
		<button
			type="button"
			class="btn btn-sm join-item {activeOutlineClass(isTableView(viewMode))}"
			onclick={() => setViewMode('table')}>表</button>
		<button
			type="button"
			class="btn btn-sm join-item {activeOutlineClass(isCardView(viewMode))}"
			onclick={() => setViewMode('card')}>カード</button>
	</div>
</div>

<div
	class="mb-4 flex flex-col gap-3 rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm xl:flex-row xl:items-end">
	<div class="w-full shrink-0 xl:w-2/3">
		<input
			type="search"
			class="input input-bordered w-full placeholder-base-content/60"
			placeholder="キーワードで絞り込み（タイトル・質問・回答）"
			bind:value={filter} />
	</div>
	{#if availableTags.length > 0}
		<div class="form-control min-w-0 flex-1">
			<span class="label py-1"><span class="label-text text-xs">タグ</span></span>
			<div class="dropdown w-full max-w-md">
				<div
					tabindex="0"
					role="button"
					class="select select-bordered select-sm flex w-full items-center justify-between gap-2">
					<span class="truncate">{selectionCountLabel(selectedTags.length)}</span>
				</div>
				<ul
					tabindex="0"
					role="menu"
					class="dropdown-content menu z-10 mt-1 max-h-60 w-full min-w-52 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-box border border-base-300 bg-base-100 p-2 shadow">
					{#each availableTags as tag (tag)}
						<li role="none">
							<label class="flex cursor-pointer items-center gap-2 px-2 py-1">
								<input
									type="checkbox"
									class="checkbox checkbox-sm"
									checked={selectedTags.includes(tag)}
									onchange={() => {
										selectedTags = selectedTags.includes(tag)
											? selectedTags.filter((t) => t !== tag)
											: [...selectedTags, tag];
									}} />
								<span class="min-w-0 break-all text-sm">{tag}</span>
							</label>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	{/if}
</div>

{#if isTableView(viewMode)}
	<div class="max-w-full overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm">
		<table class="table">
			<thead>
				<tr>
					<th>登録日時</th>
					<th>タイトル</th>
					<th>質問内容</th>
					<th>回答</th>
					<th>タグ</th>
					<th>参照</th>
					{#if isAdmin}<th></th>{/if}
				</tr>
			</thead>
			<tbody>
				{#each pagedItems as item (item.uuid)}
					<tr
						class="cursor-pointer hover:bg-base-200/60"
						onclick={() => {
							selectedSummary = item;
							showDetailModal = true;
						}}>
						<td class="whitespace-nowrap text-sm">{joinDateTime(item.createdDate, item.createdTime)}</td>
						<td class="max-w-[12rem] font-medium"><span class="line-clamp-2">{item.title}</span></td>
						<td class="max-w-[16rem] text-sm"><span class="line-clamp-2">{excerpt(item.content, 60)}</span></td>
						<td class="max-w-[16rem] text-sm"><span class="line-clamp-2">{excerpt(item.answer, 60)}</span></td>
						<td>
							<div class="flex flex-wrap gap-1">
								{#each item.tags || [] as tag (tag)}
									<span class="badge badge-outline badge-sm">{tag}</span>
								{/each}
							</div>
						</td>
						<td class="text-sm">{(item.references || []).length}件</td>
						{#if isAdmin}
							<td class="text-right">
								<button
									type="button"
									class="btn btn-ghost btn-xs text-error"
									onclick={(e) => {
										e.stopPropagation();
										selectedSummary = item;
										showDeleteModal = true;
									}}>
									<Trash2 class="h-4 w-4" />
								</button>
							</td>
						{/if}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{:else}
	<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
		{#each pagedItems as item (item.uuid)}
			<button
				type="button"
				class="card border border-base-300 bg-base-100 text-left shadow-sm transition hover:shadow-md"
				onclick={() => {
					selectedSummary = item;
					showDetailModal = true;
				}}>
				<div class="card-body gap-2">
					<p class="text-xs text-base-content/60">
						{joinDateTime(item.createdDate, item.createdTime)}
					</p>
					<h2 class="card-title text-base">{item.title}</h2>
					<p class="line-clamp-3 text-sm">{excerpt(item.content)}</p>
				</div>
			</button>
		{/each}
	</div>
{/if}

<Pagination page={page} {totalPages} onPage={(n) => (page = n)} />

{#if visibleSummaries.length === 0}
	<p class="mt-8 text-center text-sm text-base-content/50">FAQがありません</p>
{/if}

<div class="modal backdrop-blur-sm {modalOpenClass(showDetailModal)}">
	{#if selectedSummary}
		<div class="modal-box max-w-2xl rounded-2xl shadow-2xl">
			<h3 class="text-lg font-bold">{selectedSummary.title}</h3>
			<p class="mt-1 text-xs text-base-content/60">
				{joinDateTime(selectedSummary.createdDate, selectedSummary.createdTime)} に投稿された質問の要約です
			</p>
			<div class="mt-4 space-y-4 text-sm">
				<div>
					<p class="font-semibold text-base-content/70">質問</p>
					<p class="whitespace-pre-wrap">{selectedSummary.content}</p>
				</div>
				<div>
					<p class="font-semibold text-base-content/70">回答</p>
					<p class="whitespace-pre-wrap">{selectedSummary.answer}</p>
				</div>
				{#if selectedSummary.tags?.length}
					<div class="flex flex-wrap gap-1">
						{#each selectedSummary.tags as tag (tag)}
							<span class="badge badge-outline badge-sm">{tag}</span>
						{/each}
					</div>
				{/if}
				{#if selectedSummary.references?.length}
					<ul class="list-decimal space-y-1 pl-5">
						{#each selectedSummary.references as ref, idx (ref.url + idx)}
							<li>
								<a class="link link-primary" href={ref.url} target="_blank" rel="noopener">{ref.name}</a>
							</li>
						{/each}
					</ul>
				{/if}
			</div>
			<div class="modal-action">
				<button type="button" class="btn" onclick={() => (showDetailModal = false)}>閉じる</button>
			</div>
		</div>
	{/if}
	<button
		type="button"
		class="modal-backdrop bg-opacity-100"
		onclick={() => (showDetailModal = false)}
		aria-label="閉じる"></button>
</div>

<div class="modal backdrop-blur-sm {modalOpenClass(showDeleteModal)}">
	<div class="modal-box rounded-2xl shadow-2xl">
		<h3 class="font-bold text-lg">FAQの削除</h3>
		<p class="text-sm">このFAQを削除しますか？</p>
		<div class="modal-action">
			<button type="button" class="btn btn-ghost" onclick={() => (showDeleteModal = false)} disabled={deleting}
				>キャンセル</button>
			<button type="button" class="btn btn-error" onclick={confirmDelete} disabled={deleting}>削除</button>
		</div>
	</div>
	<button
		type="button"
		class="modal-backdrop bg-opacity-100"
		onclick={() => !deleting && (showDeleteModal = false)}
		aria-label="閉じる"></button>
</div>