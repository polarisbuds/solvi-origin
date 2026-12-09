<script lang="ts">
	import { onMount } from 'svelte';
	import { api, apiErrorMessage } from '$lib/api';
	import { notice } from '$lib/notice.svelte';
	import { getMe } from '$lib/session';
	import { goto } from '$app/navigation';
	import { withBase } from '$lib/path';
	import type { UserMe } from '$lib/types';
	import { modalOpenClass } from '$lib/display';
	import Pencil from 'lucide-svelte/icons/pencil';
	import Check from 'lucide-svelte/icons/check';

	let users = $state<UserMe[]>([]);
	let currentUserUUID = $state('');
	let showAdminConfirm = $state(false);
	let pendingAdminUser = $state<UserMe | null>(null);
	let adminConfirmText = $state('');
	let adminConfirming = $state(false);
	const adminConfirmPhrase = '確認しました';
	let showDeleteConfirm = $state(false);
	let pendingDeleteUser = $state<UserMe | null>(null);
	let deleteConfirmText = $state('');
	let deleteConfirming = $state(false);
	const deleteConfirmPhrase = '確認しました';
	let editingLineIDUUID = $state('');
	let lineIDOriginal = $state('');
	let showLineIDConfirm = $state(false);
	let pendingLineIDUser = $state<UserMe | null>(null);
	let lineIDConfirming = $state(false);

	let canConfirmAdmin = $derived(
		adminConfirmText === adminConfirmPhrase && !adminConfirming
	);
	let canConfirmDelete = $derived(
		deleteConfirmText === deleteConfirmPhrase && !deleteConfirming
	);

	onMount(async () => {
		const me = getMe();
		if (!me?.isAdmin) {
			goto(withBase('/'));
			return;
		}
		currentUserUUID = me.uuid;
		users = await api<UserMe[]>('GET', '/api/v1/management/users');
	});

	function isSelf(user: UserMe) {
		return Boolean(currentUserUUID && user.uuid === currentUserUUID);
	}

	async function updateUser(user: UserMe, payload: Record<string, unknown>) {
		try {
			await api('PUT', `/api/v1/management/users/${user.uuid}`, payload);
			notice.show({
				message: '更新しました。対象ユーザは再ログイン後に反映されます。',
				type: 'success'
			});
			return true;
		} catch (e) {
			notice.show({ message: apiErrorMessage(e, '更新に失敗しました'), type: 'error' });
			return false;
		}
	}

	async function toggleSupporter(user: UserMe) {
		const next = !user.isSupporter;
		const ok = await updateUser(user, { isSupporter: next });
		if (ok) user.isSupporter = next;
	}

	function onAdminChange(user: UserMe, e: Event) {
		const input = e.target as HTMLInputElement;
		const wantAdmin = input.checked;
		input.checked = user.isAdmin;
		if (wantAdmin && !user.isAdmin) {
			pendingAdminUser = user;
			adminConfirmText = '';
			showAdminConfirm = true;
			return;
		}
		if (!wantAdmin && user.isAdmin) void applyAdminChange(user, false);
	}

	async function confirmAdminGrant() {
		if (!canConfirmAdmin || !pendingAdminUser) return;
		adminConfirming = true;
		const ok = await applyAdminChange(pendingAdminUser, true);
		adminConfirming = false;
		if (ok) closeAdminConfirm();
	}

	async function applyAdminChange(user: UserMe, next: boolean) {
		const ok = await updateUser(user, { isAdmin: next });
		if (ok) user.isAdmin = next;
		return ok;
	}

	function closeAdminConfirm() {
		if (adminConfirming) return;
		showAdminConfirm = false;
		pendingAdminUser = null;
		adminConfirmText = '';
	}

	function onLineIDAction(user: UserMe) {
		if (editingLineIDUUID !== user.uuid) {
			editingLineIDUUID = user.uuid;
			lineIDOriginal = user.lineID;
			return;
		}
		if (user.lineID === lineIDOriginal) {
			editingLineIDUUID = '';
			lineIDOriginal = '';
			return;
		}
		pendingLineIDUser = user;
		showLineIDConfirm = true;
	}

	async function confirmLineIDChange() {
		if (lineIDConfirming || !pendingLineIDUser) return;
		lineIDConfirming = true;
		const user = pendingLineIDUser;
		const ok = await updateUser(user, { lineID: user.lineID });
		lineIDConfirming = false;
		if (ok) {
			showLineIDConfirm = false;
			pendingLineIDUser = null;
			editingLineIDUUID = '';
			lineIDOriginal = '';
		} else {
			showLineIDConfirm = false;
			pendingLineIDUser = null;
		}
	}

	function closeLineIDConfirm(restore = false) {
		if (lineIDConfirming) return;
		if (restore && pendingLineIDUser) pendingLineIDUser.lineID = lineIDOriginal;
		showLineIDConfirm = false;
		pendingLineIDUser = null;
		if (restore) {
			editingLineIDUUID = '';
			lineIDOriginal = '';
		}
	}

	function openDeleteConfirm(user: UserMe) {
		if (isSelf(user)) return;
		pendingDeleteUser = user;
		deleteConfirmText = '';
		showDeleteConfirm = true;
	}

	function closeDeleteConfirm() {
		if (deleteConfirming) return;
		showDeleteConfirm = false;
		pendingDeleteUser = null;
		deleteConfirmText = '';
	}

	async function confirmDeleteUser() {
		if (!canConfirmDelete || !pendingDeleteUser) return;
		deleteConfirming = true;
		const user = pendingDeleteUser;
		try {
			await api('DELETE', `/api/v1/management/users/${user.uuid}`);
			users = users.filter((u) => u.uuid !== user.uuid);
			notice.show({ message: '削除しました', type: 'success' });
			closeDeleteConfirm();
		} catch (e) {
			notice.show({ message: apiErrorMessage(e, '削除に失敗しました'), type: 'error' });
		} finally {
			deleteConfirming = false;
		}
	}
