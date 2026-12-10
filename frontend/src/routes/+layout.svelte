<script lang="ts">
    import "../app.css";
    import { onDestroy, onMount } from "svelte";
    import { afterNavigate, beforeNavigate } from "$app/navigation";
    import { page } from "$app/state";
    import { appPathName, withBase } from "$lib/path";
    import { ensureSession } from "$lib/session";
    import type { UserMe } from "$lib/types";
    import AppShell from "$lib/components/AppShell.svelte";
    import { connectSolviSSE } from "$lib/sse";
    import { reportPageTransition } from "$lib/page-session";

    let { children }: { children: import("svelte").Snippet } = $props();

    let me = $state<UserMe | null>(null);
    let loading = $state(true);

    onMount(async () => {
        me = await ensureSession();
        loading = false;
        if (me) {
            await reportPageTransition(page.url.pathname);
        }
    });

    onMount(() => {
        return connectSolviSSE();
    });

    afterNavigate(async (nav) => {
        if (!me) return;
        await reportPageTransition(nav.to?.url.pathname ?? page.url.pathname);
    });

    beforeNavigate(async (nav) => {
        if (nav.to?.url.pathname === withBase("/logout")) return;
        const session = await ensureSession();
        if (!session) nav.cancel();
    });
</script>

<svelte:head>
    <title>Solvi</title>
    <link rel="icon" href={withBase("favicon.ico")} />
</svelte:head>

{#if loading}
    <div
        class="flex min-h-screen items-center justify-center bg-base-200 text-sm text-base-content/60">
        読み込み中…
    </div>
{:else if me}
    <AppShell
        {me}
        pathname={appPathName(page.url.pathname)}
        breadcrumb={page.data?.breadcrumb}
        {children} />
{/if}
