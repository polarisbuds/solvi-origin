<script lang="ts">
	import { onMount } from 'svelte';
	import { api, apiErrorMessage } from '$lib/api';
	import { notice } from '$lib/notice.svelte';
	import { getMe } from '$lib/session';
	import { goto } from '$app/navigation';
	import { withBase } from '$lib/path';
	import X from 'lucide-svelte/icons/x';

	type IssueResponse = {
		password?: string;
		downloadKey?: string;
		key?: string;
		filename?: string;
	};

	let dates = $state<string[]>([]);
	let selectedDate = $state('');
	let showModal = $state(false);
	let modalPhase = $state<'preparing' | 'ready'>('preparing');
	let issuing = $state(false);
	let saving = $state(false);
	let issueMode = $state<'all' | 'date' | ''>('');
	let downloadKey = $state('');
	let password = $state('');
	let zipFilename = $state('solvi-logs.zip');

	let hasDates = $derived(dates.length > 0);
	let isLogBusy = $derived(issuing || saving);
	let isIssuingAll = $derived(issuing && issueMode === 'all');
	let isIssuingDate = $derived(issuing && issueMode === 'date');

	onMount(async () => {
		const me = getMe();
		if (!me?.isAdmin) {
			await goto(withBase('/'));
			return;
		}
		try {
			dates = await api<string[]>('GET', '/api/v1/log/dates');
			if (dates.length > 0) selectedDate = dates[0] ?? '';
		} catch (e) {
			notice.show({ message: apiErrorMessage(e, '日付一覧の取得に失敗しました'), type: 'error' });
		}
	});

	function openPreparingModal(mode: 'all' | 'date') {
		issueMode = mode;
		modalPhase = 'preparing';
		downloadKey = '';
		password = '';
		showModal = true;
	}

	function closeModal() {
		if (issuing || saving) return;
		showModal = false;
		modalPhase = 'preparing';
		downloadKey = '';
		password = '';
		issueMode = '';
		zipFilename = 'solvi-logs.zip';
	}

	function applyIssueResponse(data: IssueResponse) {
		password = data.password || '';
		downloadKey = data.downloadKey || data.key || '';
		if (data.filename) zipFilename = data.filename;
	}

	async function startDownloadAll() {
		if (issuing || saving) return;
		zipFilename = 'solvi-logs-all.zip';
		openPreparingModal('all');
		issuing = true;
		try {
			const data = await api<IssueResponse>('POST', '/api/v1/log/download/all');
			applyIssueResponse(data);
			modalPhase = 'ready';
		} catch (e) {
			notice.show({ message: apiErrorMessage(e, 'ダウンロード準備に失敗しました'), type: 'error' });
			closeModal();
		} finally {
			issuing = false;
		}
	}

	async function startDownloadByDate() {
		if (issuing || saving || !selectedDate) return;
		const compact = selectedDate.replace(/-/g, '');
		zipFilename = `solvi-logs-${compact}.zip`;
		openPreparingModal('date');
		issuing = true;
		try {
			const data = await api<IssueResponse>(
				'POST',
				`/api/v1/log/download/date?date=${encodeURIComponent(selectedDate)}`
			);
			applyIssueResponse(data);
			modalPhase = 'ready';
		} catch (e) {
			notice.show({ message: apiErrorMessage(e, 'ダウンロード準備に失敗しました'), type: 'error' });
			closeModal();
		} finally {
			issuing = false;
		}
	}

	function resolveDownloadUrl() {
		if (!downloadKey) return '';
		return withBase(`/api/v1/log/download/${encodeURIComponent(downloadKey)}`);
	}

	function saveZip() {
		const url = resolveDownloadUrl();
		if (!url || saving) return;
		saving = true;
		const anchor = document.createElement('a');
		anchor.href = url;
		anchor.download = zipFilename;
		anchor.style.display = 'none';
		document.body.appendChild(anchor);
		anchor.click();
		document.body.removeChild(anchor);
		notice.show({ message: 'ZIP ファイルの保存を開始しました', type: 'success' });
		saving = false;
	}

	async function copyPassword() {
		if (!password) return;
		try {
			await navigator.clipboard.writeText(password);
			notice.show({ message: 'パスワードをコピーしました', type: 'success' });
		} catch {
			notice.show({ message: 'コピーに失敗しました', type: 'error' });
		}
	}
