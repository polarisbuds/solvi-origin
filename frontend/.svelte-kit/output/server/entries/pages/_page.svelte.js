import { b as sanitize_props, c as spread_props, d as slot, h as head, f as attr_class, a as attr, e as escape_html, g as ensure_array_like, i as clsx, j as stringify, k as derived } from "../../chunks/root.js";
import { w as withBase } from "../../chunks/path.js";
import { g as getMe } from "../../chunks/session.js";
import { j as joinDateTime, a as activeOutlineClass, s as selectionCountLabel, i as isTableView, b as isCardView } from "../../chunks/display.js";
import { P as Pagination, t as totalPagesFor, p as pagedSlice, a as PAGE_SIZE } from "../../chunks/Pagination.js";
import "@sveltejs/kit/internal";
import "../../chunks/url.js";
import "../../chunks/utils2.js";
import "@sveltejs/kit/internal/server";
import "../../chunks/exports.js";
import "../../chunks/state.svelte.js";
import { I as Icon } from "../../chunks/Icon.js";
const STATUS_OPTIONS = [
  { value: "pending", label: "未対応" },
  { value: "supporting", label: "対応中" },
  { value: "done", label: "対応済" },
  { value: "not_required", label: "対応不要" }
];
function statusLabel(s, detail = false) {
  const doneLabel = detail ? "完了" : "対応済";
  return {
    pending: "未対応",
    supporting: "対応中",
    done: doneLabel,
    not_required: "対応不要"
  }[s] || s;
}
function statusBadge(s) {
  return {
    pending: "badge-ghost",
    supporting: "badge-warning",
    done: "badge-success",
    not_required: "badge-neutral"
  }[s] || "badge-ghost";
}
function rowClass(supportStatus) {
  return supportStatus === "not_required" ? "bg-base-300 hover:bg-base-300/80" : "hover:bg-base-200/60";
}
function compareDate(order, a, b) {
  if (!a && !b) return 0;
  if (!a) return 1;
  if (!b) return -1;
  const aTime = Date.parse(a);
  const bTime = Date.parse(b);
  if (Number.isNaN(aTime) && Number.isNaN(bTime)) return 0;
  if (Number.isNaN(aTime)) return 1;
  if (Number.isNaN(bTime)) return -1;
  const diff = aTime - bTime;
  const dir = order === "desc" ? -1 : 1;
  return diff * dir;
}
function formatDue(iso) {
  if (!iso) return "期限未設定";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "期限未設定";
  return date.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
}
function Plus($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  /**
   * @license lucide-svelte v0.487.0 - ISC
   *
   * ISC License
   *
   * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.
   *
   * Permission to use, copy, modify, and/or distribute this software for any
   * purpose with or without fee is hereby granted, provided that the above
   * copyright notice and this permission notice appear in all copies.
   *
   * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
   * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
   * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
   * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
   * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
   * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
   * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
   *
   */
  const iconNode = [["path", { "d": "M5 12h14" }], ["path", { "d": "M12 5v14" }]];
  Icon($$renderer, spread_props([
    { name: "plus" },
    $$sanitized_props,
    {
      /**
       * @component @name Plus
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNNSAxMmgxNCIgLz4KICA8cGF0aCBkPSJNMTIgNXYxNCIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/plus
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let questions = [];
    let filter = "";
    let viewMode = "table";
    let sortDir = "created.desc";
    let selectedDues = [];
    let selectedTags = [];
    let selectedStatuses = [];
    let showOnlyMyQuestion = false;
    let page = 1;
    let resolvedUserIcons = {};
    let me = derived(getMe);
    let staff = derived(() => Boolean(me()?.isSupporter || me()?.isAdmin));
    function parseYYYYMMDD(v) {
      const [year, month, day] = v.split("/").map(Number);
      return new Date(year, month - 1, day);
    }
    let availableDues = derived(() => {
      const dues = /* @__PURE__ */ new Set();
      for (const q of [...questions].sort((a, b) => compareDate("asc", a.answerDue, b.answerDue))) {
        if (q.answerDueDate) dues.add(q.answerDueDate);
      }
      return [...dues].sort((a, b) => parseYYYYMMDD(a).getTime() - parseYYYYMMDD(b).getTime());
    });
    let availableTags = derived(() => {
      const tags = /* @__PURE__ */ new Set();
      for (const q of questions) {
        for (const tag of q.tags || []) tags.add(tag);
      }
      return [...tags].sort((a, b) => a.localeCompare(b, "ja"));
    });
    let visibleQuestions = derived(() => {
      let items = [...questions];
      {
        items = items.filter((item) => item.supportStatus !== "not_required");
      }
      const keyword = filter.trim().toLowerCase();
      const keywords = keyword.split(",").filter((k) => k);
      if (keyword) {
        items = items.filter((item) => keywords.some((k) => item.title?.toLowerCase().includes(k)) || keywords.some((k) => item.questionUserName?.toLowerCase().includes(k)) || keywords.some((k) => item.questionUserDepartment?.toLowerCase().includes(k)));
      }
      if (selectedDues.length) {
        items = items.filter((item) => selectedDues.includes(item.answerDueDate || ""));
      }
      if (selectedTags.length) {
        items = items.filter((item) => (item.tags || []).some((t) => selectedTags.includes(t)));
      }
      if (selectedStatuses.length) {
        items = items.filter((item) => selectedStatuses.includes(item.supportStatus));
      }
      const [key, order] = sortDir.split(".");
      if (key === "due") {
        items.sort((a, b) => compareDate(order, a.answerDue, b.answerDue));
      } else if (key === "created") {
        items.sort((a, b) => compareDate(order, a.createdAt, b.createdAt));
      }
      return items;
    });
    let totalPages = derived(() => totalPagesFor(visibleQuestions().length, PAGE_SIZE));
    let pagedItems = derived(() => pagedSlice(visibleQuestions(), page, PAGE_SIZE));
    head("1uha8ag", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>質問一覧 - Solvi</title>`);
      });
    });
    $$renderer2.push(`<div class="mb-4 flex w-full flex-wrap items-center justify-between gap-3"><div class="join"><button type="button"${attr_class(`btn btn-sm join-item ${stringify(activeOutlineClass(isTableView(viewMode)))}`)}>表</button> <button type="button"${attr_class(`btn btn-sm join-item ${stringify(activeOutlineClass(isCardView(viewMode)))}`)}>カード</button></div> <div class="flex flex-row gap-2">`);
    if (staff()) {
      $$renderer2.push(`<!--[0--><label class="label gap-1"><input type="checkbox" class="checkbox checkbox-sm"${attr("checked", showOnlyMyQuestion, true)}/> 自分の質問のみを表示</label>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <a${attr("href", withBase("/questions/new"))} class="btn btn-primary btn-sm shrink-0">`);
    Plus($$renderer2, { class: "h-4 w-4" });
    $$renderer2.push(`<!----> 質問の投稿</a></div></div> <div class="mb-4 flex flex-col gap-3 rounded-2xl justify-between border border-base-300 bg-base-100 p-4 shadow-sm xl:flex-row xl:items-end"><div${attr_class(`w-full shrink-0 ${staff() ? "xl:w-1/2" : "xl:w-1/3"}`)}><input type="search" class="input input-bordered w-full placeholder-base-content/60" placeholder="絞り込み（カンマ区切り）"${attr("value", filter)}/></div> <div class="grid min-w-0 flex-1 grid-cols-2 md:grid-cols-4 gap-3 justify-end"><label class="form-control min-w-0"><span class="label py-1"><span class="label-text text-xs">ソート</span></span> `);
    $$renderer2.select(
      {
        class: "select select-bordered select-sm w-full max-w-full",
        value: sortDir
      },
      ($$renderer3) => {
        $$renderer3.option({ value: "created.desc" }, ($$renderer4) => {
          $$renderer4.push(`作成日（新しい順）`);
        });
        $$renderer3.option({ value: "created.asc" }, ($$renderer4) => {
          $$renderer4.push(`作成日（古い順）`);
        });
        $$renderer3.option({ value: "due.desc" }, ($$renderer4) => {
          $$renderer4.push(`期日（降順）`);
        });
        $$renderer3.option({ value: "due.asc" }, ($$renderer4) => {
          $$renderer4.push(`期日（昇順）`);
        });
      }
    );
    $$renderer2.push(`</label> `);
    if (staff()) {
      $$renderer2.push(`<!--[0--><div class="form-control min-w-0"><span class="label py-1"><span class="label-text text-xs">回答期日</span></span> <div class="dropdown w-full"><div tabindex="0" role="button" class="select select-bordered select-sm flex w-full items-center justify-between gap-2"><span class="truncate">${escape_html(selectionCountLabel(selectedDues.length))}</span></div> <ul tabindex="0" role="menu" class="dropdown-content menu z-10 mt-1 w-full min-w-52 max-w-[calc(100vw-2rem)] rounded-box border border-base-300 bg-base-100 p-2 shadow"><!--[-->`);
      const each_array = ensure_array_like(availableDues());
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let due = each_array[$$index];
        $$renderer2.push(`<li role="none"><label class="flex cursor-pointer items-center gap-2 px-2 py-1"><input type="checkbox" class="checkbox checkbox-sm"${attr("checked", selectedDues.includes(due), true)}/> <span class="text-sm">${escape_html(due)}</span></label></li>`);
      }
      $$renderer2.push(`<!--]--></ul></div></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <div class="form-control min-w-0"><span class="label py-1"><span class="label-text text-xs">ステータス</span></span> <div class="dropdown w-full"><div tabindex="0" role="button" class="select select-bordered select-sm flex w-full items-center justify-between gap-2"><span class="truncate">${escape_html(selectionCountLabel(selectedStatuses.length))}</span></div> <ul tabindex="0" role="menu" class="dropdown-content menu z-10 mt-1 w-full min-w-20 max-w-[calc(100vw-2rem)] rounded-box border border-base-300 bg-base-100 p-2 shadow"><!--[-->`);
    const each_array_1 = ensure_array_like(STATUS_OPTIONS);
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let opt = each_array_1[$$index_1];
      $$renderer2.push(`<li role="none"><label class="flex cursor-pointer items-center gap-2 px-2 py-1"><input type="checkbox" class="checkbox checkbox-sm"${attr("checked", selectedStatuses.includes(opt.value), true)}/> <span class="text-sm">${escape_html(opt.label)}</span></label></li>`);
    }
    $$renderer2.push(`<!--]--></ul></div></div> `);
    if (availableTags().length > 0) {
      $$renderer2.push(`<!--[0--><div class="form-control min-w-0"><span class="label py-1"><span class="label-text text-xs">タグ</span></span> <div class="dropdown w-full"><div tabindex="0" role="button" class="select select-bordered select-sm flex w-full items-center justify-between gap-2"><span class="truncate">${escape_html(selectionCountLabel(selectedTags.length))}</span></div> <ul tabindex="0" role="menu" class="dropdown-content menu z-10 mt-1 max-h-60 w-full min-w-52 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-box border border-base-300 bg-base-100 p-2 shadow"><!--[-->`);
      const each_array_2 = ensure_array_like(availableTags());
      for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
        let tag = each_array_2[$$index_2];
        $$renderer2.push(`<li role="none"><label class="flex cursor-pointer items-center gap-2 px-2 py-1"><input type="checkbox" class="checkbox checkbox-sm"${attr("checked", selectedTags.includes(tag), true)}/> <span class="min-w-0 break-all text-sm">${escape_html(tag)}</span></label></li>`);
      }
      $$renderer2.push(`<!--]--></ul></div></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div></div> `);
    {
      $$renderer2.push(`<!--[0--><div class="max-w-full overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm"><table class="table"><thead><tr><th class="w-28">日時</th><th${attr_class(clsx(staff() ? "w-48" : ""))}>件名</th>`);
      if (staff()) {
        $$renderer2.push(`<!--[0--><th class="w-48 max-w-52">質問者</th> <th class="w-48 max-w-52">部署</th>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--><th class="w-28">期日</th><th class="w-24">ステータス</th><th class="w-40">タグ</th></tr></thead><tbody><!--[-->`);
      const each_array_3 = ensure_array_like(pagedItems());
      for (let $$index_4 = 0, $$length = each_array_3.length; $$index_4 < $$length; $$index_4++) {
        let q = each_array_3[$$index_4];
        $$renderer2.push(`<tr${attr_class(`cursor-pointer ${stringify(rowClass(q.supportStatus))}`)}><td class="whitespace-nowrap text-sm">${escape_html(joinDateTime(q.createdDate, q.createdTime))}</td><td class="max-w-[16rem] font-medium"><span class="line-clamp-2">${escape_html(q.title)}</span></td>`);
        if (staff()) {
          $$renderer2.push(`<!--[0--><td><div class="flex flex-1 gap-2"><span class="grid h-7 w-7 shrink-0 place-items-center overflow-hidden rounded-full bg-primary text-xs font-semibold text-primary-content">`);
          if (resolvedUserIcons[q.questionUserUUID]) {
            $$renderer2.push(`<!--[0--><img${attr("src", resolvedUserIcons[q.questionUserUUID])}${attr("alt", q.questionUserName)} class="h-full w-full object-cover"/>`);
          } else {
            $$renderer2.push(`<!--[-1-->${escape_html((q.questionUserName || "?").slice(0, 1))}`);
          }
          $$renderer2.push(`<!--]--></span> <span class="whitespace-nowrap text-sm">${escape_html(q.questionUserName || "質問者名")}</span></div></td> <td class="whitespace-nowrap text-sm">${escape_html(q.questionUserDepartment || "部署名")}</td>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--><td class="whitespace-nowrap text-sm">${escape_html(formatDue(q.answerDue))}</td><td class="whitespace-nowrap"><span${attr_class(`badge badge-sm ${stringify(statusBadge(q.supportStatus))}`)}>${escape_html(statusLabel(q.supportStatus))}</span></td><td><div class="flex flex-wrap gap-1"><!--[-->`);
        const each_array_4 = ensure_array_like(q.tags || []);
        for (let $$index_3 = 0, $$length2 = each_array_4.length; $$index_3 < $$length2; $$index_3++) {
          let tag = each_array_4[$$index_3];
          $$renderer2.push(`<span class="badge badge-outline badge-sm">${escape_html(tag)}</span>`);
        }
        $$renderer2.push(`<!--]--></div></td></tr>`);
      }
      $$renderer2.push(`<!--]--></tbody></table></div>`);
    }
    $$renderer2.push(`<!--]--> `);
    Pagination($$renderer2, { page, totalPages: totalPages(), onPage: (n) => page = n });
    $$renderer2.push(`<!----> `);
    if (visibleQuestions().length === 0) {
      $$renderer2.push(`<!--[0--><p class="mt-8 text-center text-sm text-base-content/50">質問がありません</p>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  _page as default
};
