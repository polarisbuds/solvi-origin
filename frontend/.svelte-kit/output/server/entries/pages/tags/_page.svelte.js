import { h as head, a as attr, g as ensure_array_like, e as escape_html, k as derived } from "../../../chunks/root.js";
import "../../../chunks/url.js";
import "@sveltejs/kit/internal/server";
import "@sveltejs/kit/internal";
import "../../../chunks/utils2.js";
import "../../../chunks/exports.js";
import "../../../chunks/state.svelte.js";
import { P as Pagination, t as totalPagesFor, a as PAGE_SIZE, p as pagedSlice } from "../../../chunks/Pagination.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let tags = [];
    let filter = "";
    let editing = "";
    let editName = "";
    let page = 1;
    let filteredTags = derived(() => {
      const q = filter.trim().toLowerCase();
      if (!q) return tags;
      return tags.filter((t) => t.name.toLowerCase().includes(q));
    });
    let totalPages = derived(() => totalPagesFor(filteredTags().length, PAGE_SIZE));
    let pagedItems = derived(() => pagedSlice(filteredTags(), page, PAGE_SIZE));
    head("1huh1yy", $$renderer2, ($$renderer3) => {
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>タグ管理 - Solvi</title>`);
      });
    });
    $$renderer2.push(`<div class="mb-4 flex w-full flex-wrap items-center justify-between gap-3"><input type="search" class="input input-bordered w-full placeholder-base-content/60" placeholder="タグ名で検索"${attr("value", filter)}/></div> <div class="overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm"><table class="table"><thead><tr><th>タグ名</th><th>使用数</th><th class="text-right">操作</th></tr></thead><tbody><!--[-->`);
    const each_array = ensure_array_like(pagedItems());
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let tag = each_array[$$index];
      $$renderer2.push(`<tr><td>`);
      if (editing === tag.name) {
        $$renderer2.push(`<!--[0--><input type="text" class="input input-bordered input-sm"${attr("value", editName)}/>`);
      } else {
        $$renderer2.push(`<!--[-1-->${escape_html(tag.name)}`);
      }
      $$renderer2.push(`<!--]--></td><td>${escape_html(tag.count)}</td><td class="text-right">`);
      if (editing === tag.name) {
        $$renderer2.push(`<!--[0--><button type="button" class="btn btn-ghost btn-xs">保存</button> <button type="button" class="btn btn-ghost btn-xs text-error">削除</button> <button type="button" class="btn btn-ghost btn-xs">取消</button>`);
      } else {
        $$renderer2.push(`<!--[-1--><button type="button" class="btn btn-ghost btn-xs">編集</button>`);
      }
      $$renderer2.push(`<!--]--></td></tr>`);
    }
    $$renderer2.push(`<!--]--></tbody></table></div> `);
    Pagination($$renderer2, { page, totalPages: totalPages(), onPage: (n) => page = n });
    $$renderer2.push(`<!----> `);
    if (filteredTags().length === 0) {
      $$renderer2.push(`<!--[0--><p class="mt-6 text-center text-sm text-base-content/50">タグがありません</p>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  _page as default
};
