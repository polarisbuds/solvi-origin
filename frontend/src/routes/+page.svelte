<script lang="ts">
	import { onMount } from 'svelte';
	import { api } from '$lib/api';
	import { withBase } from '$lib/path';
	import { getMe } from '$lib/session';
	import type { QuestionListItem } from '$lib/types';
	import {
		STATUS_OPTIONS,
		statusLabel,
		statusBadge,
		rowClass,
		cardClass,
		compareDate,
		formatDue
	} from '$lib/question-helpers';
	import {
		activeOutlineClass,
		isTableView,
		isCardView,
		joinDateTime,
		selectionCountLabel
	} from '$lib/display';
	import { PAGE_SIZE, totalPagesFor, pagedSlice } from '$lib/pagination';
	import Pagination from '$lib/components/Pagination.svelte';
	import { fetchUserIcon } from '$lib/user-icon';
	import { asQuestionListItem } from '$lib/sse';
	import Plus from 'lucide-svelte/icons/plus';
	import { goto } from '$app/navigation';

	const VIEW_MODE_KEY = 'solvi.home.viewMode';

	let questions = $state<QuestionListItem[]>([]);
	let filter = $state('');
	let viewMode = $state<'table' | 'card'>('table');
	let sortDir = $state('created.desc');
	let selectedDues = $state<string[]>([]);
	let selectedTags = $state<string[]>([]);
	let selectedStatuses = $state<string[]>([]);
	let showNotRequired = $state(false);
	let showOnlyMyQuestion = $state(false);
	let page = $state(1);
	let resolvedUserIcons = $state<Record<string, string>>({});

	let me = $derived(getMe());
	let staff = $derived(Boolean(me?.isSupporter || me?.isAdmin));

	function parseYYYYMMDD(v: string) {
		const [year, month, day] = v.split('/').map(Number);
		return new Date(year, month - 1, day);
	}

	let availableDues = $derived.by(() => {
		const dues = new Set<string>();
		for (const q of [...questions].sort((a, b) =>
			compareDate('asc', a.answerDue, b.answerDue)
		)) {
			if (q.answerDueDate) dues.add(q.answerDueDate);
		}
		return [...dues].sort(
			(a, b) => parseYYYYMMDD(a).getTime() - parseYYYYMMDD(b).getTime()
		);
	});

	let availableTags = $derived.by(() => {
		const tags = new Set<string>();
		for (const q of questions) {
			for (const tag of q.tags || []) tags.add(tag);
		}
		return [...tags].sort((a, b) => a.localeCompare(b, 'ja'));
	});

	let visibleQuestions = $derived.by(() => {
		let items = [...questions];
		if (!showNotRequired) {
			items = items.filter((item) => item.supportStatus !== 'not_required');
		}
		if (showOnlyMyQuestion && me) {
			items = items.filter((item) => item.questionUserUUID === me.uuid);
		}
		const keyword = filter.trim().toLowerCase();
		const keywords = keyword.split(',').filter((k) => k);
		if (keyword) {
			items = items.filter(
				(item) =>
					keywords.some((k) => item.title?.toLowerCase().includes(k)) ||
					keywords.some((k) => item.questionUserName?.toLowerCase().includes(k)) ||
					keywords.some((k) => item.questionUserDepartment?.toLowerCase().includes(k))
			);
		}
		if (selectedDues.length) {
			items = items.filter((item) => selectedDues.includes(item.answerDueDate || ''));
		}
		if (selectedTags.length) {
			items = items.filter((item) =>
				(item.tags || []).some((t) => selectedTags.includes(t))
			);
		}
		if (selectedStatuses.length) {
			items = items.filter((item) => selectedStatuses.includes(item.supportStatus));
		}
		const [key, order] = sortDir.split('.');
		if (key === 'due') {
			items.sort((a, b) => compareDate(order, a.answerDue, b.answerDue));
		} else if (key === 'created') {
			items.sort((a, b) => compareDate(order, a.createdAt, b.createdAt));
		}
		return items;
	});

	let totalPages = $derived(totalPagesFor(visibleQuestions.length, PAGE_SIZE));
	let pagedItems = $derived(pagedSlice(visibleQuestions, page, PAGE_SIZE));

	function upsertQuestion(detail: Partial<QuestionListItem> & { uuid?: string }) {
		if (!detail?.uuid) return;
		const idx = questions.findIndex((q) => q.uuid === detail.uuid);
		const merged = idx >= 0 ? { ...questions[idx], ...detail } : (detail as QuestionListItem);
		if (!merged.answerDue) merged.answerDueDate = '';
		if (idx >= 0) {
			questions = [
				...questions.slice(0, idx),
				merged as QuestionListItem,
				...questions.slice(idx + 1)
			];
		} else {
			questions = [merged as QuestionListItem, ...questions];
		}
	}

	function deleteQuestion(detail: { uuid?: string }) {
		if (!detail?.uuid) return;
		questions = questions.filter((q) => q.uuid !== detail.uuid);
	}

	async function ensureUserIcon(uuid: string) {
		if (!uuid || resolvedUserIcons[uuid]) return;
		const icon = await fetchUserIcon(uuid);
		if (icon) resolvedUserIcons = { ...resolvedUserIcons, [uuid]: icon };
	}

	function toggleStatus(value: string) {
		if (selectedStatuses.includes(value)) {
			selectedStatuses = selectedStatuses.filter((s) => s !== value);
		} else {
			selectedStatuses = [...selectedStatuses, value];
		}
		showNotRequired = value === 'not_required';
		page = 1;
	}

	$effect(() => {
		filter;
		sortDir;
		selectedDues;
		selectedTags;
		selectedStatuses;
		showNotRequired;
		showOnlyMyQuestion;
		page = 1;
	});

	$effect(() => {
		const pages = totalPagesFor(visibleQuestions.length, PAGE_SIZE);
		if (page > pages) page = pages;
	});

	onMount(async () => {
		const saved = localStorage.getItem(VIEW_MODE_KEY);
		if (saved === 'table' || saved === 'card') viewMode = saved;
		questions = await api<QuestionListItem[]>('GET', '/api/v1/questions');

		const onCreate = (e: Event) => upsertQuestion(asQuestionListItem((e as CustomEvent).detail));
		const onUpdate = (e: Event) => upsertQuestion(asQuestionListItem((e as CustomEvent).detail));
		const onDelete = (e: Event) => deleteQuestion((e as CustomEvent).detail as { uuid?: string });
		window.addEventListener('create-question', onCreate);
		window.addEventListener('update-question', onUpdate);
		window.addEventListener('delete-question', onDelete);
		return () => {
			window.removeEventListener('create-question', onCreate);
			window.removeEventListener('update-question', onUpdate);
			window.removeEventListener('delete-question', onDelete);
		};
	});

	function setViewMode(mode: 'table' | 'card') {
		viewMode = mode;
		localStorage.setItem(VIEW_MODE_KEY, mode);
	}

	function openQuestion(q: QuestionListItem) {
		goto(withBase(`/questions/${q.uuid}`));
	}

	function mountUserIcon(_node: HTMLElement, uuid: string) {
		void ensureUserIcon(uuid);
		return {};
	}
