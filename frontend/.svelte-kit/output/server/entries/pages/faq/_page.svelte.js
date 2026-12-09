import { b as sanitize_props, c as spread_props, d as slot, h as head, f as attr_class, a as attr, e as escape_html, g as ensure_array_like, k as derived, j as stringify } from "../../../chunks/root.js";
import "../../../chunks/url.js";
import "@sveltejs/kit/internal/server";
import { g as getMe } from "../../../chunks/session.js";
import { j as joinDateTime, e as excerpt, a as activeOutlineClass, i as isTableView, b as isCardView, s as selectionCountLabel, m as modalOpenClass } from "../../../chunks/display.js";
import { P as Pagination, t as totalPagesFor, a as PAGE_SIZE, p as pagedSlice } from "../../../chunks/Pagination.js";
import { I as Icon } from "../../../chunks/Icon.js";
function Trash_2($$renderer, $$props) {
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
  const iconNode = [
    ["path", { "d": "M3 6h18" }],
    ["path", { "d": "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }],
    ["path", { "d": "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }],
    ["line", { "x1": "10", "x2": "10", "y1": "11", "y2": "17" }],
    ["line", { "x1": "14", "x2": "14", "y1": "11", "y2": "17" }]
  ];
  Icon($$renderer, spread_props([
    { name: "trash-2" },
    $$sanitized_props,
    {
      /**
       * @component @name Trash2
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMyA2aDE4IiAvPgogIDxwYXRoIGQ9Ik0xOSA2djE0YzAgMS0xIDItMiAySDdjLTEgMC0yLTEtMi0yVjYiIC8+CiAgPHBhdGggZD0iTTggNlY0YzAtMSAxLTIgMi0yaDRjMSAwIDIgMSAyIDJ2MiIgLz4KICA8bGluZSB4MT0iMTAiIHgyPSIxMCIgeTE9IjExIiB5Mj0iMTciIC8+CiAgPGxpbmUgeDE9IjE0IiB4Mj0iMTQiIHkxPSIxMSIgeTI9IjE3IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/trash-2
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
    let summaries = [];
    let filter = "";
    let viewMode = "table";
    let selectedTags = [];
    let page = 1;
    let showDetailModal = false;
    let showDeleteModal = false;
    let deleting = false;
    let me = derived(getMe);
    let isAdmin = derived(() => Boolean(me()?.isAdmin));
    let availableTags = derived(() => {
      const tags = /* @__PURE__ */ new Set();
      for (const item of summaries) {
        for (const tag of item.tags || []) tags.add(tag);
      }
      return [...tags].sort((a, b) => a.localeCompare(b, "ja"));
    });
    let visibleSummaries = derived(() => {
      let items = [...summaries];
      const keyword = filter.trim().toLowerCase();
      if (keyword) {
        items = items.filter((item) => item.title?.toLowerCase().includes(keyword) || item.content?.toLowerCase().includes(keyword) || item.answer?.toLowerCase().includes(keyword));
      }
      if (selectedTags.length) {
        items = items.filter((item) => (item.tags || []).some((t) => selectedTags.includes(t)));
      }
      return items;
    });
    let totalPages = derived(() => totalPagesFor(visibleSummaries().length, PAGE_SIZE));
    let pagedItems = derived(() => pagedSlice(visibleSummaries(), page, PAGE_SIZE));
    head("1bex8oj", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>FAQ - Solvi</title>`);
      });
    });
    $$renderer2.push(`<div class="mb-4 flex w-full flex-wrap items-center justify-between gap-3"><div class="join"><button type="button"${attr_class(`btn btn-sm join-item ${stringify(activeOutlineClass(isTableView(viewMode)))}`)}>表</button> <button type="button"${attr_class(`btn btn-sm join-item ${stringify(activeOutlineClass(isCardView(viewMode)))}`)}>カード</button></div></div> <div class="mb-4 flex flex-col gap-3 rounded-2xl border border-base-300 bg-base-100 p-4 shadow-sm xl:flex-row xl:items-end"><div class="w-full shrink-0 xl:w-2/3"><input type="search" class="input input-bordered w-full placeholder-base-content/60" placeholder="キーワードで絞り込み（タイトル・質問・回答）"${attr("value", filter)}/></div> `);
    if (availableTags().length > 0) {
      $$renderer2.push(`<!--[0--><div class="form-control min-w-0 flex-1"><span class="label py-1"><span class="label-text text-xs">タグ</span></span> <div class="dropdown w-full max-w-md"><div tabindex="0" role="button" class="select select-bordered select-sm flex w-full items-center justify-between gap-2"><span class="truncate">${escape_html(selectionCountLabel(selectedTags.length))}</span></div> <ul tabindex="0" role="menu" class="dropdown-content menu z-10 mt-1 max-h-60 w-full min-w-52 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-box border border-base-300 bg-base-100 p-2 shadow"><!--[-->`);
      const each_array = ensure_array_like(availableTags());
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let tag = each_array[$$index];
        $$renderer2.push(`<li role="none"><label class="flex cursor-pointer items-center gap-2 px-2 py-1"><input type="checkbox" class="checkbox checkbox-sm"${attr("checked", selectedTags.includes(tag), true)}/> <span class="min-w-0 break-all text-sm">${escape_html(tag)}</span></label></li>`);
      }
      $$renderer2.push(`<!--]--></ul></div></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> `);
    {
      $$renderer2.push(`<!--[0--><div class="max-w-full overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm"><table class="table"><thead><tr><th>登録日時</th><th>タイトル</th><th>質問内容</th><th>回答</th><th>タグ</th><th>参照</th>`);
      if (isAdmin()) {
        $$renderer2.push(`<!--[0--><th></th>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></tr></thead><tbody><!--[-->`);
      const each_array_1 = ensure_array_like(pagedItems());
      for (let $$index_2 = 0, $$length = each_array_1.length; $$index_2 < $$length; $$index_2++) {
        let item = each_array_1[$$index_2];
        $$renderer2.push(`<tr class="cursor-pointer hover:bg-base-200/60"><td class="whitespace-nowrap text-sm">${escape_html(joinDateTime(item.createdDate, item.createdTime))}</td><td class="max-w-[12rem] font-medium"><span class="line-clamp-2">${escape_html(item.title)}</span></td><td class="max-w-[16rem] text-sm"><span class="line-clamp-2">${escape_html(excerpt(item.content, 60))}</span></td><td class="max-w-[16rem] text-sm"><span class="line-clamp-2">${escape_html(excerpt(item.answer, 60))}</span></td><td><div class="flex flex-wrap gap-1"><!--[-->`);
        const each_array_2 = ensure_array_like(item.tags || []);
        for (let $$index_1 = 0, $$length2 = each_array_2.length; $$index_1 < $$length2; $$index_1++) {
          let tag = each_array_2[$$index_1];
          $$renderer2.push(`<span class="badge badge-outline badge-sm">${escape_html(tag)}</span>`);
        }
        $$renderer2.push(`<!--]--></div></td><td class="text-sm">${escape_html((item.references || []).length)}件</td>`);
        if (isAdmin()) {
          $$renderer2.push(`<!--[0--><td class="text-right"><button type="button" class="btn btn-ghost btn-xs text-error">`);
          Trash_2($$renderer2, { class: "h-4 w-4" });
          $$renderer2.push(`<!----></button></td>`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></tr>`);
      }
      $$renderer2.push(`<!--]--></tbody></table></div>`);
    }
    $$renderer2.push(`<!--]--> `);
    Pagination($$renderer2, { page, totalPages: totalPages(), onPage: (n) => page = n });
    $$renderer2.push(`<!----> `);
    if (visibleSummaries().length === 0) {
      $$renderer2.push(`<!--[0--><p class="mt-8 text-center text-sm text-base-content/50">FAQがありません</p>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <div${attr_class(`modal backdrop-blur-sm ${stringify(modalOpenClass(showDetailModal))}`)}>`);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <button type="button" class="modal-backdrop bg-opacity-100" aria-label="閉じる"></button></div> <div${attr_class(`modal backdrop-blur-sm ${stringify(modalOpenClass(showDeleteModal))}`)}><div class="modal-box rounded-2xl shadow-2xl"><h3 class="font-bold text-lg">FAQの削除</h3> <p class="text-sm">このFAQを削除しますか？</p> <div class="modal-action"><button type="button" class="btn btn-ghost"${attr("disabled", deleting, true)}>キャンセル</button> <button type="button" class="btn btn-error"${attr("disabled", deleting, true)}>削除</button></div></div> <button type="button" class="modal-backdrop bg-opacity-100" aria-label="閉じる"></button></div>`);
  });
}
export {
  _page as default
};