</script>

<svelte:head><title>ユーザ管理 - Solvi</title></svelte:head>

<p class="mb-4 text-sm text-base-content/60">
	管理者・サポーター権限の変更は、対象ユーザの再ログイン後に反映されます。
</p>

<div class="overflow-x-auto rounded-2xl border border-base-300 bg-base-100">
	<table class="table">
		<thead>
			<tr>
				<th>名前</th>
				<th>メール</th>
				<th>部署</th>
				<th>サポーター</th>
				<th>管理者</th>
				<th>LINE ID</th>
				<th>最終ログイン</th>
				<th></th>
			</tr>
		</thead>
		<tbody>
			{#each users as u (u.uuid)}
				<tr>
					<td>{u.name}</td>
					<td>{u.email}</td>
					<td>{u.departmentName}</td>
					<td>
						<input
							type="checkbox"
							class="toggle toggle-sm toggle-success"
							checked={u.isSupporter}
							onchange={() => toggleSupporter(u)} />
					</td>
					<td>
						<input
							type="checkbox"
							class="toggle toggle-sm toggle-warning"
							checked={u.isAdmin}
							disabled={isSelf(u) && u.isAdmin}
							onchange={(e) => onAdminChange(u, e)} />
					</td>
					<td>
						<div class="relative mt-2 flex items-center">
							<input
								type="text"
								placeholder="LINEID"
								class="input input-sm input-bordered w-full text-sm shadow-inner"
								bind:value={u.lineID}
								disabled={editingLineIDUUID !== u.uuid} />
							<button
								type="button"
								class="absolute right-2 flex items-center justify-center bg-transparent text-base-content/80 hover:text-base-content/50"
								onclick={() => onLineIDAction(u)}>
								{#if editingLineIDUUID === u.uuid}
									<Check class="ml-2 h-5 w-5 shrink-0" />
								{:else}
									<Pencil class="ml-2 h-5 w-5 shrink-0" />
								{/if}
							</button>
						</div>
					</td>
					<td>{u.lastLoggedInAt}</td>
					<td>
						<button
							type="button"
							class="btn btn-ghost btn-sm text-error"
							disabled={isSelf(u)}
							onclick={() => openDeleteConfirm(u)}>削除</button>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<section class="mt-8 grid gap-4 md:grid-cols-2">
	<div class="rounded-2xl border border-base-300 bg-base-100 p-5">
		<h2 class="mb-3 text-sm font-semibold">サポーターができること</h2>
		<ul class="list-disc space-y-1.5 pl-5 text-sm text-base-content/70">
			<li>全ユーザの質問を一覧・詳細で閲覧する</li>
			<li>質問に回答・メモ・引用情報を追加する</li>
			<li>自分が投稿した回答・メモ・引用情報を削除する</li>
			<li>質問のタイトル、ステータス、タグ、回答期日を更新する</li>
			<li>タグのリネーム・削除を行う</li>
		</ul>
	</div>
	<div class="rounded-2xl border border-base-300 bg-base-100 p-5">
		<h2 class="mb-3 text-sm font-semibold">管理者ができること</h2>
		<ul class="list-disc space-y-1.5 pl-5 text-sm text-base-content/70">
			<li>全ユーザの質問を一覧・詳細で閲覧する</li>
			<li>質問そのものを削除する</li>
			<li>他人が投稿した回答・メモ・引用情報も含めて削除する</li>
			<li>ユーザのサポーター・管理者権限を変更する</li>
			<li>ユーザを削除する</li>
			<li>アクセスログ・アプリケーションログをダウンロードする</li>
		</ul>
	</div>
</section>

<div class="modal backdrop-blur-sm {modalOpenClass(showAdminConfirm)}">
	<div class="modal-box max-w-lg rounded-2xl shadow-2xl">
		<h3 class="mb-3 text-lg font-bold">管理者権限を付与しますか？</h3>
		{#if pendingAdminUser}
			<p class="text-sm">
				対象：{pendingAdminUser.name}（{pendingAdminUser.email}）
			</p>
		{/if}
		<label class="form-control mt-5">
			<span class="label-text text-sm">確認のため「{adminConfirmPhrase}」と入力してください</span>
			<input type="text" class="input input-bordered mt-1 w-full" bind:value={adminConfirmText} />
		</label>
		<div class="modal-action">
			<button type="button" class="btn" onclick={closeAdminConfirm} disabled={adminConfirming}>キャンセル</button>
			<button type="button" class="btn btn-warning" onclick={confirmAdminGrant} disabled={!canConfirmAdmin}
				>付与</button>
		</div>
	</div>
	<button type="button" class="modal-backdrop bg-opacity-100" onclick={closeAdminConfirm} aria-label="閉じる"></button>
</div>

<div class="modal backdrop-blur-sm {modalOpenClass(showDeleteConfirm)}">
	<div class="modal-box max-w-lg rounded-2xl shadow-2xl">
		<h3 class="mb-3 text-lg font-bold">ユーザを削除しますか？</h3>
		{#if pendingDeleteUser}
			<p class="text-sm">対象：{pendingDeleteUser.name}（{pendingDeleteUser.email}）</p>
		{/if}
		<label class="form-control mt-5">
			<span class="label-text text-sm">確認のため「{deleteConfirmPhrase}」と入力してください</span>
			<input type="text" class="input input-bordered mt-1 w-full" bind:value={deleteConfirmText} />
		</label>
		<div class="modal-action">
			<button type="button" class="btn" onclick={closeDeleteConfirm} disabled={deleteConfirming}>キャンセル</button>
			<button type="button" class="btn btn-error" onclick={confirmDeleteUser} disabled={!canConfirmDelete}
				>削除</button>
		</div>
	</div>
	<button type="button" class="modal-backdrop bg-opacity-100" onclick={closeDeleteConfirm} aria-label="閉じる"></button>
</div>

<div class="modal backdrop-blur-sm {modalOpenClass(showLineIDConfirm)}">
	<div class="modal-box max-w-lg rounded-2xl shadow-2xl">
		<h3 class="mb-3 text-lg font-bold">LINE IDを変更しますか？</h3>
		{#if pendingLineIDUser}
			<p class="text-sm">対象：{pendingLineIDUser.name}（{pendingLineIDUser.email}）</p>
		{/if}
		<div class="modal-action">
			<button type="button" class="btn" onclick={() => closeLineIDConfirm(true)} disabled={lineIDConfirming}
				>キャンセル</button>
			<button type="button" class="btn btn-primary" onclick={confirmLineIDChange} disabled={lineIDConfirming}
				>変更</button>
		</div>
	</div>
	<button
		type="button"
		class="modal-backdrop bg-opacity-100"
		onclick={() => closeLineIDConfirm(true)}
		aria-label="閉じる"></button>
</div>