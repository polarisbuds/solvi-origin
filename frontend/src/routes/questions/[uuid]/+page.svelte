<script lang="ts">
    import { onMount, tick } from "svelte";
    import { api, apiErrorMessage } from "$lib/api";
    import { notice } from "$lib/notice.svelte";
    import { withBase } from "$lib/path";
    import { canViewAll, getMe } from "$lib/session";
    import { ui } from "$lib/stores/ui.svelte";
    import type { ChatTimelineEntry, QuestionDetail, UserMe } from "$lib/types";
    import {
        buildChatTimeline,
        canDeleteTimelineItem,
        deleteModalMessage,
        isSelfItem,
        isShownItem,
        memoHasMoreLines,
        showMemoFirstLine,
        validateUrl,
        type DeleteTarget,
    } from "$lib/question-detail-helpers";
    import {
        statusBadge,
        statusLabel,
        toDateInputValue,
        formatDue,
    } from "$lib/question-helpers";
    import { modalOpenClass } from "$lib/display";
    import { fetchUserIcon } from "$lib/user-icon";
    import { asQuestionDetail } from "$lib/sse";
    import TagPicker from "$lib/components/TagPicker.svelte";
    import { goto } from "$app/navigation";
    import ArrowLeft from "lucide-svelte/icons/arrow-left";
    import ArrowDown from "lucide-svelte/icons/arrow-down";
    import List from "lucide-svelte/icons/list";
    import Link2 from "lucide-svelte/icons/link-2";
    import StickyNote from "lucide-svelte/icons/sticky-note";
    import ChevronLeft from "lucide-svelte/icons/chevron-left";
    import ExternalLink from "lucide-svelte/icons/external-link";
    import { page } from "$app/state";

    let question = $state<QuestionDetail | null>(null);
    let composerText = $state("");
    let editTitle = $state("");
    let editStatus = $state("");
    let editAnswerDue = $state("");
    let selectedTags = $state<string[]>([]);
    let savingMeta = $state(false);
    let showScrollToBottom = $state(false);
    let chatAtBottom = $state(true);
    let resolvedUserIcons = $state<Record<string, string>>({});
    let expandedTimelineMemos = $state<Record<string, boolean>>({});
    let expandedListMemos = $state<Record<string, boolean>>({});
    let showDeleteModal = $state(false);
    let showDeleteQuestionModal = $state(false);
    let showReferModal = $state(false);
    let showReferList = $state(false);
    let showMemoList = $state(false);
    let hideChatRefers = $state(false);
    let hideChatMemos = $state(false);
    let referRows = $state([{ name: "", url: "" }]);
    let savingRefers = $state(false);
    let deleteTarget = $state<DeleteTarget | null>(null);
    let deletingItem = $state(false);
    let deletingQuestion = $state(false);
    let showDoneModal = $state(false);
    let doneSummaryContent = $state("");
    let doneSummaryAnswer = $state("");
    let doneSelectedReferUuids = $state<string[]>([]);
    let submittingDone = $state(false);
    let showNewQuestionModal = $state(false);
    let reopeningQuestion = $state(false);
    let chatBox = $state<HTMLDivElement | null>(null);
    let uuid = $derived(page.params.uuid);

    let me = $derived(getMe() as UserMe | null);
    let viewAll = $derived(me ? canViewAll(me) : false);
    let isMyQuestion = $derived(
        Boolean(question && me && question.questionUserUUID === me.uuid),
    );
    let isSupporterQuestion = $derived(
        Boolean(!isMyQuestion && me?.isSupporter),
    );
    let isStaffOtherQuestion = $derived(
        Boolean(!isMyQuestion && (me?.isSupporter || me?.isAdmin)),
    );
    let timeline = $derived(
        question ? buildChatTimeline(question, viewAll) : [],
    );

    function syncMetaFields() {
        if (!question) return;
        editTitle = question.title || "";
        editStatus = question.supportStatus || "pending";
        editAnswerDue = toDateInputValue(question.answerDue);
        selectedTags = [...(question.tags || [])];
    }

    async function loadQuestion() {
        question = await api<QuestionDetail>(
            "GET",
            `/api/v1/questions/${uuid}`,
        );
        syncMetaFields();
    }

    async function fetchQuestion() {
        const wasAtBottom = chatAtBottom;
        const res = await fetch(withBase(`/api/v1/questions/${uuid}`));
        if (!res.ok) return;
        question = asQuestionDetail(await res.json());
        syncMetaFields();
        await afterChatUpdate(wasAtBottom);
    }

    async function afterChatUpdate(wasAtBottom: boolean) {
        await tick();
        if (!wasAtBottom) showScrollToBottom = true;
        else scrollChatToBottom(false);
    }

    function onChatScroll() {
        if (!chatBox) return;
        const threshold = 80;
        chatAtBottom =
            chatBox.scrollHeight - chatBox.scrollTop - chatBox.clientHeight <
            threshold;
        if (chatAtBottom) showScrollToBottom = false;
    }

    function scrollChatToBottom(smooth = true) {
        if (!chatBox) return;
        chatBox.scrollTo({
            top: chatBox.scrollHeight,
            behavior: smooth ? "smooth" : "auto",
        });
        showScrollToBottom = false;
        chatAtBottom = true;
    }

    async function updateQuestion(payload: Record<string, unknown>) {
        if (savingMeta || !question) return false;
        savingMeta = true;
        try {
            question = await api<QuestionDetail>(
                "PUT",
                `/api/v1/questions/${question.uuid}`,
                payload,
            );
            syncMetaFields();
            notice.show({ message: "更新しました", type: "success" });
            return true;
        } catch (e) {
            notice.show({
                message: apiErrorMessage(e, "更新に失敗しました"),
                type: "error",
            });
            syncMetaFields();
            return false;
        } finally {
            savingMeta = false;
        }
    }

    async function saveTitle() {
        if (question?.supportStatus === "not_required") return;
        const title = editTitle.trim();
        if (!title || title === question?.title) return;
        await updateQuestion({ title });
    }

    async function saveStatus() {
        if (!editStatus || editStatus === question?.supportStatus) return;
        if (editStatus === "done") {
            openDoneModal();
            return;
        }
        await updateQuestion({ status: editStatus });
    }

    function openDoneModal() {
        const sum = question?.summary;
        doneSummaryContent = sum?.content || "";
        doneSummaryAnswer = sum?.answer || "";
        doneSelectedReferUuids = [];
        if (sum?.references?.length && question) {
            for (const savedRef of sum.references) {
                const match = question.refers.find(
                    (r) => r.name === savedRef.name && r.url === savedRef.url,
                );
                if (match?.uuid) doneSelectedReferUuids.push(match.uuid);
            }
        }
        showDoneModal = true;
    }

    async function submitDone() {
        if (
            submittingDone ||
            !doneSummaryContent.trim() ||
            !doneSummaryAnswer.trim()
        )
            return;
        submittingDone = true;
        try {
            const ok = await updateQuestion({
                status: "done",
                summary: {
                    content: doneSummaryContent.trim(),
                    answer: doneSummaryAnswer.trim(),
                    referUuids: doneSelectedReferUuids.slice(),
                },
            });
            if (ok) showDoneModal = false;
            else editStatus = question?.supportStatus || "pending";
        } finally {
            submittingDone = false;
        }
    }

    async function saveAnswerDue() {
        if (question?.supportStatus === "not_required") return;
        const current = toDateInputValue(question?.answerDue);
        if (editAnswerDue === current || !editAnswerDue) return;
        await updateQuestion({ answerDue: editAnswerDue });
    }

    async function saveTags(tags: string[]) {
        if (question?.supportStatus === "not_required") return false;
        return updateQuestion({ tags });
    }

    async function applyTagSelection(tags: string[]) {
        if (savingMeta || !question) return;
        const current = question.tags || [];
        selectedTags = tags;
        if (
            tags.length === current.length &&
            tags.every((t, i) => t === current[i])
        )
            return;
        const ok = await saveTags(tags);
        if (!ok) selectedTags = [...current];
    }

    function isInputLocked() {
        return (
            question?.supportStatus === "done" ||
            question?.supportStatus === "not_required"
        );
    }

    function isEditableInfoPanel() {
        return (
            (Boolean(me?.isSupporter || me?.isAdmin) && !isMyQuestion) ||
            editStatus !== "done"
        );
    }

    async function ensureChatUserIcon(userUuid: string) {
        if (!userUuid || resolvedUserIcons[userUuid]) return;
        const icon = await fetchUserIcon(userUuid);
        if (icon)
            resolvedUserIcons = { ...resolvedUserIcons, [userUuid]: icon };
    }

    function shown(item: ChatTimelineEntry) {
        if (!me) return false;
        return isShownItem(item, {
            hideChatRefers,
            hideChatMemos,
            isSelf: isSelfItem(item, me),
            canViewAll: viewAll,
        });
    }

    function chatAlignment(item: ChatTimelineEntry) {
        if (!me) return "chat-start";
        return isSelfItem(item, me) ||
            (!isMyQuestion && me.isSupporter && item.kind === "answer")
            ? "chat-end"
            : "chat-start";
    }

    async function appendContent() {
        if (!question) return;
        await api("POST", `/api/v1/questions/${question.uuid}/contents`, {
            content: composerText,
        });
        composerText = "";
        await fetchQuestion();
        scrollChatToBottom();
    }

    async function addAnswer() {
        if (!question) return;
        await api("POST", `/api/v1/questions/${question.uuid}/answers`, {
            content: composerText,
            refers: [],
        });
        composerText = "";
        await fetchQuestion();
        scrollChatToBottom();
    }

    async function addMemo() {
        if (!question) return;
        await api("POST", `/api/v1/questions/${question.uuid}/memos`, {
            content: composerText,
        });
        composerText = "";
        await fetchQuestion();
        scrollChatToBottom();
    }

    async function confirmDelete() {
        if (!deleteTarget || deletingItem || !question || !me) return;
        const { kind, uuid: itemUuid } = deleteTarget;
        let path = "";
        if (kind === "memo")
            path = `/api/v1/questions/${question.uuid}/memos/${itemUuid}`;
        else if (kind === "refer")
            path = `/api/v1/questions/${question.uuid}/refers/${itemUuid}`;
        else if (kind === "answer")
            path = `/api/v1/questions/${question.uuid}/answers/${itemUuid}`;
        else if (kind === "content")
            path = `/api/v1/questions/${question.uuid}/contents/${itemUuid}`;
        deletingItem = true;
        try {
            await api("DELETE", path, { isMyQuestion });
            showDeleteModal = false;
            deleteTarget = null;
            await fetchQuestion();
            notice.show({ message: "削除しました", type: "success" });
        } catch (e) {
            notice.show({
                message: apiErrorMessage(e, "削除に失敗しました"),
                type: "error",
            });
        } finally {
            deletingItem = false;
        }
    }

    async function submitRefers() {
        if (savingRefers || !question) return;
        const refers = referRows
            .filter((r) => r.name.trim() || r.url.trim())
            .filter((r) => validateUrl(r.url))
            .map((r) => ({ name: r.name.trim(), url: r.url.trim() }));
        if (!refers.length) return;
        savingRefers = true;
        try {
            await api("POST", `/api/v1/questions/${question.uuid}/refers`, {
                refers,
            });
            showReferModal = false;
            await fetchQuestion();
            scrollChatToBottom();
            notice.show({ message: "引用情報を登録しました", type: "success" });
        } catch (e) {
            notice.show({
                message: apiErrorMessage(e, "引用情報の登録に失敗しました"),
                type: "error",
            });
        } finally {
            savingRefers = false;
        }
    }

    async function confirmDeleteQuestion() {
        if (deletingQuestion || !question) return;
        deletingQuestion = true;
        try {
            await api("DELETE", `/api/v1/questions/${question.uuid}`);
            goto(withBase("/"));
        } catch (e) {
            notice.show({
                message: apiErrorMessage(e, "削除に失敗しました"),
                type: "error",
            });
        } finally {
            deletingQuestion = false;
        }
    }

    async function confirmNewQuestionNo() {
        reopeningQuestion = true;
        try {
            editStatus = "supporting";
            await updateQuestion({ status: "supporting" });
            if (question?.supportStatus === "supporting")
                showNewQuestionModal = false;
        } finally {
            reopeningQuestion = false;
        }
    }

    function mountUserIcon(_n: HTMLElement, userUuid: string) {
        void ensureChatUserIcon(userUuid);
    }

    function cancelDoneModal() {
        if (submittingDone) return;
        showDoneModal = false;
        editStatus = question?.supportStatus || editStatus;
    }

    onMount(() => {
        const events = [
            "create-content",
            "create-answer",
            "create-memo",
            "create-refer",
            "update-question",
        ] as const;
        const handler = (e: Event) => {
            const detail = (e as CustomEvent).detail as QuestionDetail;
            if (detail?.uuid === uuid) void fetchQuestion();
        };
        for (const ev of events) window.addEventListener(ev, handler);

        void (async () => {
            await loadQuestion();
            await tick();
            scrollChatToBottom(false);
        })();

        return () => {
            for (const ev of events) window.removeEventListener(ev, handler);
        };
    });
