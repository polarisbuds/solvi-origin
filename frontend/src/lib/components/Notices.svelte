<script lang="ts">
	import { notice } from '$lib/notice.svelte';
	import CircleCheck from 'lucide-svelte/icons/circle-check';
	import AlertTriangle from 'lucide-svelte/icons/alert-triangle';
	import CircleX from 'lucide-svelte/icons/circle-x';
	import Info from 'lucide-svelte/icons/info';
	import X from 'lucide-svelte/icons/x';

	const iconMap = {
		'circle-check': CircleCheck,
		'alert-triangle': AlertTriangle,
		'circle-x': CircleX,
		info: Info
	} as const;

	function IconFor(name: string) {
		return iconMap[name as keyof typeof iconMap] ?? Info;
	}
</script>

<div
	class="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center gap-2 p-4">
	{#each notice.items as n (n.id)}
		{@const Icon = IconFor(n.icon)}
		<div
			class="pointer-events-auto transition-all duration-200 {n.widthClass}"
			class:opacity-0={n.leaving}
			class:opacity-100={!n.leaving}>
			<div class="{notice.alertClass(n)} flex items-start gap-2">
				<Icon class="h-5 w-5 shrink-0" />
				<span class="flex-1 text-sm">{n.message}</span>
				{#if n.dismissible}
					<button
						type="button"
						class="btn btn-ghost btn-xs btn-square"
						onclick={() => notice.dismiss(n.id)}
						aria-label="閉じる">
						<X class="h-4 w-4" />
					</button>
				{/if}
			</div>
		</div>
	{/each}
</div>