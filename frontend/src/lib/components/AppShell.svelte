<script lang="ts">
	import type { UserMe } from '$lib/types';
	import Sidebar from './Sidebar.svelte';
	import Header from './Header.svelte';
	import Notices from './Notices.svelte';

	let {
		me,
		pathname,
		breadcrumb,
		children
	}: {
		me: UserMe;
		pathname: string;
		breadcrumb?: string;
		children: import('svelte').Snippet;
	} = $props();
</script>

<div class="flex h-screen overflow-hidden">
	<Notices />
	<Sidebar {me} {pathname} />
	<div class="flex min-w-0 min-h-0 flex-1 flex-col">
		<Header {me} {breadcrumb} />
		<main class="min-h-0 flex-1 overflow-y-auto p-4 md:p-6">
			{@render children()}
		</main>
	</div>
</div>

<style>
	main {
		scrollbar-width: none;
	}
</style>