</script>

<svelte:head><title>質問詳細 - Solvi</title></svelte:head>

{#if question && me}
    <div class="flex min-h-[calc(100vh-4rem)] flex-col overflow-hidden">
        <div class="flex shrink-0 items-center justify-between gap-2">
            <a href={withBase("/")} class="btn btn-ghost btn-sm gap-2">
                <ArrowLeft class="h-4 w-4" />一覧に戻る
            </a>
            {#if me.isAdmin}
                <button
                    type="button"
                    class="btn btn-ghost btn-sm text-error"
                    onclick={() => (showDeleteQuestionModal = true)}>
                    質問を削除
                </button>
            {/if}
        </div>

        <div
            class="flex min-h-0 flex-1 flex-col gap-6 overflow-hidden lg:flex-row p-4 md:p-6">
            <div
                class="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm">
                <div class="relative flex min-h-0 flex-1 flex-col">
                    <div
                        bind:this={chatBox}
                        onscroll={onChatScroll}
                        class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto bg-base-200/40 p-6">
                        {#each timeline as item (item.uuid + item.kind)}
                            {#if shown(item)}
                                {#if item.kind === "refer" || (item.kind === "memo" && !isMyQuestion)}
                                    <div class="flex justify-center py-1">
                                        <div
                                            class="w-full max-w-3xl rounded-xl border border-base-300 bg-base-100/90 px-4 py-3 shadow-sm">
                                            <div class="flex items-start gap-3">
                                                <div
                                                    class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-info/10 text-info">
                                                    {#if item.kind === "memo"}
                                                        <StickyNote
                                                            class="h-4 w-4" />
                                                    {:else}
                                                        <Link2
                                                            class="h-4 w-4" />
                                                    {/if}
                                                </div>
                                                <div class="min-w-0 flex-1">
                                                    <span
                                                        class="text-xs font-semibold text-base-content/60">
                                                        {item.kind === "memo"
                                                            ? "メモ"
                                                            : "引用"}
                                                    </span>
                                                    {#if item.kind === "refer" && item.url}
                                                        <a
                                                            class="link link-primary mt-1 block truncate text-sm font-medium"
                                                            href={item.url}
                                                            target="_blank"
                                                            rel="noopener">
                                                            {item.name}
                                                        </a>
                                                    {:else if item.kind === "memo" && viewAll}
                                                        <button
                                                            type="button"
                                                            class="mt-1 w-full text-left text-sm font-medium {memoHasMoreLines(
                                                                item.content,
                                                            )
                                                                ? 'cursor-pointer'
                                                                : ''}"
                                                            onclick={() => {
                                                                if (
                                                                    !memoHasMoreLines(
                                                                        item.content,
                                                                    )
                                                                )
                                                                    return;
                                                                expandedTimelineMemos =
                                                                    {
                                                                        ...expandedTimelineMemos,
                                                                        [item.uuid]:
                                                                            !expandedTimelineMemos[
                                                                                item
                                                                                    .uuid
                                                                            ],
                                                                    };
                                                            }}>
                                                            {#if expandedTimelineMemos[item.uuid]}
                                                                <span
                                                                    class="whitespace-pre-wrap">
                                                                    {item.content}
                                                                </span>
                                                            {:else}
                                                                <span
                                                                    class="block truncate">
                                                                    {showMemoFirstLine(
                                                                        item.content,
                                                                    )}
                                                                </span>
                                                            {/if}
                                                        </button>
                                                    {/if}
                                                    <div
                                                        class="mt-1 flex justify-between">
                                                        <time
                                                            class="text-xs text-base-content/50">
                                                            {new Date(
                                                                item.createdAt,
                                                            ).toLocaleString(
                                                                "ja-JP",
                                                            )}
                                                        </time>
                                                        {#if canDeleteTimelineItem(item, me, isMyQuestion)}
                                                            <button
                                                                type="button"
                                                                class="btn btn-ghost btn-xs text-error"
                                                                onclick={() => {
                                                                    deleteTarget =
                                                                        {
                                                                            kind: item.kind as DeleteTarget["kind"],
                                                                            uuid: item.uuid,
                                                                        };
                                                                    showDeleteModal = true;
                                                                }}>
                                                                削除
                                                            </button>
                                                        {/if}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                {:else if item.kind === "content" || item.kind === "answer"}
                                    <div class="chat {chatAlignment(item)}">
                                        <div
                                            class="chat-image avatar"
                                            use:mountUserIcon={item.userUuid}>
                                            {#if resolvedUserIcons[item.userUuid]}
                                                <div
                                                    class="h-10 w-10 overflow-hidden rounded-full">
                                                    <img
                                                        src={resolvedUserIcons[
                                                            item.userUuid
                                                        ]}
                                                        alt={item.userName}
                                                        class="object-cover" />
                                                </div>
                                            {:else}
                                                <div class="chat-image avatar">
                                                    <div
                                                        class="h-10 w-10 overflow-hidden rounded-full">
                                                        <div
                                                            class="grid h-full w-full place-items-center bg-primary text-xs font-semibold text-primary-content">
                                                            {(
                                                                item.userName ||
                                                                "?"
                                                            ).slice(0, 1)}
                                                        </div>
                                                    </div>
                                                </div>
                                            {/if}
                                        </div>
                                        <div
                                            class="chat-header text-xs opacity-60">
                                            <span>{item.userName}</span>
                                            <time class="ml-2">
                                                {new Date(
                                                    item.createdAt,
                                                ).toLocaleString("ja-JP")}
                                            </time>
                                        </div>
                                        <div
                                            class="chat-bubble whitespace-pre-wrap text-sm leading-relaxed text-base-content bg-base-100 {item.kind ===
                                            'content'
                                                ? 'chat-bubble-secondary'
                                                : item.kind === 'answer'
                                                  ? 'chat-bubble-primary'
                                                  : ''}">
                                            {item.content}
                                        </div>
                                        {#if canDeleteTimelineItem(item, me, isMyQuestion)}
                                            <div class="chat-footer">
                                                <button
                                                    type="button"
                                                    class="btn btn-ghost btn-xs text-error"
                                                    onclick={() => {
                                                        deleteTarget = {
                                                            kind: item.kind as DeleteTarget["kind"],
                                                            uuid: item.uuid,
                                                        };
                                                        showDeleteModal = true;
                                                    }}>
                                                    削除
                                                </button>
                                            </div>
                                        {/if}
                                    </div>
                                {/if}
                            {/if}
                        {/each}
                    </div>
                    {#if showScrollToBottom}
                        <button
                            type="button"
                            class="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 btn btn-circle btn-sm border border-base-300 bg-base-100 shadow-lg"
                            onclick={() => scrollChatToBottom()}
                            aria-label="最新メッセージへ">
                            <ArrowDown class="h-4 w-4" />
                        </button>
                    {/if}
                </div>

                <div class="shrink-0 border-t border-base-300 p-4">
                    <div class="mb-3 flex flex-wrap items-center gap-2">
                        {#if isStaffOtherQuestion}
                            <button
                                type="button"
                                class="btn btn-sm btn-ghost gap-1 {showMemoList
                                    ? 'bg-slate-200'
                                    : ''}"
                                onclick={() => {
                                    showReferList = false;
                                    showMemoList = !showMemoList;
                                }}>
                                <List class="h-4 w-4" /> メモ一覧
                                <span class="badge badge-sm badge-ghost">
                                    {(question.memos || []).length}
                                </span>
                            </button>
                        {/if}
                        <button
                            type="button"
                            class="btn btn-sm btn-ghost gap-1 {showReferList
                                ? 'bg-slate-200'
                                : ''}"
                            onclick={() => {
                                showMemoList = false;
                                showReferList = !showReferList;
                            }}>
                            <List class="h-4 w-4" /> 引用一覧
                            <span class="badge badge-sm badge-ghost">
                                {question.refers.length}
                            </span>
                        </button>
                    </div>

                    {#if showReferList}
                        <div
                            class="mb-3 max-h-40 overflow-y-auto rounded-xl border border-base-300 bg-base-200/50 p-3">
                            {#if !question.refers.length}
                                <p class="text-xs text-base-content/50">
                                    まだ引用はありません
                                </p>
                            {:else}
                                <ul class="space-y-2">
                                    {#each question.refers as r (r.uuid || r.url)}
                                        <li
                                            class="flex items-center gap-2 rounded-lg bg-base-100 px-3 py-2 text-sm">
                                            <ExternalLink
                                                class="h-4 w-4 shrink-0 text-base-content/40" />
                                            <a
                                                class="link link-primary min-w-0 truncate"
                                                href={r.url}
                                                target="_blank"
                                                rel="noopener">
                                                {r.name}
                                            </a>
                                            {#if canDeleteTimelineItem({ ...r, kind: "refer", uuid: r.uuid ?? "", content: "", userName: "", isSupporter: false, isAdmin: false, userUuid: r.userUuid || "", createdAt: r.createdAt || "" }, me, isMyQuestion)}
                                                <button
                                                    type="button"
                                                    class="btn btn-ghost btn-xs text-error"
                                                    onclick={() => {
                                                        deleteTarget = {
                                                            kind: "refer",
                                                            uuid: r.uuid || "",
                                                        };
                                                        showDeleteModal = true;
                                                    }}>
                                                    削除
                                                </button>
                                            {/if}
                                        </li>
                                    {/each}
                                </ul>
                            {/if}
                        </div>
                    {/if}

                    {#if showMemoList && isStaffOtherQuestion}
                        <div
                            class="mb-3 max-h-40 overflow-y-auto rounded-xl border border-base-300 bg-base-200/50 p-3">
                            <ul class="space-y-2">
                                {#each question.memos || [] as memo (memo.uuid)}
                                    <li>
                                        <button
                                            type="button"
                                            class="flex w-full cursor-pointer items-center gap-2 rounded-lg bg-base-100 px-3 py-2 text-left text-sm"
                                            onclick={() => {
                                                if (
                                                    !memoHasMoreLines(
                                                        memo.content,
                                                    )
                                                )
                                                    return;
                                                expandedListMemos = {
                                                    ...expandedListMemos,
                                                    [memo.uuid]:
                                                        !expandedListMemos[
                                                            memo.uuid
                                                        ],
                                                };
                                            }}>
                                            <StickyNote
                                                class="h-4 w-4 shrink-0 text-base-content/40" />
                                            <div class="min-w-0 flex-1">
                                                {#if expandedListMemos[memo.uuid]}
                                                    <p
                                                        class="whitespace-pre-wrap">
                                                        {memo.content}
                                                    </p>
                                                {:else}
                                                    <p>
                                                        {showMemoFirstLine(
                                                            memo.content,
                                                        )}
                                                    </p>
                                                {/if}
                                            </div>
                                        </button>
                                    </li>
                                {/each}
                            </ul>
                        </div>
                    {/if}

                    {#if !me.isAdmin || me.isSupporter || isMyQuestion}
                        <div
                            class="dropdown dropdown-top mb-3 w-full {question.supportStatus ===
                            'done'
                                ? 'dropdown-hover'
                                : ''}">
                            <textarea
                                class="textarea textarea-bordered w-full text-sm {isInputLocked()
                                    ? 'cursor-not-allowed opacity-60'
                                    : ''}"
                                rows="3"
                                bind:value={composerText}
                                placeholder="メッセージを入力..."
                                disabled={isInputLocked()}></textarea>
                            {#if question.supportStatus === "done"}
                                <div
                                    tabindex="0"
                                    role="dialog"
                                    aria-label="追加質問の案内"
                                    class="dropdown-content z-20 mb-0 w-full rounded-xl border border-base-300 bg-base-100 p-4 shadow-lg">
                                    <p class="text-sm text-base-content/80">
                                        お手数をおかけしますが、追加の質問は新規に質問を作成してください。
                                    </p>
                                    {#if isMyQuestion}
                                        <button
                                            type="button"
                                            class="btn btn-primary btn-sm mt-3"
                                            onclick={() =>
                                                (showNewQuestionModal = true)}>
                                            質問を作成する
                                        </button>
                                    {:else if isSupporterQuestion}
                                        <button
                                            type="button"
                                            class="btn btn-primary btn-sm mt-3"
                                            disabled={savingMeta}
                                            onclick={confirmNewQuestionNo}>
                                            ステータスを対応中に戻す
                                        </button>
                                    {/if}
                                </div>
                            {/if}
                        </div>
                        <div
                            class="flex flex-wrap gap-2 {isMyQuestion
                                ? 'justify-end'
                                : 'justify-between'}">
                            {#if isSupporterQuestion}
                                <button
                                    type="button"
                                    class="btn btn-sm btn-outline gap-1"
                                    disabled={question.supportStatus ===
                                        "not_required"}
                                    onclick={() => {
                                        referRows = [{ name: "", url: "" }];
                                        showReferModal = true;
                                    }}>
                                    引用の追加
                                </button>
                            {/if}
                            <div class="flex gap-2">
                                {#if isMyQuestion}
                                    <button
                                        type="button"
                                        class="btn btn-sm btn-outline"
                                        disabled={!composerText.trim() ||
                                            isInputLocked()}
                                        onclick={appendContent}>
                                        送信
                                    </button>
                                {:else if isSupporterQuestion}
                                    <button
                                        type="button"
                                        class="btn btn-sm btn-outline"
                                        disabled={!composerText.trim() ||
                                            isInputLocked()}
                                        onclick={addMemo}>
                                        メモ保存
                                    </button>
                                    <button
                                        type="button"
                                        class="btn btn-primary btn-sm"
                                        disabled={!composerText.trim() ||
                                            isInputLocked()}
                                        onclick={addAnswer}>
                                        送信
                                    </button>
                                {/if}
                            </div>
                        </div>
                    {/if}
                </div>
            </div>

            {#if isStaffOtherQuestion}
                <div class="flex shrink-0 max-h-full min-h-0 flex-col">
                    <div
                        class="flex h-full max-h-full min-h-0 flex-row-reverse items-stretch">
                        <button
                            type="button"
                            class="btn btn-ghost h-auto min-h-0 shrink-0 rounded-none rounded-l-xl border border-base-300 border-r-0 bg-base-100 px-2 py-4 shadow-sm"
                            onclick={() => ui.toggleMetaPanel()}
                            aria-expanded={ui.metaPanelOpen}>
                            <span class="flex flex-col items-center gap-2">
                                <span
                                    class="text-xs font-semibold [writing-mode:vertical-rl]">
                                    質問情報
                                </span>
                                <ChevronLeft
                                    class="h-4 w-4 transition-transform {ui.metaPanelOpen
                                        ? 'rotate-180'
                                        : ''}" />
                            </span>
                        </button>
                        <div
                            class="overflow-hidden transition-[width] duration-300 ease-in-out {ui.metaPanelOpen
                                ? 'w-80 overflow-visible'
                                : 'pointer-events-none w-0'}">
                            <div
                                class="flex h-full w-80 flex-col rounded-2xl border border-base-300 bg-base-100 shadow-sm">
                                <div
                                    class="min-h-0 flex-1 space-y-4 overflow-y-auto p-5">
                                    <div class="flex items-center gap-4">
                                        {#if question.questionUserIcon}
                                            <img
                                                src={question.questionUserIcon}
                                                alt={question.questionUserName}
                                                class="h-12 w-12 rounded-full object-cover" />
                                        {:else}
                                            <span
                                                class="grid h-12 w-12 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-content">
                                                {(
                                                    question.questionUserName ||
                                                    "?"
                                                ).slice(0, 1)}
                                            </span>
                                        {/if}
                                        <div>
                                            <p
                                                class="text-sm text-base-content/60">
                                                {question.questionUserDepartment}
                                            </p>
                                            <p class="text-lg font-semibold">
                                                {question.questionUserName}
                                            </p>
                                        </div>
                                    </div>
                                    {#if isEditableInfoPanel()}
                                        <div
                                            class="space-y-3 border-t border-base-300 pt-4">
                                            <label class="form-control w-full">
                                                <span
                                                    class="label-text text-xs font-semibold text-base-content/60">
                                                    タイトル
                                                </span>
                                                <input
                                                    type="text"
                                                    class="input input-bordered input-sm w-full"
                                                    bind:value={editTitle}
                                                    onchange={saveTitle}
                                                    disabled={savingMeta ||
                                                        editStatus === "done" ||
                                                        question.supportStatus ===
                                                            "not_required"} />
                                            </label>
                                            <label class="form-control w-full">
                                                <span
                                                    class="label-text text-xs font-semibold text-base-content/60">
                                                    ステータス
                                                </span>
                                                <select
                                                    class="select select-bordered select-sm w-full"
                                                    bind:value={editStatus}
                                                    onchange={saveStatus}
                                                    disabled={savingMeta}>
                                                    <option value="pending">
                                                        未対応
                                                    </option>
                                                    <option value="supporting">
                                                        対応中
                                                    </option>
                                                    <option value="done">
                                                        完了
                                                    </option>
                                                    <option
                                                        value="not_required">
                                                        対応不要
                                                    </option>
                                                </select>
                                            </label>
                                            {#if editStatus !== "done"}
                                                <div>
                                                    <p
                                                        class="mb-1 text-xs font-semibold text-base-content/60">
                                                        タグ
                                                    </p>
                                                    <TagPicker
                                                        bind:selectedTags
                                                        disabled={savingMeta ||
                                                            question.supportStatus ===
                                                                "not_required"}
                                                        onSelectionChange={applyTagSelection} />
                                                </div>
                                            {:else}
                                                <div
                                                    class="flex flex-wrap gap-1">
                                                    {#each question.tags || [] as tag (tag)}
                                                        <span
                                                            class="badge badge-outline badge-sm">
                                                            {tag}
                                                        </span>
                                                    {/each}
                                                </div>
                                            {/if}
                                            <label class="form-control w-full">
                                                <span
                                                    class="label-text text-xs font-semibold text-base-content/60">
                                                    回答期日
                                                </span>
                                                <input
                                                    type="date"
                                                    class="input input-bordered input-sm w-full"
                                                    bind:value={editAnswerDue}
                                                    onchange={saveAnswerDue}
                                                    disabled={savingMeta ||
                                                        editStatus === "done" ||
                                                        question.supportStatus ===
                                                            "not_required"} />
                                            </label>
                                        </div>
                                    {/if}
                                    <div
                                        class="space-y-3 border-t border-base-300 pt-4">
                                        <div
                                            class="join w-full rounded-lg border border-base-300/60">
                                            <button
                                                type="button"
                                                class="join-item btn btn-xs w-1/2 border-0 {!hideChatRefers
                                                    ? 'bg-info/10 font-medium text-info'
                                                    : ''}"
                                                onclick={() =>
                                                    (hideChatRefers = false)}>
                                                引用表示
                                            </button>
                                            <button
                                                type="button"
                                                class="join-item btn btn-xs w-1/2 border-0 {hideChatRefers
                                                    ? 'bg-info/10 font-medium text-info'
                                                    : ''}"
                                                onclick={() =>
                                                    (hideChatRefers = true)}>
                                                引用非表示
                                            </button>
                                        </div>
                                        <div
                                            class="join w-full rounded-lg border border-base-300/60">
                                            <button
                                                type="button"
                                                class="join-item btn btn-xs w-1/2 border-0 {!hideChatMemos
                                                    ? 'bg-info/10 font-medium text-info'
                                                    : ''}"
                                                onclick={() =>
                                                    (hideChatMemos = false)}>
                                                メモ表示
                                            </button>
                                            <button
                                                type="button"
                                                class="join-item btn btn-xs w-1/2 border-0 {hideChatMemos
                                                    ? 'bg-info/10 font-medium text-info'
                                                    : ''}"
                                                onclick={() =>
                                                    (hideChatMemos = true)}>
                                                メモ非表示
                                            </button>
                                        </div>
                                    </div>
                                    <p class="text-xs">
                                        <span
                                            class="badge badge-sm {statusBadge(
                                                question.supportStatus,
                                            )}">
                                            {statusLabel(
                                                question.supportStatus,
                                                true,
                                            )}
                                        </span>
                                        <span class="ml-2 text-base-content/60">
                                            期日 {formatDue(question.answerDue)}
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            {/if}
        </div>
    </div>

    <div class="modal backdrop-blur-sm {modalOpenClass(showReferModal)}">
        <div class="modal-box max-w-2xl rounded-2xl shadow-2xl">
            <h3 class="mb-2 text-lg font-bold">引用の追加</h3>
            {#each referRows as row, index (index)}
                <div
                    class="mb-2 grid gap-2 rounded-xl border border-base-300 bg-base-200/40 p-3 sm:grid-cols-[1fr_1fr_auto]">
                    <input
                        type="text"
                        class="input input-bordered input-sm"
                        placeholder="タイトル"
                        bind:value={row.name} />
                    <input
                        type="url"
                        class="input input-bordered input-sm"
                        placeholder="https://"
                        bind:value={row.url} />
                    <button
                        type="button"
                        class="btn btn-sm btn-ghost text-error"
                        disabled={referRows.length <= 1}
                        onclick={() =>
                            (referRows = referRows.filter(
                                (_, i) => i !== index,
                            ))}>
                        ×
                    </button>
                </div>
            {/each}
            <button
                type="button"
                class="btn btn-sm btn-outline"
                onclick={() =>
                    (referRows = [...referRows, { name: "", url: "" }])}>
                行を追加
            </button>
            <div class="modal-action">
                <button
                    type="button"
                    class="btn btn-ghost"
                    onclick={() => (showReferModal = false)}>
                    閉じる
                </button>
                <button
                    type="button"
                    class="btn btn-primary"
                    onclick={submitRefers}
                    disabled={savingRefers}>
                    登録
                </button>
            </div>
        </div>
        <button
            type="button"
            class="modal-backdrop bg-opacity-100"
            onclick={() => (showReferModal = false)}
            aria-label="閉じる"></button>
    </div>

    <div class="modal backdrop-blur-sm {modalOpenClass(showDeleteModal)}">
        <div class="modal-box rounded-2xl shadow-2xl">
            <h3 class="mb-4 text-lg font-bold">削除の確認</h3>
            <p class="text-sm">{deleteModalMessage(deleteTarget)}</p>
            <div class="modal-action">
                <button
                    type="button"
                    class="btn btn-ghost"
                    onclick={() => (showDeleteModal = false)}
                    disabled={deletingItem}>
                    キャンセル
                </button>
                <button
                    type="button"
                    class="btn btn-error"
                    onclick={confirmDelete}
                    disabled={deletingItem}>
                    削除
                </button>
            </div>
        </div>
        <button
            type="button"
            class="modal-backdrop bg-opacity-100"
            onclick={() => (showDeleteModal = false)}
            aria-label="閉じる"></button>
    </div>

    <div
        class="modal backdrop-blur-sm {modalOpenClass(
            showDeleteQuestionModal,
        )}">
        <div class="modal-box rounded-2xl shadow-2xl">
            <h3 class="mb-4 text-lg font-bold">質問の削除</h3>
            <p class="text-sm">
                この質問を削除しますか？この操作は取り消せません。
            </p>
            <div class="modal-action">
                <button
                    type="button"
                    class="btn btn-ghost"
                    onclick={() => (showDeleteQuestionModal = false)}
                    disabled={deletingQuestion}>
                    キャンセル
                </button>
                <button
                    type="button"
                    class="btn btn-error"
                    onclick={confirmDeleteQuestion}
                    disabled={deletingQuestion}>
                    削除
                </button>
            </div>
        </div>
        <button
            type="button"
            class="modal-backdrop bg-opacity-100"
            onclick={() => (showDeleteQuestionModal = false)}
            aria-label="閉じる"></button>
    </div>

    <div class="modal backdrop-blur-sm {modalOpenClass(showDoneModal)}">
        <div class="modal-box max-w-xl rounded-2xl shadow-2xl">
            <h3 class="mb-3 text-lg font-bold">対応完了の確認</h3>
            <label class="form-control w-full">
                <span class="label-text text-xs">質問の要約 *</span>
                <textarea
                    class="textarea textarea-bordered mt-1 h-24 w-full"
                    bind:value={doneSummaryContent}
                    disabled={submittingDone}></textarea>
            </label>
            <label class="form-control mt-3 w-full">
                <span class="label-text text-xs">対応の要約 *</span>
                <textarea
                    class="textarea textarea-bordered mt-1 h-24 w-full"
                    bind:value={doneSummaryAnswer}
                    disabled={submittingDone}></textarea>
            </label>
            <div
                class="mt-3 max-h-48 overflow-y-auto rounded-lg border border-base-300 p-2">
                {#each question.refers as r (r.uuid || r.url)}
                    <label class="flex cursor-pointer items-start gap-2 p-1">
                        <input
                            type="checkbox"
                            class="checkbox checkbox-sm mt-0.5"
                            value={r.uuid}
                            checked={doneSelectedReferUuids.includes(
                                r.uuid || "",
                            )}
                            onchange={(e) => {
                                const id = r.uuid || "";
                                if ((e.target as HTMLInputElement).checked) {
                                    if (!doneSelectedReferUuids.includes(id))
                                        doneSelectedReferUuids = [
                                            ...doneSelectedReferUuids,
                                            id,
                                        ];
                                } else {
                                    doneSelectedReferUuids =
                                        doneSelectedReferUuids.filter(
                                            (x) => x !== id,
                                        );
                                }
                            }} />
                        <span class="text-xs">
                            <span class="font-medium">{r.name}</span><span
                                class="block truncate text-base-content/60">
                                {r.url}
                            </span>
                        </span>
                    </label>
                {/each}
            </div>
            <div class="modal-action">
                <button
                    type="button"
                    class="btn btn-ghost"
                    onclick={cancelDoneModal}
                    disabled={submittingDone}>
                    キャンセル
                </button>
                <button
                    type="button"
                    class="btn btn-primary"
                    onclick={submitDone}
                    disabled={submittingDone ||
                        !doneSummaryContent.trim() ||
                        !doneSummaryAnswer.trim()}>
                    完了へと変更
                </button>
            </div>
        </div>
        <button
            type="button"
            class="modal-backdrop bg-opacity-100"
            onclick={cancelDoneModal}
            aria-label="閉じる"></button>
    </div>

    <div class="modal backdrop-blur-sm {modalOpenClass(showNewQuestionModal)}">
        <div class="modal-box max-w-md rounded-2xl shadow-2xl">
            <h3 class="mb-4 text-lg font-bold">問題は解決しましたか？</h3>
            <div class="modal-action">
                <button
                    type="button"
                    class="btn btn-outline"
                    onclick={confirmNewQuestionNo}
                    disabled={reopeningQuestion}>
                    いいえ
                </button>
                <button
                    type="button"
                    class="btn btn-primary"
                    onclick={() => goto(withBase("/questions/new"))}
                    disabled={reopeningQuestion}>
                    はい
                </button>
            </div>
        </div>
        <button
            type="button"
            class="modal-backdrop bg-opacity-100"
            onclick={() => !reopeningQuestion && (showNewQuestionModal = false)}
            aria-label="閉じる"></button>
    </div>
{:else}
    <p class="text-sm text-base-content/60">読み込み中…</p>
{/if}
