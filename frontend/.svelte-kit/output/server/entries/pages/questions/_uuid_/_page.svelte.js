import { h as head, k as derived } from "../../../../chunks/root.js";
import { p as page } from "../../../../chunks/index.js";
import "../../../../chunks/url.js";
import "@sveltejs/kit/internal/server";
import "../../../../chunks/ui.svelte.js";
import "@sveltejs/kit/internal";
import "../../../../chunks/utils2.js";
import "../../../../chunks/exports.js";
import "../../../../chunks/state.svelte.js";
function QuestionDetailView($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      head("1ww1q2s", $$renderer3, ($$renderer4) => {
        $$renderer4.title(($$renderer5) => {
          $$renderer5.push(`<title>質問詳細 - Solvi</title>`);
        });
      });
      {
        $$renderer3.push(`<!--[-1--><p class="text-sm text-base-content/60">読み込み中…</p>`);
      }
      $$renderer3.push(`<!--]-->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let uuid = derived(() => page.params.uuid);
    QuestionDetailView($$renderer2, { uuid: uuid() });
  });
}
export {
  _page as default
};
