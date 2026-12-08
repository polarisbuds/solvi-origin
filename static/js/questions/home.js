import { publicPath } from "../path.js";
import { QuestionListItem } from "../model/question.js";
import { User } from "../model/user.js";
import { pagerMethods } from "../pagination.js";
import {
    activeOutlineClass,
    isCardView as matchCardView,
    isTableView as matchTableView,
    joinDateTime,
    selectionCountLabel,
} from "../display.js";

const VIEW_MODE_KEY = "solvi.home.viewMode";
const STATUS_OPTIONS = [
    { value: "pending", label: "未対応" },
    { value: "supporting", label: "対応中" },
    { value: "done", label: "対応済" },
    { value: "not_required", label: "対応不要" },
];

function statusLabel(s) {
    return (
        {
            pending: "未対応",
            supporting: "対応中",
            done: "対応済",
            not_required: "対応不要",
        }[s] || s
    );
}

function statusBadge(s) {
    return (
        {
            pending: "badge-ghost",
            supporting: "badge-warning",
            done: "badge-success",
            not_required: "badge-neutral",
        }[s] || "badge-ghost"
    );
}

function rowClass(supportStatus) {
    return supportStatus === "not_required"
        ? "bg-base-300 hover:bg-base-300/80"
        : "hover:bg-base-200/60";
}

function cardClass(supportStatus) {
    return supportStatus === "not_required" ? "bg-base-300" : "bg-base-100";
}

function toListItem(dto) {
    if (dto instanceof QuestionListItem) return dto;
    return QuestionListItem.fromJSON(dto);
}

