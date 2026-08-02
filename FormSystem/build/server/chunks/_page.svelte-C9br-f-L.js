import { au as attr, at as ensure_array_like, an as escape_html, aA as bind_props } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/workspaces/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      let name = "";
      let description = "";
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 8, 0);
      $$renderer2.push(`<h1 class="text-2xl font-bold mb-2">`);
      push_element($$renderer2, "h1", 9, 2);
      $$renderer2.push(`チームワークスペース</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-gray-500 mb-6">`);
      push_element($$renderer2, "p", 10, 2);
      $$renderer2.push(`フォームをチームごとに管理するワークスペースです。</p>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow mb-6">`);
      push_element($$renderer2, "div", 12, 2);
      $$renderer2.push(`<div class="card-body">`);
      push_element($$renderer2, "div", 13, 4);
      $$renderer2.push(`<h2 class="card-title text-base">`);
      push_element($$renderer2, "h2", 14, 6);
      $$renderer2.push(`新規ワークスペース作成</h2>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/create" class="flex gap-3 flex-wrap items-end">`);
      push_element($$renderer2, "form", 15, 6);
      $$renderer2.push(`<div class="form-control flex-1 min-w-[200px]">`);
      push_element($$renderer2, "div", 16, 8);
      $$renderer2.push(`<label class="label label-text text-xs">`);
      push_element($$renderer2, "label", 17, 10);
      $$renderer2.push(`ワークスペース名</label>`);
      pop_element();
      $$renderer2.push(` <input name="name"${attr("value", name)} class="input input-bordered input-sm" required=""/>`);
      push_element($$renderer2, "input", 18, 10);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="form-control flex-1 min-w-[200px]">`);
      push_element($$renderer2, "div", 20, 8);
      $$renderer2.push(`<label class="label label-text text-xs">`);
      push_element($$renderer2, "label", 21, 10);
      $$renderer2.push(`説明（任意）</label>`);
      pop_element();
      $$renderer2.push(` <input name="description"${attr("value", description)} class="input input-bordered input-sm"/>`);
      push_element($$renderer2, "input", 22, 10);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn btn-primary btn-sm">`);
      push_element($$renderer2, "button", 24, 8);
      $$renderer2.push(`作成</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.workspaces.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert">`);
        push_element($$renderer2, "div", 30, 4);
        $$renderer2.push(`ワークスペースがありません。上記から作成してください。</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="grid grid-cols-1 md:grid-cols-2 gap-4">`);
        push_element($$renderer2, "div", 32, 4);
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(data.workspaces);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let ws = each_array[$$index];
          $$renderer2.push(`<div class="card bg-base-100 shadow">`);
          push_element($$renderer2, "div", 34, 8);
          $$renderer2.push(`<div class="card-body">`);
          push_element($$renderer2, "div", 35, 10);
          $$renderer2.push(`<div class="flex justify-between items-start">`);
          push_element($$renderer2, "div", 36, 12);
          $$renderer2.push(`<div>`);
          push_element($$renderer2, "div", 37, 14);
          $$renderer2.push(`<h3 class="font-bold">`);
          push_element($$renderer2, "h3", 38, 16);
          $$renderer2.push(`${escape_html(ws.name)}</h3>`);
          pop_element();
          $$renderer2.push(` `);
          if (ws.description) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<p class="text-sm text-gray-500">`);
            push_element($$renderer2, "p", 40, 18);
            $$renderer2.push(`${escape_html(ws.description)}</p>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <p class="text-xs text-gray-400 mt-1">`);
          push_element($$renderer2, "p", 42, 16);
          $$renderer2.push(`作成: ${escape_html(new Date(ws.createdAt).toLocaleDateString("ja-JP"))}</p>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <form method="POST" action="?/delete">`);
          push_element($$renderer2, "form", 44, 14);
          $$renderer2.push(`<input type="hidden" name="id"${attr("value", ws.id)}/>`);
          push_element($$renderer2, "input", 45, 16);
          pop_element();
          $$renderer2.push(` <button class="btn btn-xs btn-ghost text-error">`);
          push_element($$renderer2, "button", 46, 16);
          $$renderer2.push(`削除</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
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
//# sourceMappingURL=_page.svelte-C9br-f-L.js.map
