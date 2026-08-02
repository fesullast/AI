import { an as escape_html, au as attr, ay as stringify, am as derived, aw as store_get, ax as unsubscribe_stores } from './index2-BKG4lILL.js';
import { p as page } from './stores-NUB7vzEC.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './client-DyZtByyx.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(input)/form/[formId]/draft/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      var $$store_subs;
      const entryId = derived(() => store_get($$store_subs ??= {}, "$page", page).url.searchParams.get("id"));
      const formId = derived(() => store_get($$store_subs ??= {}, "$page", page).params.formId);
      $$renderer2.push(`<div class="page svelte-1lszkep">`);
      push_element($$renderer2, "div", 11, 0);
      $$renderer2.push(`<div class="card svelte-1lszkep">`);
      push_element($$renderer2, "div", 12, 2);
      $$renderer2.push(`<div class="icon-wrap svelte-1lszkep">`);
      push_element($$renderer2, "div", 13, 4);
      $$renderer2.push(`💾</div>`);
      pop_element();
      $$renderer2.push(` <h1 class="title svelte-1lszkep">`);
      push_element($$renderer2, "h1", 14, 4);
      $$renderer2.push(`下書きを保存しました</h1>`);
      pop_element();
      $$renderer2.push(` <p class="message svelte-1lszkep">`);
      push_element($$renderer2, "p", 15, 4);
      $$renderer2.push(`入力内容を下書きとして保存しました。<br/>`);
      push_element($$renderer2, "br", 15, 41);
      pop_element();
      $$renderer2.push(`後で続きから入力できます。</p>`);
      pop_element();
      $$renderer2.push(` `);
      if (entryId()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="draft-id svelte-1lszkep">`);
        push_element($$renderer2, "p", 17, 6);
        $$renderer2.push(`下書きID: <strong class="svelte-1lszkep">`);
        push_element($$renderer2, "strong", 17, 33);
        $$renderer2.push(`${escape_html(entryId())}</strong>`);
        pop_element();
        $$renderer2.push(`</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="btn-row svelte-1lszkep">`);
      push_element($$renderer2, "div", 19, 4);
      if (entryId()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<a${attr("href", `/form/${stringify(formId())}?draft=${stringify(entryId())}`)} class="btn-continue svelte-1lszkep">`);
        push_element($$renderer2, "a", 21, 8);
        $$renderer2.push(`続けて入力する</a>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <a${attr("href", `/form/${stringify(formId())}`)} class="btn-new svelte-1lszkep">`);
      push_element($$renderer2, "a", 23, 6);
      $$renderer2.push(`新しく入力する</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      if ($$store_subs) unsubscribe_stores($$store_subs);
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-DdEeLKC6.js.map
