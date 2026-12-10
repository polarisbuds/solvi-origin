<script lang="ts">
    import type { UserMe } from "$lib/types";
    import { buildNavigation } from "$lib/navigation";
    import { ui } from "$lib/stores/ui.svelte";
    import Logo from "./Logo.svelte";
    import { goto } from "$app/navigation";
    import { withBase } from "$lib/path";
    import { fade } from "svelte/transition";
    import MessageCircleQuestion from "lucide-svelte/icons/message-circle-question";
    import BookOpen from "lucide-svelte/icons/book-open";
    import User from "lucide-svelte/icons/user";
    import Tags from "lucide-svelte/icons/tags";
    import Users from "lucide-svelte/icons/users";
    import Download from "lucide-svelte/icons/download";

    let { me, pathname }: { me: UserMe; pathname: string } = $props();

    const icons = {
        "message-circle-question": MessageCircleQuestion,
        "book-open": BookOpen,
        user: User,
        tags: Tags,
        users: Users,
        download: Download,
    } as const;

    let navigation = $derived(buildNavigation(pathname, me));

    function navLinkClass(active: boolean) {
        return active
            ? "bg-primary/10 text-primary"
            : "text-base-content/60 hover:bg-base-200 hover:text-base-content";
    }

    function onNavClick(href: string) {
        ui.closeMobileDrawer();
        goto(withBase(href));
    }
</script>

{#snippet sidebarBody(expanded: boolean)}
    <div
        class="flex h-16 shrink-0 items-center gap-3 border-b border-base-300 px-6">
        <div
            class="grid h-8 w-8 place-items-center rounded-xl bg-primary text-primary-content">
            <Logo />
        </div>
        {#if expanded}
            <div transition:fade>
                <div
                    class="font-display text-sm font-semibold whitespace-nowrap">
                    Solvi
                </div>
                <div
                    class="mt-0.5 text-[10px] text-base-content/50 whitespace-nowrap">
                    人事部問合せ窓口
                </div>
            </div>
        {/if}
    </div>
    <nav class="flex-1 min-h-0 space-y-1 overflow-y-auto overflow-x-hidden p-3">
        {#each navigation as item}
            {@const Icon =
                icons[item.icon as keyof typeof icons] ?? MessageCircleQuestion}
            <button
                type="button"
                class="flex h-11 w-full items-center gap-3 rounded-xl px-4 text-sm font-medium transition whitespace-nowrap {navLinkClass(
                    item.active,
                )}"
                onclick={() => onNavClick(item.href)}>
                <Icon class="h-5 w-5 shrink-0" />
                {#if expanded}
                    <span class="whitespace-nowrap" transition:fade>
                        {item.label}
                    </span>
                {/if}
            </button>
        {/each}
    </nav>
{/snippet}

{#if ui.mobileDrawerOpen}
    <div class="fixed inset-0 z-40 md:hidden">
        <button
            type="button"
            class="absolute inset-0 bg-black/40"
            aria-label="メニューを閉じる"
            onclick={() => ui.closeMobileDrawer()}></button>
        <aside
            class="relative z-50 flex h-full w-64 max-w-[85vw] flex-col border-r border-base-300 bg-base-100 shadow-xl">
            {@render sidebarBody(true)}
        </aside>
    </div>
{/if}

<aside
    class="hidden shrink-0 border-r border-base-300 bg-base-100 transition-[width] duration-200 md:flex md:flex-col {ui.sidebarOpen
        ? 'w-64'
        : 'w-20'}">
    {@render sidebarBody(ui.sidebarOpen)}
</aside>
