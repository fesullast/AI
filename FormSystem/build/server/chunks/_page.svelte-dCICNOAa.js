import { an as escape_html, at as ensure_array_like, au as attr, ay as stringify, aA as bind_props } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/forms/drafts/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 7, 0);
      $$renderer2.push(`<a href="/forms" class="back-link">`);
      push_element($$renderer2, "a", 8, 2);
      $$renderer2.push(`← フォーム管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="text-2xl font-bold mb-2">`);
      push_element($$renderer2, "h1", 9, 2);
      $$renderer2.push(`下書き/公開フォーム管理</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-gray-500 mb-6">`);
      push_element($$renderer2, "p", 10, 2);
      $$renderer2.push(`フォームの公開状態を一覧で管理します。</p>`);
      pop_element();
      $$renderer2.push(` <div class="grid grid-cols-1 md:grid-cols-2 gap-6">`);
      push_element($$renderer2, "div", 12, 2);
      $$renderer2.push(`<div class="card bg-base-100 shadow">`);
      push_element($$renderer2, "div", 13, 4);
      $$renderer2.push(`<div class="card-body">`);
      push_element($$renderer2, "div", 14, 6);
      $$renderer2.push(`<h2 class="card-title text-base text-warning">`);
      push_element($$renderer2, "h2", 15, 8);
      $$renderer2.push(`下書き (${escape_html(data.drafts.length)}件)</h2>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.drafts.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="text-gray-400 text-sm">`);
        push_element($$renderer2, "p", 17, 10);
        $$renderer2.push(`下書きのフォームはありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="space-y-2">`);
        push_element($$renderer2, "div", 19, 10);
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(data.drafts);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let f = each_array[$$index];
          $$renderer2.push(`<div class="flex items-center justify-between p-2 bg-base-200 rounded">`);
          push_element($$renderer2, "div", 21, 14);
          $$renderer2.push(`<div>`);
          push_element($$renderer2, "div", 22, 16);
          $$renderer2.push(`<a${attr("href", `/forms/${stringify(f.id)}`)} class="font-medium text-sm hover:underline">`);
          push_element($$renderer2, "a", 23, 18);
          $$renderer2.push(`${escape_html(f.title)}</a>`);
          pop_element();
          $$renderer2.push(` <p class="text-xs text-gray-400">`);
          push_element($$renderer2, "p", 24, 18);
          $$renderer2.push(`更新: ${escape_html(new Date(f.updatedAt).toLocaleDateString("ja-JP"))}</p>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <form method="POST" action="?/publish">`);
          push_element($$renderer2, "form", 26, 16);
          $$renderer2.push(`<input type="hidden" name="id"${attr("value", f.id)}/>`);
          push_element($$renderer2, "input", 27, 18);
          pop_element();
          $$renderer2.push(` <button class="btn btn-xs btn-success">`);
          push_element($$renderer2, "button", 28, 18);
          $$renderer2.push(`公開する</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow">`);
      push_element($$renderer2, "div", 37, 4);
      $$renderer2.push(`<div class="card-body">`);
      push_element($$renderer2, "div", 38, 6);
      $$renderer2.push(`<h2 class="card-title text-base text-success">`);
      push_element($$renderer2, "h2", 39, 8);
      $$renderer2.push(`公開中 (${escape_html(data.published.length)}件)</h2>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.published.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="text-gray-400 text-sm">`);
        push_element($$renderer2, "p", 41, 10);
        $$renderer2.push(`公開中のフォームはありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="space-y-2">`);
        push_element($$renderer2, "div", 43, 10);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(data.published);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let f = each_array_1[$$index_1];
          $$renderer2.push(`<div class="flex items-center justify-between p-2 bg-base-200 rounded">`);
          push_element($$renderer2, "div", 45, 14);
          $$renderer2.push(`<div>`);
          push_element($$renderer2, "div", 46, 16);
          $$renderer2.push(`<a${attr("href", `/forms/${stringify(f.id)}`)} class="font-medium text-sm hover:underline">`);
          push_element($$renderer2, "a", 47, 18);
          $$renderer2.push(`${escape_html(f.title)}</a>`);
          pop_element();
          $$renderer2.push(` <p class="text-xs text-gray-400">`);
          push_element($$renderer2, "p", 48, 18);
          $$renderer2.push(`更新: ${escape_html(new Date(f.updatedAt).toLocaleDateString("ja-JP"))}</p>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <form method="POST" action="?/unpublish">`);
          push_element($$renderer2, "form", 50, 16);
          $$renderer2.push(`<input type="hidden" name="id"${attr("value", f.id)}/>`);
          push_element($$renderer2, "input", 51, 18);
          pop_element();
          $$renderer2.push(` <button class="btn btn-xs btn-ghost">`);
          push_element($$renderer2, "button", 52, 18);
          $$renderer2.push(`下書きに戻す</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      bind_props($$props, { data });
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-dCICNOAa.js.map
