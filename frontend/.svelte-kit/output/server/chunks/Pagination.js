import { a as attr, g as ensure_array_like, f as attr_class, e as escape_html, k as derived } from "./root.js";
const PAGE_SIZE = 10;
function totalPagesFor(count, pageSize = PAGE_SIZE) {
  if (count <= 0) return 1;
  return Math.ceil(count / pageSize);
}
function pageWindow(page, pages) {
  const current = Math.min(Math.max(1, page), pages);
  const numbers = [];
  if (pages <= 7) {
    for (let i = 1; i <= pages; i++) numbers.push(i);
  } else {
    const windowStart = Math.max(2, current - 1);
    const windowEnd = Math.min(pages - 1, current + 1);
    numbers.push(1);
    if (windowStart > 2) numbers.push(null);
    for (let i = windowStart; i <= windowEnd; i++) numbers.push(i);
    if (windowEnd < pages - 1) numbers.push(null);
    numbers.push(pages);
  }
  return numbers.map((n, i) => ({
    key: n == null ? `ellipsis-${i}` : String(n),
    label: n == null ? "…" : String(n),
    page: n,
    ellipsis: n == null
  }));
}
function pagedSlice(items, page, pageSize = PAGE_SIZE) {
  const pages = totalPagesFor(items.length, pageSize);
  const p = Math.min(Math.max(1, page), pages);
  const start = (p - 1) * pageSize;
  return items.slice(start, start + pageSize);
}
function Pagination($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { page, totalPages, onPage } = $$props;
    let items = derived(() => pageWindow(page, totalPages));
    if (totalPages > 1) {
      $$renderer2.push(`<!--[0--><div class="mt-4 flex justify-center"><div class="join"><button type="button" class="join-item btn btn-sm"${attr("disabled", page <= 1, true)}>«</button> <!--[-->`);
      const each_array = ensure_array_like(items());
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        $$renderer2.push(`<button type="button"${attr_class(`join-item btn btn-sm ${!item.ellipsis && item.page === page ? "btn-active" : ""}`)}${attr("disabled", item.ellipsis, true)}>${escape_html(item.label)}</button>`);
      }
      $$renderer2.push(`<!--]--> <button type="button" class="join-item btn btn-sm"${attr("disabled", page >= totalPages, true)}>»</button></div></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  Pagination as P,
  PAGE_SIZE as a,
  pagedSlice as p,
  totalPagesFor as t
};