</script>

<svelte:head><title>質問一覧 - Solvi</title></svelte:head>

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
	<div class="flex flex-row gap-2">
		{#if staff}
			<label class="label gap-1">
				<input
					type="checkbox"
					class="checkbox checkbox-sm"
					bind:checked={showOnlyMyQuestion} />
				自分の質問のみを表示
			</label>
		{/if}
		<a href={withBase('/questions/new')} class="btn btn-primary btn-sm shrink-0">
			<Plus class="h-4 w-4" /> 質問の投稿
		</a>
	</div>
</div>

<div
	class="mb-4 flex flex-col gap-3 rounded-2xl justify-between border border-base-300 bg-base-100 p-4 shadow-sm xl:flex-row xl:items-end">
	<div class="w-full shrink-0 {staff ? 'xl:w-1/2' : 'xl:w-1/3'}">
		<input
			type="search"
			class="input input-bordered w-full placeholder-base-content/60"
			placeholder="絞り込み（カンマ区切り）"
			bind:value={filter} />
	</div>
	<div class="grid min-w-0 flex-1 grid-cols-2 md:grid-cols-4 gap-3 justify-end">
		<label class="form-control min-w-0">
			<span class="label py-1"><span class="label-text text-xs">ソート</span></span>
			<select class="select select-bordered select-sm w-full max-w-full" bind:value={sortDir}>
				<option value="created.desc">作成日（新しい順）</option>
				<option value="created.asc">作成日（古い順）</option>
				<option value="due.desc">期日（降順）</option>
				<option value="due.asc">期日（昇順）</option>
			</select>
		</label>
		{#if staff}
			<div class="form-control min-w-0">
				<span class="label py-1"><span class="label-text text-xs">回答期日</span></span>
				<div class="dropdown w-full">
					<div
						tabindex="0"
						role="button"
						class="select select-bordered select-sm flex w-full items-center justify-between gap-2">
						<span class="truncate">{selectionCountLabel(selectedDues.length)}</span>
					</div>
					<ul
						tabindex="0"
						role="menu"
						class="dropdown-content menu z-10 mt-1 w-full min-w-52 max-w-[calc(100vw-2rem)] rounded-box border border-base-300 bg-base-100 p-2 shadow">
						{#each availableDues as due (due)}
							<li role="none">
								<label class="flex cursor-pointer items-center gap-2 px-2 py-1">
									<input
										type="checkbox"
										class="checkbox checkbox-sm"
										checked={selectedDues.includes(due)}
										onchange={() => {
											selectedDues = selectedDues.includes(due)
												? selectedDues.filter((d) => d !== due)
												: [...selectedDues, due];
										}} />
									<span class="text-sm">{due}</span>
								</label>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		{/if}
		<div class="form-control min-w-0">
			<span class="label py-1"><span class="label-text text-xs">ステータス</span></span>
			<div class="dropdown w-full">
				<div
					tabindex="0"
					role="button"
					class="select select-bordered select-sm flex w-full items-center justify-between gap-2">
					<span class="truncate">{selectionCountLabel(selectedStatuses.length)}</span>
				</div>
				<ul
					tabindex="0"
					role="menu"
					class="dropdown-content menu z-10 mt-1 w-full min-w-20 max-w-[calc(100vw-2rem)] rounded-box border border-base-300 bg-base-100 p-2 shadow">
					{#each STATUS_OPTIONS as opt (opt.value)}
						<li role="none">
							<label class="flex cursor-pointer items-center gap-2 px-2 py-1">
								<input
									type="checkbox"
									class="checkbox checkbox-sm"
									checked={selectedStatuses.includes(opt.value)}
									onchange={() => toggleStatus(opt.value)} />
								<span class="text-sm">{opt.label}</span>
							</label>
						</li>
					{/each}
				</ul>
			</div>
		</div>
		{#if availableTags.length > 0}
			<div class="form-control min-w-0">
				<span class="label py-1"><span class="label-text text-xs">タグ</span></span>
				<div class="dropdown w-full">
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
</div>

{#if isTableView(viewMode)}
	<div
		class="max-w-full overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm">
		<table class="table">
			<thead>
				<tr>
					<th class="w-28">日時</th>
					<th class={staff ? 'w-48' : ''}>件名</th>
					{#if staff}
						<th class="w-48 max-w-52">質問者</th>
						<th class="w-48 max-w-52">部署</th>
					{/if}
					<th class="w-28">期日</th>
					<th class="w-24">ステータス</th>
					<th class="w-40">タグ</th>
				</tr>
			</thead>
			<tbody>
				{#each pagedItems as q (q.uuid)}
					<tr
						class="cursor-pointer {rowClass(q.supportStatus)}"
						onclick={() => openQuestion(q)}>
						<td class="whitespace-nowrap text-sm">{joinDateTime(q.createdDate, q.createdTime)}</td>
						<td class="max-w-[16rem] font-medium"><span class="line-clamp-2">{q.title}</span></td>
						{#if staff}
							<td>
								<div class="flex flex-1 gap-2" use:mountUserIcon={q.questionUserUUID}>
									<span
										class="grid h-7 w-7 shrink-0 place-items-center overflow-hidden rounded-full bg-primary text-xs font-semibold text-primary-content">
										{#if resolvedUserIcons[q.questionUserUUID]}
											<img
												src={resolvedUserIcons[q.questionUserUUID]}
												alt={q.questionUserName}
												class="h-full w-full object-cover" />
										{:else}
											{(q.questionUserName || '?').slice(0, 1)}
										{/if}
									</span>
									<span class="whitespace-nowrap text-sm">{q.questionUserName || '質問者名'}</span>
								</div>
							</td>
							<td class="whitespace-nowrap text-sm">{q.questionUserDepartment || '部署名'}</td>
						{/if}
						<td class="whitespace-nowrap text-sm">{formatDue(q.answerDue)}</td>
						<td class="whitespace-nowrap">
							<span class="badge badge-sm {statusBadge(q.supportStatus)}"
								>{statusLabel(q.supportStatus)}</span>
						</td>
						<td>
							<div class="flex flex-wrap gap-1">
								{#each q.tags || [] as tag (tag)}
									<span class="badge badge-outline badge-sm">{tag}</span>
								{/each}
							</div>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{:else}
	<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
		{#each pagedItems as q (q.uuid)}
			<a
				href={withBase(`/questions/${q.uuid}`)}
				class="card min-w-0 border border-base-300 shadow-sm transition hover:shadow-md {cardClass(
					q.supportStatus
				)}">
				<div class="card-body gap-3">
					<div class="flex flex-wrap items-start justify-between gap-2">
						<div class="flex min-w-0 flex-wrap gap-x-1 text-xs text-base-content/60">
							<span>質問日時</span>
							<span>{joinDateTime(q.createdDate, q.createdTime)}</span>
						</div>
						<span class="badge badge-sm shrink-0 {statusBadge(q.supportStatus)}"
							>{statusLabel(q.supportStatus)}</span>
					</div>
					<h2 class="card-title break-words text-base">{q.title}</h2>
					<p class="line-clamp-2 min-h-10 break-words text-sm text-base-content/80">
						{(q.content || '').split('\n')[0]}
					</p>
					<div class="flex min-w-0 items-center gap-2" use:mountUserIcon={q.questionUserUUID}>
						<span
							class="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-primary text-xs font-semibold text-primary-content">
							{#if resolvedUserIcons[q.questionUserUUID]}
								<img
									src={resolvedUserIcons[q.questionUserUUID]}
									alt={q.questionUserName}
									class="h-full w-full object-cover" />
							{:else}
								{(q.questionUserName || '?').slice(0, 1)}
							{/if}
						</span>
						<div class="min-w-0 flex-1">
							<p class="truncate text-xs text-base-content/60">{q.questionUserDepartment}</p>
							<p class="truncate text-xs text-base-content/60">{q.questionUserName}</p>
						</div>
					</div>
					{#if q.tags?.length}
						<div class="flex flex-wrap justify-end gap-1">
							{#each q.tags as tag (tag)}
								<span class="badge badge-outline badge-sm max-w-full break-all">{tag}</span>
							{/each}
						</div>
					{/if}
					<div class="mt-auto flex flex-wrap items-center justify-end gap-2 text-xs text-base-content/50">
						<span>回答期日</span>
						<span class="text-base-content/60">{formatDue(q.answerDue)}</span>
					</div>
				</div>
			</a>
		{/each}
	</div>
{/if}

<Pagination page={page} {totalPages} onPage={(n) => (page = n)} />

{#if visibleQuestions.length === 0}
	<p class="mt-8 text-center text-sm text-base-content/50">質問がありません</p>
{/if}