document.addEventListener("alpine:init", () => {
    Alpine.data("solviHome", () => ({
        questions: [],
        currentUser: {},
        filter: "",
        viewMode: "table",
        sortDir: "created.desc",
        selectedDues: [],
        selectedTags: [],
        selectedStatuses: [],
        supportKind: "all",
        showNotRequired: false,
        showOnlyMyQuestion: false,
        isSupporter: window.solviIsSupporter === "true",
        isAdmin: window.solviIsAdmin === "true",
        canViewAll: window.solviCanViewAll === "true",
        statusOptions: STATUS_OPTIONS,
        userIconMap: {},
        resolvedUserIcons: {},
        ...pagerMethods("visibleQuestions"),

        init() {
            const savedView = localStorage.getItem(VIEW_MODE_KEY);
            if (savedView === "table" || savedView === "card") {
                this.viewMode = savedView;
            }

            const el = document.getElementById("questions-json");
            const uEl = document.getElementById("user-json");
            if (el) {
                const json = JSON.parse(el.textContent) || [];
                this.questions = Array.from(json).map((dto) =>
                    QuestionListItem.fromJSON(dto),
                );
            }
            if (uEl) {
                this.currentUser = User.fromJSON(
                    JSON.parse(uEl.textContent || "{}"),
                );
            }
            if (typeof lucide !== "undefined") lucide.createIcons();
            document.addEventListener("create-question", (e) => {
                this.upsertQuestion(e.detail);
            });
            document.addEventListener("update-question", (e) => {
                this.upsertQuestion(e.detail);
            });
            document.addEventListener("delete-question", (e) => {
                this.deleteQuestion(e.detail);
            });
            this.bindPager([
                "filter",
                "sortDir",
                "supportKind",
                "showNotRequired",
                "selectedDues",
                "selectedTags",
                "selectedStatuses",
            ]);
        },

        upsertQuestion(detail) {
            if (!detail?.uuid) return;
            const idx = this.questions.findIndex((q) => q.uuid === detail.uuid);
            const merged =
                idx >= 0 ? { ...this.questions[idx], ...detail } : detail;
            if (!merged.answerDue) {
                merged.answerDueDate = "";
            }
            const item = toListItem(merged);
            if (idx >= 0) {
                this.questions = [
                    ...this.questions.slice(0, idx),
                    item,
                    ...this.questions.slice(idx + 1),
                ];
            } else {
                this.questions = [item, ...this.questions];
            }
        },

        deleteQuestion(detail) {
            if (!detail?.uuid) return;
            const idx = this.questions.findIndex((q) => q.uuid === detail.uuid);
            if (idx >= 0) {
                this.questions = [
                    ...this.questions.slice(0, idx),
                    ...this.questions.slice(idx + 1),
                ];
            } else {
                this.questions = [item, ...this.questions];
            }
        },

        setViewMode(mode) {
            if (mode !== "table" && mode !== "card") return;
            this.viewMode = mode;
            localStorage.setItem(VIEW_MODE_KEY, mode);
        },

        toggleShowOnlyMyQuestion() {
            this.showOnlyMyQuestion = !this.showOnlyMyQuestion;
        },

        toggleDue(due) {
            if (this.selectedDues.includes(due)) {
                this.selectedDues = this.selectedDues.filter((t) => t !== due);
            } else {
                this.selectedDues = [...this.selectedDues, due];
            }
        },

        toggleTag(tag) {
            if (this.selectedTags.includes(tag)) {
                this.selectedTags = this.selectedTags.filter((t) => t !== tag);
            } else {
                this.selectedTags = [...this.selectedTags, tag];
            }
        },

        toggleStatus(status) {
            if (this.selectedStatuses.includes(status)) {
                this.selectedStatuses = this.selectedStatuses.filter(
                    (s) => s !== status,
                );
            } else {
                this.selectedStatuses = [...this.selectedStatuses, status];
            }
            this.showNotRequired = status === "not_required";
        },

        availableDues() {
            const dues = new Set();
            for (const q of [...this.questions].sort((a, b) =>
                this.compareDate("asc", a.answerDue, b.answerDue),
            )) {
                if (q.answerDueDate === "") continue;
                dues.add(q.answerDueDate);
            }

            return Array.from(dues).sort((a, b) => {
                return (
                    this.parseYYYYMMDD(a).getTime() -
                    this.parseYYYYMMDD(b).getTime()
                );
            });
        },

        /**
         * @returns {Date}
         */
        parseYYYYMMDD(v) {
            const [year, month, day] = v.split("/").map(Number);
            return new Date(year, month - 1, day);
        },

        availableTags() {
            const tags = new Set();
            for (const q of this.questions) {
                for (const tag of q.tags || []) tags.add(tag);
            }
            return Array.from(tags).sort((a, b) => a.localeCompare(b, "ja"));
        },

        visibleQuestions() {
            let items = [...this.questions];

            if (!this.showNotRequired) {
                items = items.filter(
                    (item) => item.supportStatus !== "not_required",
                );
            }

            if (this.showOnlyMyQuestion) {
                console.log(items, this.currentUser);
                items = items.filter((item) => {
                    return item.questionUserUUID === this.currentUser.uuid;
                });
            }

            const keyword = this.filter.trim().toLowerCase();
            const keywords = keyword.split(",").filter((k) => k);
            if (keyword) {
                items = items.filter(
                    (item) =>
                        keywords.some(
                            (
                                k, // 件名
                            ) => item.title?.toLowerCase().includes(k),
                        ) ||
                        keywords.some(
                            (
                                k, // 従業員名
                            ) =>
                                item.questionUserName
                                    ?.toLowerCase()
                                    .includes(k),
                        ) ||
                        keywords.some(
                            (
                                k, // 部署名
                            ) =>
                                item.questionUserDepartment
                                    ?.toLowerCase()
                                    .includes(k),
                        ),
                );
            }

            if (this.selectedDues.length > 0) {
                items = items.filter((item) =>
                    this.selectedDues.includes(item.answerDueDate),
                );
            }

            if (this.selectedTags.length > 0) {
                items = items.filter((item) =>
                    (item.tags || []).some((t) =>
                        this.selectedTags.includes(t),
                    ),
                );
            }

            if (this.selectedStatuses.length > 0) {
                items = items.filter((item) =>
                    this.selectedStatuses.includes(item.supportStatus),
                );
            }

            if (this.supportKind === "human") {
                items = items.filter((item) => item.isRequireHumanSupport);
            } else if (this.supportKind === "ai") {
                items = items.filter((item) => !item.isRequireHumanSupport);
            }

            if (this.sortDir.split(".").length > 1) {
                const key = this.sortDir.split(".")[0];
                const order = this.sortDir.split(".")[1];
                if (key === "due") {
                    items.sort((a, b) => {
                        return this.compareDate(
                            order,
                            a.answerDue,
                            b.answerDue,
                        );
                    });
                } else if (key === "created") {
                    items.sort((a, b) =>
                        this.compareDate(order, a.createdAt, b.createdAt),
                    );
                }
            }

            return items;
        },

        compareDate(order = "", a, b) {
            if (!a && !b) return 0;
            else if (!a) return 1;
            else if (!b) return -1;

            const aTime = a ? Date.parse(a) : NaN;
            const bTime = b ? Date.parse(b) : NaN;
            const aMissing = Number.isNaN(aTime);
            const bMissing = Number.isNaN(bTime);

            if (aMissing && bMissing) return 0;
            if (aMissing) return 1;
            if (bMissing) return -1;

            const diff = aTime - bTime;
            return order === "desc" ? -diff : diff;
        },

        formatDue(iso) {
            if (!iso) return "期限未設定";
            const date = new Date(iso);
            if (Number.isNaN(date.getTime())) return "期限未設定";
            return date.toLocaleDateString("ja-JP", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
            });
        },

        initial(name) {
            return (name || "?").slice(0, 1);
        },

        showContentFirstLine(questionContent = "") {
            const nlineIdx = questionContent.indexOf("\n");
            if (nlineIdx === -1) return questionContent;
            return questionContent.slice(0, nlineIdx);
        },

        async userIcon(uuid) {
            if (uuid in this.userIconMap) {
                return this.userIconMap[uuid];
            }

            this.userIconMap[uuid] = (async () => {
                try {
                    const res = await fetch(publicPath(`/api/v1/user/icon/${uuid}`), {
                        method: "GET",
                    });
                    if (!res.ok) {
                        throw new Error("ユーザアイコンの取得に失敗しました");
                    }
                    const data = await res.json();
                    return data["icon"];
                } catch (err) {
                    delete this.userIconMap[uuid];
                    console.error(err);
                    throw err;
                }
            })();

            return this.userIconMap[uuid];
        },

        async ensureUserIcon(uuid) {
            const icon = await this.userIcon(uuid);
            if (icon) {
                this.resolvedUserIcons[uuid] = icon;
            }
        },

        hasUserIcon(uuid) {
            return Boolean(this.resolvedUserIcons[uuid]);
        },

        userIconSrc(uuid) {
            return this.resolvedUserIcons[uuid] || "";
        },

        viewModeTableClass() {
            return activeOutlineClass(matchTableView(this.viewMode));
        },

        viewModeCardClass() {
            return activeOutlineClass(matchCardView(this.viewMode));
        },

        selectedDuesLabel() {
            return selectionCountLabel(this.selectedDues.length);
        },

        selectedStatusesLabel() {
            return selectionCountLabel(this.selectedStatuses.length);
        },

        selectedTagsLabel() {
            return selectionCountLabel(this.selectedTags.length);
        },

        isDueSelected(due) {
            return this.selectedDues.includes(due);
        },

        isStatusSelected(value) {
            return this.selectedStatuses.includes(value);
        },

        isTagSelected(tag) {
            return this.selectedTags.includes(tag);
        },

        showTagFilter() {
            return this.availableTags().length > 0;
        },

        isTableView() {
            return matchTableView(this.viewMode);
        },

        isCardView() {
            return matchCardView(this.viewMode);
        },

        isStaff() {
            return this.isSupporter || this.isAdmin;
        },

        questionCreatedAtLabel(q) {
            return joinDateTime(q.createdDate, q.createdTime);
        },

        openQuestion(q) {
            location.href = publicPath(`/questions/${q.uuid}`);
        },

        questionHref(q) {
            return publicPath(`/questions/${q.uuid}`);
        },

        questionUserNameDisplay(q) {
            return q.questionUserName || "質問者名";
        },

        questionDepartmentDisplay(q) {
            return q.questionUserDepartment || "部署名";
        },

        isHumanSupportQuestion(q) {
            return q.isRequireHumanSupport && this.isStaff();
        },

        hasQuestionTags(q) {
            return Boolean(q.tags && q.tags.length > 0);
        },

        showEmptyQuestions() {
            return this.visibleQuestions().length === 0;
        },

        questionRowClass(q) {
            return rowClass(q.supportStatus);
        },

        questionCardClass(q) {
            return cardClass(q.supportStatus);
        },

        questionStatusBadgeClass(q) {
            return statusBadge(q.supportStatus);
        },

        questionStatusLabel(q) {
            return statusLabel(q.supportStatus);
        },

        statusLabel,
        statusBadge,
        rowClass,
        cardClass,
    }));
});
