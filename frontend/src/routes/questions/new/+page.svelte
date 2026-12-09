<script lang="ts">
	import { api, apiErrorMessage } from '$lib/api';
	import { notice } from '$lib/notice.svelte';
	import { withBase } from '$lib/path';
	import type { QuestionDetail } from '$lib/types';
	import TagPicker from '$lib/components/TagPicker.svelte';
	import { goto } from '$app/navigation';

	const isHumanSupportRequired = true;

	let loading = $state(false);
	let selectedTags = $state<string[]>([]);
	let form = $state({
		title: '',
		content: '',
		answerDue: '',
		isRequireHumanSupport: true
	});

	async function submit() {
		loading = true;
		try {
			const detail = await api<QuestionDetail>('POST', '/api/v1/questions', {
				title: form.title,
				content: form.content,
				tags: selectedTags,
				answerDue: form.answerDue,
				isRequireHumanSupport: form.isRequireHumanSupport
			});
			goto(withBase(`/questions/${detail.uuid}`));
		} catch (e) {
			notice.show({
				message: apiErrorMessage(e, '作成に失敗しました'),
				type: 'error'
			});
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head><title>新規質問 - Solvi</title></svelte:head>

<form
	onsubmit={(e) => {
		e.preventDefault();
		submit();
	}}
	class="mx-auto max-w-2xl space-y-4 rounded-2xl border border-base-300 bg-base-100 p-6">
	<label class="form-control w-full">
		<span class="label-text">タイトル</span>
		<input type="text" class="input input-bordered w-full" bind:value={form.title} maxlength="20" required />
	</label>
	<label class="form-control w-full">
		<span class="label-text">質問内容</span>
		<textarea
			class="textarea textarea-bordered min-h-40 w-full"
			bind:value={form.content}
			required></textarea>
	</label>
	<div class="form-control w-full">
		<span class="label-text">タグ</span>
		<TagPicker bind:selectedTags />
	</div>
	{#if isHumanSupportRequired || form.isRequireHumanSupport}
		<label class="form-control w-full">
			<span class="label-text">回答期日を設定する</span>
			<input type="date" class="input input-bordered w-full" bind:value={form.answerDue} />
		</label>
	{/if}
	<div class="flex justify-end gap-2">
		<a href={withBase('/')} class="btn btn-ghost">キャンセル</a>
		<button type="submit" class="btn btn-primary" disabled={loading}>
			{#if loading}<span class="loading loading-spinner loading-sm"></span>{:else}質問を送信{/if}
		</button>
	</div>
</form>