</script>

<p class="mb-6 text-sm text-base-content/60">
	パスワード付き ZIP を期間限定リンクで保存します。<br />
	※ログファイルは全て暗号化されています。解凍には 7-Zip等の AES-256 に対応した解凍ソフトを利用してください。<br />
	　7-Zip等の導入が難しい場合は、管理者へ連絡してください。
</p>
<div class="grid gap-6 lg:grid-cols-2">
	<section class="flex flex-col gap-4 rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
		<div>
			<h2 class="text-base font-semibold text-base-content">すべてのログ</h2>
			<p class="mt-1 text-sm text-base-content/60">存在するログを一括でダウンロードします。</p>
		</div>
		<button
			type="button"
			class="btn btn-primary w-full sm:w-auto"
			disabled={isLogBusy}
			onclick={startDownloadAll}
		>
			{#if isIssuingAll}<span class="loading loading-spinner loading-sm"></span>{/if}
			{isIssuingAll ? '準備中...' : 'ダウンロード'}
		</button>
	</section>

	<section class="flex flex-col gap-4 rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
		<div>
			<h2 class="text-base font-semibold text-base-content">日付を指定</h2>
			<p class="mt-1 text-sm text-base-content/60">
				アクセスログ・アプリケーションログ・監査ログをダウンロードします。
			</p>
		</div>
		<label class="form-control w-full max-w-xs">
			<span class="label-text text-sm text-base-content/70">対象日</span>
			<select
				class="select select-bordered w-full"
				bind:value={selectedDate}
				disabled={!hasDates || isLogBusy}
			>
				{#each dates as date (date)}
					<option value={date}>{date}</option>
				{/each}
			</select>
			{#if !hasDates}
				<p class="mt-2 text-xs text-base-content/50">ダウンロード可能な日付がありません</p>
			{/if}
		</label>
		<button
			type="button"
			class="btn btn-primary w-full sm:w-auto"
			disabled={!hasDates || !selectedDate || isLogBusy}
			onclick={startDownloadByDate}
		>
			{#if isIssuingDate}<span class="loading loading-spinner loading-sm"></span>{/if}
			{isIssuingDate ? '準備中...' : 'この日付を保存'}
		</button>
	</section>
</div>

<div class="modal backdrop-blur-sm" class:modal-open={showModal}>
	<div class="modal-box relative max-w-lg rounded-2xl shadow-2xl">
		<button
			type="button"
			class="btn btn-sm btn-circle btn-ghost absolute right-3 top-3"
			disabled={isLogBusy}
			onclick={closeModal}
			aria-label="閉じる"
		>
			<X class="h-4 w-4" />
		</button>

		{#if modalPhase === 'preparing'}
			<div class="py-4 text-center">
				<h3 class="mb-6 text-lg font-bold tracking-tight">ダウンロードを準備しています</h3>
				<span class="loading loading-spinner loading-lg text-primary"></span>
				<p class="mt-6 text-sm text-base-content/70">
					ダウンロードキーの発行が完了するまでお待ちください。
				</p>
			</div>
		{:else}
			<div>
				<h3 class="mb-4 text-lg font-bold tracking-tight">ダウンロードの準備が完了しました</h3>
				<p class="text-sm leading-relaxed text-base-content/70">
					毎回新しいパスワードが設定されます。<br />
					この画面は閉じると再表示できません。<br />
					必要な場合はパスワードを保存してください。
				</p>
				<label class="form-control mt-6">
					<span class="label-text text-sm font-medium">パスワード</span>
					<div class="join w-full">
						<input type="text" class="input input-bordered join-item w-full font-mono text-sm" value={password} readonly />
						<button type="button" class="btn join-item border-base-300" onclick={copyPassword}>コピー</button>
					</div>
				</label>
				<div class="modal-action mt-2">
					<button
						type="button"
						class="btn btn-primary font-bold"
						disabled={saving || !downloadKey}
						onclick={saveZip}
					>
						{#if saving}<span class="loading loading-spinner loading-sm"></span>{/if}
						{saving ? '保存中...' : '保存'}
					</button>
				</div>
			</div>
		{/if}
	</div>
	{#if !isLogBusy}
		<button type="button" class="modal-backdrop bg-opacity-100" aria-label="閉じる" onclick={closeModal}></button>
	{/if}
</div>