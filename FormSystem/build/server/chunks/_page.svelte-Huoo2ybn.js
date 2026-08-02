import { au as attr, ay as stringify, an as escape_html, at as ensure_array_like, av as attr_class, aA as bind_props } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/review-comments/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      let comment = "";
      let fieldName = "";
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 9, 0);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.form.id)}`)} class="back-link">`);
      push_element($$renderer2, "a", 10, 2);
      $$renderer2.push(`← フォームに戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="text-2xl font-bold mb-1">`);
      push_element($$renderer2, "h1", 11, 2);
      $$renderer2.push(`フォームレビューコメント</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-gray-500 mb-6">`);
      push_element($$renderer2, "p", 12, 2);
      $$renderer2.push(`${escape_html(data.form.title)}</p>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow mb-6">`);
      push_element($$renderer2, "div", 15, 2);
      $$renderer2.push(`<div class="card-body">`);
      push_element($$renderer2, "div", 16, 4);
      $$renderer2.push(`<h2 class="card-title text-base">`);
      push_element($$renderer2, "h2", 17, 6);
      $$renderer2.push(`コメントを追加</h2>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/addComment">`);
      push_element($$renderer2, "form", 18, 6);
      $$renderer2.push(`<div class="form-control mb-2">`);
      push_element($$renderer2, "div", 19, 8);
      $$renderer2.push(`<input name="fieldName"${attr("value", fieldName)} placeholder="フィールド名（省略でフォーム全体）" class="input input-bordered input-sm"/>`);
      push_element($$renderer2, "input", 20, 10);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="form-control mb-3">`);
      push_element($$renderer2, "div", 23, 8);
      $$renderer2.push(`<textarea name="comment" rows="3" placeholder="レビューコメントを入力" class="textarea textarea-bordered" required="">`);
      push_element($$renderer2, "textarea", 24, 10);
      const $$body = escape_html(comment);
      if ($$body) {
        $$renderer2.push(`${$$body}`);
      }
      $$renderer2.push(`</textarea>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn btn-primary btn-sm">`);
      push_element($$renderer2, "button", 27, 8);
      $$renderer2.push(`コメントを投稿</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="space-y-3">`);
      push_element($$renderer2, "div", 33, 2);
      const each_array = ensure_array_like(data.comments);
      if (each_array.length !== 0) {
        $$renderer2.push("<!--[-->");
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let c = each_array[$$index];
          $$renderer2.push(`<div${attr_class(`card bg-base-100 shadow border-l-4 ${c.status === "open" ? "border-blue-400" : c.status === "resolved" ? "border-green-400" : "border-gray-300"}`)}>`);
          push_element($$renderer2, "div", 35, 6);
          $$renderer2.push(`<div class="card-body p-4">`);
          push_element($$renderer2, "div", 36, 8);
          $$renderer2.push(`<div class="flex justify-between items-start">`);
          push_element($$renderer2, "div", 37, 10);
          $$renderer2.push(`<div class="flex-1">`);
          push_element($$renderer2, "div", 38, 12);
          if (c.fieldName) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<span class="badge badge-outline badge-sm mb-1">`);
            push_element($$renderer2, "span", 40, 16);
            $$renderer2.push(`${escape_html(c.fieldName)}</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <p class="text-sm mt-1">`);
          push_element($$renderer2, "p", 42, 14);
          $$renderer2.push(`${escape_html(c.comment)}</p>`);
          pop_element();
          $$renderer2.push(` <p class="text-xs text-gray-400 mt-2">`);
          push_element($$renderer2, "p", 43, 14);
          $$renderer2.push(`${escape_html(new Date(c.createdAt).toLocaleString("ja-JP"))}</p>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <div class="flex gap-1 ml-4">`);
          push_element($$renderer2, "div", 45, 12);
          if (c.status === "open") {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<form method="POST" action="?/resolve">`);
            push_element($$renderer2, "form", 47, 16);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", c.id)}/>`);
            push_element($$renderer2, "input", 48, 18);
            pop_element();
            $$renderer2.push(` <button type="submit" class="btn btn-xs btn-success">`);
            push_element($$renderer2, "button", 49, 18);
            $$renderer2.push(`解決</button>`);
            pop_element();
            $$renderer2.push(`</form>`);
            pop_element();
            $$renderer2.push(` <form method="POST" action="?/dismiss">`);
            push_element($$renderer2, "form", 51, 16);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", c.id)}/>`);
            push_element($$renderer2, "input", 52, 18);
            pop_element();
            $$renderer2.push(` <button type="submit" class="btn btn-xs btn-ghost">`);
            push_element($$renderer2, "button", 53, 18);
            $$renderer2.push(`却下</button>`);
            pop_element();
            $$renderer2.push(`</form>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
            $$renderer2.push(`<span${attr_class(`badge badge-sm ${c.status === "resolved" ? "badge-success" : "badge-ghost"}`)}>`);
            push_element($$renderer2, "span", 56, 16);
            $$renderer2.push(`${escape_html(c.status === "resolved" ? "解決済み" : "却下")}</span>`);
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
        }
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push(`<div class="text-center py-8 text-gray-400">`);
        push_element($$renderer2, "div", 65, 6);
        $$renderer2.push(`レビューコメントはありません</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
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
//# sourceMappingURL=_page.svelte-Huoo2ybn.js.map
