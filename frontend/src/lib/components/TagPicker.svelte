<script lang="ts">
	import { onMount } from 'svelte';
	import { api } from '$lib/api';
	import { notice } from '$lib/notice.svelte';
	import type { QuestionListItem, TagStat } from '$lib/types';
	import CirclePlus from 'lucide-svelte/icons/circle-plus';

	let {
		selectedTags = $bindable<string[]>([]),
		disabled = false,
		onSelectionChange
	}: {
		selectedTags?: string[];
		disabled?: boolean;
		onSelectionChange?: (tags: string[]) => void | Promise<void>;
	} = $props();

	let availableTags = $state<string[]>([]);
	let tagMenuOpen = $state(false);
	let tagQuery = $state('');
	let tagsLoaded = $state(false);
	let showNewTagModal = $state(false);
	let newTagName = $state('');
	let tagSearchEl = $state<HTMLInputElement | null>(null);
	let newTagInputEl = $state<HTMLInputElement | null>(null);
	let menuRoot = $state<HTMLDivElement | null>(null);

	function sortTags(names: string[]) {
		return [...names].sort((a, b) => a.localeCompare(b, 'ja'));
	}

	function includeAvailableTags(names: string[]) {
		const set = new Set(availableTags);
		for (const name of names) {
			const trimmed = String(name || '').trim();
			if (trimmed) set.add(trimmed);
		}
		availableTags = sortTags([...set]);
	}

	async function loadAvailableTags() {
		const names = new Set(availableTags);
		const addName = (name: string) => {
			const t = String(name || '').trim();
			if (t) names.add(t);
		};
		try {
			const body = await api<TagStat[]>('GET', '/api/v1/tags');
			if (Array.isArray(body)) {
				for (const dto of body) addName(dto.name);
				availableTags = sortTags([...names]);
				tagsLoaded = true;
				return;
			}
		} catch {
			/* fallback */
		}
		try {
			const items = await api<QuestionListItem[]>('GET', '/api/v1/questions');
			for (const item of items) {
				for (const tag of item.tags || []) addName(tag);
			}
		} catch {
			/* ignore */
		}
		availableTags = sortTags([...names]);
		tagsLoaded = true;
	}

	let filteredTagOptions = $derived.by(() => {
		const q = tagQuery.trim().toLocaleLowerCase('ja');
		if (!q) return availableTags;
		return availableTags.filter((tag) => tag.toLocaleLowerCase('ja').includes(q));
	});

	let tagListMessage = $derived(
		!tagsLoaded ? '読み込み中' : tagQuery.trim() ? '該当するタグがありません' : 'タグがありません'
	);

	async function applySelection(tags: string[]) {
		selectedTags = tags;
		await onSelectionChange?.(tags);
	}

	function toggleTagMenu() {
		if (disabled) return;
		if (tagMenuOpen) {
			closeTagMenu();
			return;
		}
		tagMenuOpen = true;
		queueMicrotask(() => tagSearchEl?.focus());
	}

	function closeTagMenu() {
		tagMenuOpen = false;
		tagQuery = '';
	}

	async function toggleTag(tag: string) {
		if (disabled) return;
		if (selectedTags.includes(tag)) {
			await applySelection(selectedTags.filter((t) => t !== tag));
		} else {
			await applySelection([...selectedTags, tag]);
		}
	}

	async function removeSelectedTag(tag: string) {
		if (disabled) return;
		await applySelection(selectedTags.filter((t) => t !== tag));
	}

	function findExistingTag(name: string) {
		const key = name.trim().toLocaleLowerCase('ja');
		return availableTags.find((tag) => tag.toLocaleLowerCase('ja') === key);
	}

	function openNewTagModal() {
		if (disabled) return;
		closeTagMenu();
		newTagName = '';
		showNewTagModal = true;
		queueMicrotask(() => newTagInputEl?.focus());
	}

	function closeNewTagModal() {
		showNewTagModal = false;
		newTagName = '';
	}

	function onTagPickerEscape() {
		if (showNewTagModal) {
			closeNewTagModal();
			return;
		}
		closeTagMenu();
	}

	async function addCustomTag() {
		const name = newTagName.trim();
		if (!name || disabled) return;
		const existing = findExistingTag(name);
		const tag = existing || name;
		if (!existing) includeAvailableTags([name]);
		else if (existing !== name) {
			notice.show({
				message: '同じ名前のタグがあるため、既存のタグを選択しました',
				type: 'info'
			});
		}
		closeNewTagModal();
		if (!selectedTags.includes(tag)) {
			await applySelection([...selectedTags, tag]);
		}
	}

	function onDocClick(e: MouseEvent) {
		if (!tagMenuOpen || !menuRoot) return;
		if (!menuRoot.contains(e.target as Node)) closeTagMenu();
	}

	onMount(() => {
		loadAvailableTags();
		document.addEventListener('click', onDocClick);
		return () => document.removeEventListener('click', onDocClick);
	});

