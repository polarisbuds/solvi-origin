import { b as sanitize_props, c as spread_props, d as slot, f as attr_class, a as attr, g as ensure_array_like, e as escape_html, m as bind_props, h as head } from "../../../../chunks/root.js";
import { w as withBase } from "../../../../chunks/path.js";
import "../../../../chunks/url.js";
import "@sveltejs/kit/internal/server";
import { I as Icon } from "../../../../chunks/Icon.js";
import "@sveltejs/kit/internal";
import "../../../../chunks/utils2.js";
import "../../../../chunks/exports.js";
import "../../../../chunks/state.svelte.js";
function Circle_plus($$renderer, $$props) {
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
    ["circle", { "cx": "12", "cy": "12", "r": "10" }],
    ["path", { "d": "M8 12h8" }],
    ["path", { "d": "M12 8v8" }]
  ];
  Icon($$renderer, spread_props([
    { name: "circle-plus" },
    $$sanitized_props,
    {
      /**
       * @component @name CirclePlus
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIgLz4KICA8cGF0aCBkPSJNOCAxMmg4IiAvPgogIDxwYXRoIGQ9Ik0xMiA4djgiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/circle-plus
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
function TagPicker($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { selectedTags = [], disabled = false, onSelectionChange } = $$props;
    let tagMenuOpen = false;
    let showNewTagModal = false;
    let newTagName = "";
    $$renderer2.push(`<div${attr_class("flex items-start gap-2", void 0, { "pointer-events-none": disabled, "opacity-60": disabled })}><div class="relative min-w-0 flex-1"><button type="button" class="input input-bordered flex h-auto min-h-12 w-full items-center gap-2 py-2 text-left"${attr("aria-expanded", tagMenuOpen)} aria-haspopup="listbox"${attr("disabled", disabled, true)}><span class="flex min-w-0 flex-1 flex-wrap items-center gap-1">`);
    if (selectedTags.length === 0) {
      $$renderer2.push(`<!--[0--><span class="text-base-content/60">タグを選択</span>`);
    } else {
      $$renderer2.push(`<!--[-1--><!--[-->`);
      const each_array = ensure_array_like(selectedTags);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let tag = each_array[$$index];
        $$renderer2.push(`<span class="badge badge-outline badge-sm max-w-full gap-1"><span class="truncate">${escape_html(tag)}</span> <span role="button" tabindex="0" class="rounded-full px-0.5 hover:text-error" aria-label="タグを外す">×</span></span>`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></span> <svg${attr_class(`h-4 w-4 shrink-0 opacity-60 transition-transform ${""}`)} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6"></path></svg></button> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> <button type="button" class="btn h-12 min-h-12 shrink-0 px-3" aria-label="新しいタグを追加"${attr("disabled", disabled, true)}>`);
    Circle_plus($$renderer2, { class: "h-5 w-5" });
    $$renderer2.push(`<!----></button></div> <div${attr_class("modal backdrop-blur-sm", void 0, { "modal-open": showNewTagModal })} role="dialog" aria-modal="true"><div class="modal-box max-w-sm rounded-2xl bg-base-100 shadow-2xl"><h3 class="text-lg font-bold">タグを追加</h3> <p class="mt-1 text-sm text-base-content/60">一覧にないタグ名を入力します。</p> <label class="form-control mt-4 w-full"><span class="label-text">タグ名</span> <input type="text" class="input input-bordered input-sm w-full placeholder-base-content/60"${attr("value", newTagName)} maxlength="100" placeholder="例: 勤怠"/></label> <div class="modal-action"><button type="button" class="btn btn-ghost">キャンセル</button> <button type="button" class="btn btn-primary"${attr("disabled", !newTagName.trim() || disabled, true)}>追加</button></div></div> <button type="button" class="modal-backdrop bg-opacity-100" aria-label="閉じる"></button></div>`);
    bind_props($$props, { selectedTags });
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let loading = false;
    let selectedTags = [];
    let form = {
      title: "",
      content: "",
      answerDue: ""
    };
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("9k92sf", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>新規質問 - Solvi</title>`);
        });
      });
      $$renderer3.push(`<form class="mx-auto max-w-2xl space-y-4 rounded-2xl border border-base-300 bg-base-100 p-6"><label class="form-control w-full"><span class="label-text">タイトル</span> <input type="text" class="input input-bordered w-full"${attr("value", form.title)} maxlength="20" required=""/></label> <label class="form-control w-full"><span class="label-text">質問内容</span> <textarea class="textarea textarea-bordered min-h-40 w-full" required="">`);
      const $$body = escape_html(form.content);
      if ($$body) {
        $$renderer3.push(`${$$body}`);
      }
      $$renderer3.push(`</textarea></label> <div class="form-control w-full"><span class="label-text">タグ</span> `);
      TagPicker($$renderer3, {
        get selectedTags() {
          return selectedTags;
        },
        set selectedTags($$value) {
          selectedTags = $$value;
          $$settled = false;
        }
      });
      $$renderer3.push(`<!----></div> `);
      {
        $$renderer3.push(`<!--[0--><label class="form-control w-full"><span class="label-text">回答期日を設定する</span> <input type="date" class="input input-bordered w-full"${attr("value", form.answerDue)}/></label>`);
      }
      $$renderer3.push(`<!--]--> <div class="flex justify-end gap-2"><a${attr("href", withBase("/"))} class="btn btn-ghost">キャンセル</a> <button type="submit" class="btn btn-primary"${attr("disabled", loading, true)}>`);
      {
        $$renderer3.push(`<!--[-1-->質問を送信`);
      }
      $$renderer3.push(`<!--]--></button></div></form>`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
  });
}
export {
  _page as default
};
