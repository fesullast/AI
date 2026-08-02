import { au as attr, ay as stringify, an as escape_html, at as ensure_array_like, aA as bind_props } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/diff/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      let v1 = data.v1.toString();
      let v2 = data.v2.toString();
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 8, 0);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.form.id)}`)} class="back-link">`);
      push_element($$renderer2, "a", 9, 2);
      $$renderer2.push(`← フォームに戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="text-2xl font-bold mb-4">`);
      push_element($$renderer2, "h1", 10, 2);
      $$renderer2.push(`フォーム変更の差分追跡</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-gray-500 mb-6">`);
      push_element($$renderer2, "p", 11, 2);
      $$renderer2.push(`${escape_html(data.form.title)}</p>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow mb-6">`);
      push_element($$renderer2, "div", 14, 2);
      $$renderer2.push(`<div class="card-body">`);
      push_element($$renderer2, "div", 15, 4);
      $$renderer2.push(`<form class="flex gap-4 items-end flex-wrap">`);
      push_element($$renderer2, "form", 16, 6);
      $$renderer2.push(`<input type="hidden" name="formId"${attr("value", data.form.id)}/>`);
      push_element($$renderer2, "input", 17, 8);
      pop_element();
      $$renderer2.push(` <div class="form-control">`);
      push_element($$renderer2, "div", 18, 8);
      $$renderer2.push(`<label class="label">`);
      push_element($$renderer2, "label", 19, 10);
      $$renderer2.push(`<span class="label-text">`);
      push_element($$renderer2, "span", 19, 31);
      $$renderer2.push(`比較元 (v1)</span>`);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` `);
      $$renderer2.select(
        {
          name: "v1",
          value: v1,
          class: "select select-bordered select-sm"
        },
        ($$renderer3) => {
          $$renderer3.option({ value: "0" }, ($$renderer4) => {
            push_element($$renderer4, "option", 21, 12);
            $$renderer4.push(`現在`);
            pop_element();
          });
          $$renderer3.push(`<!--[-->`);
          const each_array = ensure_array_like(data.versions);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let ver = each_array[$$index];
            $$renderer3.option({ value: ver.version }, ($$renderer4) => {
              push_element($$renderer4, "option", 23, 14);
              $$renderer4.push(`v${escape_html(ver.version)} (${escape_html(new Date(ver.createdAt).toLocaleDateString("ja-JP"))})`);
              pop_element();
            });
          }
          $$renderer3.push(`<!--]-->`);
        }
      );
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="form-control">`);
      push_element($$renderer2, "div", 27, 8);
      $$renderer2.push(`<label class="label">`);
      push_element($$renderer2, "label", 28, 10);
      $$renderer2.push(`<span class="label-text">`);
      push_element($$renderer2, "span", 28, 31);
      $$renderer2.push(`比較先 (v2)</span>`);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` `);
      $$renderer2.select(
        {
          name: "v2",
          value: v2,
          class: "select select-bordered select-sm"
        },
        ($$renderer3) => {
          $$renderer3.option({ value: "0" }, ($$renderer4) => {
            push_element($$renderer4, "option", 30, 12);
            $$renderer4.push(`現在`);
            pop_element();
          });
          $$renderer3.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(data.versions);
          for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
            let ver = each_array_1[$$index_1];
            $$renderer3.option({ value: ver.version }, ($$renderer4) => {
              push_element($$renderer4, "option", 32, 14);
              $$renderer4.push(`v${escape_html(ver.version)} (${escape_html(new Date(ver.createdAt).toLocaleDateString("ja-JP"))})`);
              pop_element();
            });
          }
          $$renderer3.push(`<!--]-->`);
        }
      );
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn btn-primary btn-sm">`);
      push_element($$renderer2, "button", 36, 8);
      $$renderer2.push(`比較</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.diff) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="grid grid-cols-1 md:grid-cols-2 gap-4">`);
        push_element($$renderer2, "div", 42, 4);
        if (data.diff.added.length > 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="card bg-green-50 border border-green-200 shadow">`);
          push_element($$renderer2, "div", 45, 8);
          $$renderer2.push(`<div class="card-body p-4">`);
          push_element($$renderer2, "div", 46, 10);
          $$renderer2.push(`<h3 class="font-bold text-green-800">`);
          push_element($$renderer2, "h3", 47, 12);
          $$renderer2.push(`追加されたフィールド (${escape_html(data.diff.added.length)})</h3>`);
          pop_element();
          $$renderer2.push(` <!--[-->`);
          const each_array_2 = ensure_array_like(data.diff.added);
          for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
            let name = each_array_2[$$index_2];
            $$renderer2.push(`<div class="flex items-center gap-2 mt-1">`);
            push_element($$renderer2, "div", 49, 14);
            $$renderer2.push(`<span class="badge badge-success badge-sm">`);
            push_element($$renderer2, "span", 50, 16);
            $$renderer2.push(`+</span>`);
            pop_element();
            $$renderer2.push(` <span class="font-mono text-sm">`);
            push_element($$renderer2, "span", 51, 16);
            $$renderer2.push(`${escape_html(name)}</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (data.diff.removed.length > 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="card bg-red-50 border border-red-200 shadow">`);
          push_element($$renderer2, "div", 60, 8);
          $$renderer2.push(`<div class="card-body p-4">`);
          push_element($$renderer2, "div", 61, 10);
          $$renderer2.push(`<h3 class="font-bold text-red-800">`);
          push_element($$renderer2, "h3", 62, 12);
          $$renderer2.push(`削除されたフィールド (${escape_html(data.diff.removed.length)})</h3>`);
          pop_element();
          $$renderer2.push(` <!--[-->`);
          const each_array_3 = ensure_array_like(data.diff.removed);
          for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
            let name = each_array_3[$$index_3];
            $$renderer2.push(`<div class="flex items-center gap-2 mt-1">`);
            push_element($$renderer2, "div", 64, 14);
            $$renderer2.push(`<span class="badge badge-error badge-sm">`);
            push_element($$renderer2, "span", 65, 16);
            $$renderer2.push(`-</span>`);
            pop_element();
            $$renderer2.push(` <span class="font-mono text-sm">`);
            push_element($$renderer2, "span", 66, 16);
            $$renderer2.push(`${escape_html(name)}</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (data.diff.modified.length > 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="card bg-yellow-50 border border-yellow-200 shadow">`);
          push_element($$renderer2, "div", 75, 8);
          $$renderer2.push(`<div class="card-body p-4">`);
          push_element($$renderer2, "div", 76, 10);
          $$renderer2.push(`<h3 class="font-bold text-yellow-800">`);
          push_element($$renderer2, "h3", 77, 12);
          $$renderer2.push(`変更されたフィールド (${escape_html(data.diff.modified.length)})</h3>`);
          pop_element();
          $$renderer2.push(` <!--[-->`);
          const each_array_4 = ensure_array_like(data.diff.modified);
          for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
            let name = each_array_4[$$index_4];
            $$renderer2.push(`<div class="flex items-center gap-2 mt-1">`);
            push_element($$renderer2, "div", 79, 14);
            $$renderer2.push(`<span class="badge badge-warning badge-sm">`);
            push_element($$renderer2, "span", 80, 16);
            $$renderer2.push(`~</span>`);
            pop_element();
            $$renderer2.push(` <span class="font-mono text-sm">`);
            push_element($$renderer2, "span", 81, 16);
            $$renderer2.push(`${escape_html(name)}</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (data.diff.unchanged.length > 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="card bg-gray-50 border border-gray-200 shadow">`);
          push_element($$renderer2, "div", 90, 8);
          $$renderer2.push(`<div class="card-body p-4">`);
          push_element($$renderer2, "div", 91, 10);
          $$renderer2.push(`<h3 class="font-bold text-gray-600">`);
          push_element($$renderer2, "h3", 92, 12);
          $$renderer2.push(`変更なし (${escape_html(data.diff.unchanged.length)})</h3>`);
          pop_element();
          $$renderer2.push(` <p class="text-sm text-gray-400">`);
          push_element($$renderer2, "p", 93, 12);
          $$renderer2.push(`${escape_html(data.diff.unchanged.join(", "))}</p>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(` `);
        if (data.diff.added.length === 0 && data.diff.removed.length === 0 && data.diff.modified.length === 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="alert alert-info mt-4">`);
          push_element($$renderer2, "div", 100, 6);
          $$renderer2.push(`<span>`);
          push_element($$renderer2, "span", 101, 8);
          $$renderer2.push(`差分はありません（同一の定義です）</span>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="alert">`);
        push_element($$renderer2, "div", 105, 4);
        $$renderer2.push(`<span>`);
        push_element($$renderer2, "span", 106, 6);
        $$renderer2.push(`バージョンを選択して比較してください。バージョンがない場合は先にバージョン管理ページで保存してください。</span>`);
        pop_element();
        $$renderer2.push(`</div>`);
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
//# sourceMappingURL=_page.svelte-ieP9osM4.js.map
