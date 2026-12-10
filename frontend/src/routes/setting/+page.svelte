<script lang="ts">
    import { onMount } from "svelte";
    import { api } from "$lib/api";
    import { notice } from "$lib/notice.svelte";
    import { getMe, setMe } from "$lib/session";
    import { ensureSession } from "$lib/session";
    import Camera from "lucide-svelte/icons/camera";
    import Trash2 from "lucide-svelte/icons/trash-2";

    let loading = $state(false);
    let name = $state("");
    let icon = $state("");

    onMount(async () => {
        const me = getMe() ?? (await ensureSession());
        if (me) {
            name = me.name || "";
            icon = me.iconBase64 || me.icon || "";
        }
    });

    async function onIconChange(e: Event) {
        const input = e.target as HTMLInputElement;
        const file = input.files?.[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            notice.show({
                message: "画像ファイルを選択してください",
                type: "error",
            });
            input.value = "";
            return;
        }
        loading = true;
        try {
            const fd = new FormData();
            fd.append("icon", file);
            await api("POST", "/api/v1/setting/icon", fd);
            notice.show({ message: "アイコンを更新しました", type: "success" });
            const me = await ensureSession();
            if (me) {
                setMe(me);
                icon = me.iconBase64 || me.icon || "";
                name = me.name;
            }
        } catch {
            notice.show({
                message: "サーバへ接続できませんでした",
                type: "error",
            });
        } finally {
            loading = false;
            input.value = "";
            location.reload();
        }
    }

    async function deleteIcon() {
        if (loading) return;
        loading = true;
        try {
            await api("DELETE", "/api/v1/setting/icon");
            notice.show({ message: "アイコンを削除しました", type: "success" });
            icon = "";
            const me = await ensureSession();
            if (me) setMe(me);
        } catch {
            notice.show({
                message: "サーバへ接続できませんでした",
                type: "error",
            });
        } finally {
            loading = false;
        }
    }
</script>

<svelte:head><title>プロフィール - Solvi</title></svelte:head>

<div
    class="mx-auto flex max-w-lg flex-col items-center gap-6 rounded-2xl border border-base-300 bg-base-100 p-8 shadow-sm">
    <div class="text-center">
        <h1 class="text-lg font-semibold text-base-content">
            プロフィール画像
        </h1>
        <p class="mt-1 text-sm text-base-content/60">
            アイコンをクリックして変更できます
        </p>
    </div>

    <label
        class="group relative block w-44 cursor-pointer focus-within:outline-none focus-within:ring-2 focus-within:ring-primary/40 focus-within:ring-offset-2 focus-within:ring-offset-base-100"
        class:pointer-events-none={loading}>
        <input
            type="file"
            class="sr-only"
            accept="image/*"
            onchange={onIconChange}
            disabled={loading} />

        <div
            class="mask mask-squircle relative aspect-square w-full overflow-hidden bg-base-200">
            {#if icon}
                <img
                    alt={name}
                    src={icon}
                    class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            {:else}
                <div
                    class="absolute inset-0 grid place-items-center bg-primary text-4xl font-semibold text-primary-content">
                    {name ? name.charAt(0) : "?"}
                </div>
            {/if}

            <div
                class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/50 text-white opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                <Camera class="h-6 w-6" />
                <span class="text-sm font-medium">アイコンを変更</span>
            </div>

            {#if loading}
                <div
                    class="absolute inset-0 flex items-center justify-center bg-base-100/80 backdrop-blur-sm">
                    <span
                        class="loading loading-spinner loading-md text-primary"
                    ></span>
                </div>
            {/if}
        </div>
    </label>

    {#if icon}
        <button
            type="button"
            class="btn btn-ghost btn-sm text-error hover:bg-error/10"
            onclick={deleteIcon}
            disabled={loading}>
            <Trash2 class="h-4 w-4" /> アイコン削除
        </button>
    {/if}
</div>
