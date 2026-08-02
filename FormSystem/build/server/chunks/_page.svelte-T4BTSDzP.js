import { aC as head, au as attr, at as ensure_array_like, an as escape_html, ay as stringify, aA as bind_props } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/catalog/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      let q = data.q;
      let cat = data.cat;
      head("ec29qo", $$renderer2, ($$renderer3) => {
        $$renderer3.title(($$renderer4) => {
          $$renderer4.push(`<title>フォームカタログ</title>`);
        });
      });
      $$renderer2.push(`<div class="min-h-screen bg-base-200 p-6">`);
      push_element($$renderer2, "div", 12, 0);
      $$renderer2.push(`<div class="max-w-5xl mx-auto">`);
      push_element($$renderer2, "div", 13, 2);
      $$renderer2.push(`<h1 class="text-3xl font-bold mb-2">`);
      push_element($$renderer2, "h1", 14, 4);
      $$renderer2.push(`フォームカタログ</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-gray-500 mb-6">`);
      push_element($$renderer2, "p", 15, 4);
      $$renderer2.push(`公開中のフォームを一覧で確認できます。</p>`);
      pop_element();
      $$renderer2.push(` <form method="GET" class="flex gap-3 mb-6 flex-wrap">`);
      push_element($$renderer2, "form", 17, 4);
      $$renderer2.push(`<input name="q"${attr("value", q)} placeholder="キーワード検索..." class="input input-bordered flex-1 min-w-[200px]"/>`);
      push_element($$renderer2, "input", 18, 6);
      pop_element();
      $$renderer2.push(` `);
      $$renderer2.select({ name: "cat", value: cat, class: "select select-bordered" }, ($$renderer3) => {
        $$renderer3.option({ value: "" }, ($$renderer4) => {
          push_element($$renderer4, "option", 21, 8);
          $$renderer4.push(`全カテゴリ`);
          pop_element();
        });
        $$renderer3.push(`<!--[-->`);
        const each_array = ensure_array_like(data.categories);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let c = each_array[$$index];
          $$renderer3.option({ value: String(c.id) }, ($$renderer4) => {
            push_element($$renderer4, "option", 23, 10);
            $$renderer4.push(`${escape_html(c.name)}`);
            pop_element();
          });
        }
        $$renderer3.push(`<!--]-->`);
      });
      $$renderer2.push(` <button type="submit" class="btn btn-primary">`);
      push_element($$renderer2, "button", 26, 6);
      $$renderer2.push(`検索</button>`);
      pop_element();
      $$renderer2.push(` `);
      if (q || cat) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<a href="/catalog" class="btn btn-ghost">`);
        push_element($$renderer2, "a", 28, 8);
        $$renderer2.push(`リセット</a>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></form>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.forms.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert">`);
        push_element($$renderer2, "div", 33, 6);
        $$renderer2.push(`公開中のフォームが見つかりません。</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">`);
        push_element($$renderer2, "div", 35, 6);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(data.forms);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let f = each_array_1[$$index_1];
          $$renderer2.push(`<div class="card bg-base-100 shadow hover:shadow-md transition-shadow">`);
          push_element($$renderer2, "div", 37, 10);
          $$renderer2.push(`<div class="card-body">`);
          push_element($$renderer2, "div", 38, 12);
          $$renderer2.push(`<h2 class="card-title text-base">`);
          push_element($$renderer2, "h2", 39, 14);
          $$renderer2.push(`${escape_html(f.title)}</h2>`);
          pop_element();
          $$renderer2.push(` `);
          if (f.description) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<p class="text-sm text-gray-500 line-clamp-2">`);
            push_element($$renderer2, "p", 41, 16);
            $$renderer2.push(`${escape_html(f.description)}</p>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <div class="card-actions justify-end mt-2">`);
          push_element($$renderer2, "div", 43, 14);
          $$renderer2.push(`<a${attr("href", `/form/${stringify(f.id)}`)} class="btn btn-primary btn-sm" target="_blank">`);
          push_element($$renderer2, "a", 44, 16);
          $$renderer2.push(`回答する</a>`);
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
        $$renderer2.push(` <p class="text-sm text-gray-400 mt-4">`);
        push_element($$renderer2, "p", 50, 6);
        $$renderer2.push(`${escape_html(data.forms.length)}件のフォームが見つかりました</p>`);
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
//# sourceMappingURL=_page.svelte-T4BTSDzP.js.map
