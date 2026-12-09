<script lang="ts">
	import { page } from '$app/state';
	import QuestionDetailView from '$lib/components/QuestionDetailView.svelte';

	let uuid = $derived(page.params.uuid);
</script>

<QuestionDetailView {uuid} />