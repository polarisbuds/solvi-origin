import { b as sanitize_props, c as spread_props, d as slot, h as head, g as ensure_array_like, e as escape_html, a as attr, f as attr_class, k as derived, j as stringify } from "../../../../chunks/root.js";
import "../../../../chunks/url.js";
import "@sveltejs/kit/internal/server";
import "@sveltejs/kit/internal";
import "../../../../chunks/utils2.js";
import "../../../../chunks/exports.js";
import "../../../../chunks/state.svelte.js";
import { m as modalOpenClass } from "../../../../chunks/display.js";
import { I as Icon } from "../../../../chunks/Icon.js";
function Pencil($$renderer, $$props) {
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
    [
      "path",
      {
        "d": "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"
      }
    ],
    ["path", { "d": "m15 5 4 4" }]
  ];
  Icon($$renderer, spread_props([
    { name: "pencil" },
    $$sanitized_props,
    {
      /**
       * @component @name Pencil
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMjEuMTc0IDYuODEyYTEgMSAwIDAgMC0zLjk4Ni0zLjk4N0wzLjg0MiAxNi4xNzRhMiAyIDAgMCAwLS41LjgzbC0xLjMyMSA0LjM1MmEuNS41IDAgMCAwIC42MjMuNjIybDQuMzUzLTEuMzJhMiAyIDAgMCAwIC44My0uNDk3eiIgLz4KICA8cGF0aCBkPSJtMTUgNSA0IDQiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/pencil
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
function Check($$renderer, $$props) {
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
  const iconNode = [["path", { "d": "M20 6 9 17l-5-5" }]];
  Icon($$renderer, spread_props([
    { name: "check" },
    $$sanitized_props,
    {
      /**
       * @component @name Check
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMjAgNiA5IDE3bC01LTUiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/check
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
    let users = [];
    let currentUserUUID = "";
    let showAdminConfirm = false;
    let adminConfirmText = "";
    let adminConfirming = false;
    const adminConfirmPhrase = "確認しました";
    let showDeleteConfirm = false;
    let deleteConfirmText = "";
    let deleteConfirming = false;
    const deleteConfirmPhrase = "確認しました";
    let editingLineIDUUID = "";
    let showLineIDConfirm = false;
    let lineIDConfirming = false;
    let canConfirmAdmin = derived(() => adminConfirmText === adminConfirmPhrase);
    let canConfirmDelete = derived(() => deleteConfirmText === deleteConfirmPhrase);
    function isSelf(user) {
      return Boolean(currentUserUUID);
    }
    head("16fgtf1", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>ユーザ管理 - Solvi</title>`);
      });
    });
    $$renderer2.push(`<p class="mb-4 text-sm text-base-content/60">管理者・サポーター権限の変更は、対象ユーザの再ログイン後に反映されます。</p> <div class="overflow-x-auto rounded-2xl border border-base-300 bg-base-100"><table class="table"><thead><tr><th>名前</th><th>メール</th><th>部署</th><th>サポーター</th><th>管理者</th><th>LINE ID</th><th>最終ログイン</th><th></th></tr></thead><tbody><!--[-->`);
    const each_array = ensure_array_like(users);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let u = each_array[$$index];
      $$renderer2.push(`<tr><td>${escape_html(u.name)}</td><td>${escape_html(u.email)}</td><td>${escape_html(u.departmentName)}</td><td><input type="checkbox" class="toggle toggle-sm toggle-success"${attr("checked", u.isSupporter, true)}/></td><td><input type="checkbox" class="toggle toggle-sm toggle-warning"${attr("checked", u.isAdmin, true)}${attr("disabled", isSelf() && u.isAdmin, true)}/></td><td><div class="relative mt-2 flex items-center"><input type="text" placeholder="LINEID" class="input input-sm input-bordered w-full text-sm shadow-inner"${attr("value", u.lineID)}${attr("disabled", editingLineIDUUID !== u.uuid, true)}/> <button type="button" class="absolute right-2 flex items-center justify-center bg-transparent text-base-content/80 hover:text-base-content/50">`);
      if (editingLineIDUUID === u.uuid) {
        $$renderer2.push("<!--[0-->");
        Check($$renderer2, { class: "ml-2 h-5 w-5 shrink-0" });
      } else {
        $$renderer2.push("<!--[-1-->");
        Pencil($$renderer2, { class: "ml-2 h-5 w-5 shrink-0" });
      }
      $$renderer2.push(`<!--]--></button></div></td><td>${escape_html(u.lastLoggedInAt)}</td><td><button type="button" class="btn btn-ghost btn-sm text-error"${attr("disabled", isSelf(), true)}>削除</button></td></tr>`);
    }
    $$renderer2.push(`<!--]--></tbody></table></div> <section class="mt-8 grid gap-4 md:grid-cols-2"><div class="rounded-2xl border border-base-300 bg-base-100 p-5"><h2 class="mb-3 text-sm font-semibold">サポーターができること</h2> <ul class="list-disc space-y-1.5 pl-5 text-sm text-base-content/70"><li>全ユーザの質問を一覧・詳細で閲覧する</li> <li>質問に回答・メモ・引用情報を追加する</li> <li>自分が投稿した回答・メモ・引用情報を削除する</li> <li>質問のタイトル、ステータス、タグ、回答期日を更新する</li> <li>タグのリネーム・削除を行う</li></ul></div> <div class="rounded-2xl border border-base-300 bg-base-100 p-5"><h2 class="mb-3 text-sm font-semibold">管理者ができること</h2> <ul class="list-disc space-y-1.5 pl-5 text-sm text-base-content/70"><li>全ユーザの質問を一覧・詳細で閲覧する</li> <li>質問そのものを削除する</li> <li>他人が投稿した回答・メモ・引用情報も含めて削除する</li> <li>ユーザのサポーター・管理者権限を変更する</li> <li>ユーザを削除する</li> <li>アクセスログ・アプリケーションログをダウンロードする</li></ul></div></section> <div${attr_class(`modal backdrop-blur-sm ${stringify(modalOpenClass(showAdminConfirm))}`)}><div class="modal-box max-w-lg rounded-2xl shadow-2xl"><h3 class="mb-3 text-lg font-bold">管理者権限を付与しますか？</h3> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <label class="form-control mt-5"><span class="label-text text-sm">確認のため「確認しました」と入力してください</span> <input type="text" class="input input-bordered mt-1 w-full"${attr("value", adminConfirmText)}/></label> <div class="modal-action"><button type="button" class="btn"${attr("disabled", adminConfirming, true)}>キャンセル</button> <button type="button" class="btn btn-warning"${attr("disabled", !canConfirmAdmin(), true)}>付与</button></div></div> <button type="button" class="modal-backdrop bg-opacity-100" aria-label="閉じる"></button></div> <div${attr_class(`modal backdrop-blur-sm ${stringify(modalOpenClass(showDeleteConfirm))}`)}><div class="modal-box max-w-lg rounded-2xl shadow-2xl"><h3 class="mb-3 text-lg font-bold">ユーザを削除しますか？</h3> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <label class="form-control mt-5"><span class="label-text text-sm">確認のため「確認しました」と入力してください</span> <input type="text" class="input input-bordered mt-1 w-full"${attr("value", deleteConfirmText)}/></label> <div class="modal-action"><button type="button" class="btn"${attr("disabled", deleteConfirming, true)}>キャンセル</button> <button type="button" class="btn btn-error"${attr("disabled", !canConfirmDelete(), true)}>削除</button></div></div> <button type="button" class="modal-backdrop bg-opacity-100" aria-label="閉じる"></button></div> <div${attr_class(`modal backdrop-blur-sm ${stringify(modalOpenClass(showLineIDConfirm))}`)}><div class="modal-box max-w-lg rounded-2xl shadow-2xl"><h3 class="mb-3 text-lg font-bold">LINE IDを変更しますか？</h3> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <div class="modal-action"><button type="button" class="btn"${attr("disabled", lineIDConfirming, true)}>キャンセル</button> <button type="button" class="btn btn-primary"${attr("disabled", lineIDConfirming, true)}>変更</button></div></div> <button type="button" class="modal-backdrop bg-opacity-100" aria-label="閉じる"></button></div>`);
  });
}
export {
  _page as default
};