</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && onTagPickerEscape()} />

<div class="flex items-start gap-2" class:pointer-events-none={disabled} class:opacity-60={disabled}>
	<div class="relative min-w-0 flex-1" bind:this={menuRoot}>
		<button
			type="button"
			class="input input-bordered flex h-auto min-h-12 w-full items-center gap-2 py-2 text-left"
			onclick={toggleTagMenu}
			aria-expanded={tagMenuOpen}
			aria-haspopup="listbox"
			{disabled}>
			<span class="flex min-w-0 flex-1 flex-wrap items-center gap-1">
				{#if selectedTags.length === 0}
					<span class="text-base-content/60">タグを選択</span>
				{:else}
					{#each selectedTags as tag (tag)}
						<span class="badge badge-outline badge-sm max-w-full gap-1">
							<span class="truncate">{tag}</span>
							<span
								role="button"
								tabindex="0"
								class="rounded-full px-0.5 hover:text-error"
								onclick={(e) => {
									e.stopPropagation();
									removeSelectedTag(tag);
								}}
								onkeydown={(e) => {
									if (e.key === 'Enter' || e.key === ' ') {
										e.preventDefault();
										e.stopPropagation();
										removeSelectedTag(tag);
									}
								}}
								aria-label="タグを外す">×</span>
						</span>
					{/each}
				{/if}
			</span>
			<svg
				class="h-4 w-4 shrink-0 opacity-60 transition-transform {tagMenuOpen
					? 'rotate-180'
					: ''}"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				aria-hidden="true">
				<path stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6" />
			</svg>
		</button>
		{#if tagMenuOpen}
			<div
				class="absolute left-0 right-0 z-30 mt-1 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg">
				<input
					type="search"
					bind:this={tagSearchEl}
					class="input input-bordered input-sm w-full placeholder-base-content/60"
					placeholder="タグを検索"
					bind:value={tagQuery} />
				<div
					class="relative mt-2 overflow-y-auto {filteredTagOptions.length >= 6
						? 'h-48 min-[1650px]:h-96'
						: ''}">
					{#if filteredTagOptions.length === 0}
						<p
							class="absolute inset-0 flex items-center justify-center px-2 text-center text-sm text-base-content/50">
							{tagListMessage}
						</p>
					{:else}
						<ul role="listbox" class="menu menu-sm p-0">
							{#each filteredTagOptions as tag (tag)}
								<li>
									<button
										type="button"
										role="option"
										class="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm hover:bg-base-200 {selectedTags.includes(
											tag
										)
											? 'bg-base-200'
											: ''}"
										aria-selected={selectedTags.includes(tag)}
										onclick={() => toggleTag(tag)}>
										<span
											class="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] leading-none {selectedTags.includes(
												tag
											)
												? 'border-primary bg-primary text-primary-content'
												: 'border-base-300'}">
											{#if selectedTags.includes(tag)}✓{/if}
										</span>
										<span class="min-w-0 break-all">{tag}</span>
									</button>
								</li>
							{/each}
						</ul>
					{/if}
				</div>
			</div>
		{/if}
	</div>
	<button
		type="button"
		class="btn h-12 min-h-12 shrink-0 px-3"
		onclick={openNewTagModal}
		aria-label="新しいタグを追加"
		{disabled}>
		<CirclePlus class="h-5 w-5" />
	</button>
</div>

<div class="modal backdrop-blur-sm" class:modal-open={showNewTagModal} role="dialog" aria-modal="true">
	<div class="modal-box max-w-sm rounded-2xl bg-base-100 shadow-2xl">
		<h3 class="text-lg font-bold">タグを追加</h3>
		<p class="mt-1 text-sm text-base-content/60">一覧にないタグ名を入力します。</p>
		<label class="form-control mt-4 w-full">
			<span class="label-text">タグ名</span>
			<input
				type="text"
				bind:this={newTagInputEl}
				class="input input-bordered input-sm w-full placeholder-base-content/60"
				bind:value={newTagName}
				maxlength="100"
				placeholder="例: 勤怠"
				onkeydown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomTag())} />
		</label>
		<div class="modal-action">
			<button type="button" class="btn btn-ghost" onclick={closeNewTagModal}>キャンセル</button>
			<button
				type="button"
				class="btn btn-primary"
				onclick={addCustomTag}
				disabled={!newTagName.trim() || disabled}>追加</button>
		</div>
	</div>
	<button
		type="button"
		class="modal-backdrop bg-opacity-100"
		onclick={closeNewTagModal}
		aria-label="閉じる"></button>
</div>