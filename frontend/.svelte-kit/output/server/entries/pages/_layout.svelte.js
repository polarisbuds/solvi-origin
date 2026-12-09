import { h as head, a as attr } from "../../chunks/root.js";
import "@sveltejs/kit/internal";
import "../../chunks/url.js";
import "../../chunks/utils2.js";
import "@sveltejs/kit/internal/server";
import "../../chunks/exports.js";
import "../../chunks/state.svelte.js";
import { w as withBase } from "../../chunks/path.js";
import "../../chunks/ui.svelte.js";
function _layout($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children } = $$props;
    head("12qhfyh", $$renderer2, ($$renderer3) => {
      $$renderer3.push(`<link rel="icon"${attr("href", withBase("favicon.ico"))}/>`);
      $$renderer3.title(($$renderer4) => {
        $$renderer4.push(`<title>Solvi</title>`);
      });
    });
    {
      $$renderer2.push(`<!--[0--><div class="flex min-h-screen items-center justify-center bg-base-200 text-sm text-base-content/60">読み込み中…</div>`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  _layout as default
};
