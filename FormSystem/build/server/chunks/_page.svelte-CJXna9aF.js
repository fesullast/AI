import { at as ensure_array_like, an as escape_html, aA as bind_props } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/settings/db-migrate/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 6, 0);
      $$renderer2.push(`<a href="/settings" style="color:var(--primary);text-decoration:none;font-size:0.875rem;">`);
      push_element($$renderer2, "a", 7, 2);
      $$renderer2.push(`← 設定に戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="text-2xl font-bold mb-2">`);
      push_element($$renderer2, "h1", 8, 2);
      $$renderer2.push(`DB移行管理</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-gray-500 mb-6">`);
      push_element($$renderer2, "p", 9, 2);
      $$renderer2.push(`SQLiteマイグレーションファイルの一覧と適用状況を確認します。</p>`);
      pop_element();
      $$renderer2.push(` <div class="alert alert-info mb-6">`);
      push_element($$renderer2, "div", 11, 2);
      $$renderer2.push(`<span class="text-sm">`);
      push_element($$renderer2, "span", 12, 4);
      $$renderer2.push(`マイグレーションは <code>`);
      push_element($$renderer2, "code", 12, 36);
      $$renderer2.push(`node drizzle/migrate.mjs</code>`);
      pop_element();
      $$renderer2.push(` でコマンドラインから実行してください。このページは状況確認専用です。</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow mb-4">`);
      push_element($$renderer2, "div", 15, 2);
      $$renderer2.push(`<div class="card-body">`);
      push_element($$renderer2, "div", 16, 4);
      $$renderer2.push(`<h2 class="card-title text-base">`);
      push_element($$renderer2, "h2", 17, 6);
      $$renderer2.push(`移行テーブル</h2>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.migrationTableNames.length > 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="flex flex-wrap gap-2">`);
        push_element($$renderer2, "div", 19, 8);
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(data.migrationTableNames);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let name = each_array[$$index];
          $$renderer2.push(`<code class="badge badge-outline">`);
          push_element($$renderer2, "code", 21, 12);
          $$renderer2.push(`${escape_html(name)}</code>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<p class="text-gray-400 text-sm">`);
        push_element($$renderer2, "p", 25, 8);
        $$renderer2.push(`移行管理テーブルが見つかりません（Drizzle migrationが未使用の場合は正常）</p>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow">`);
      push_element($$renderer2, "div", 30, 2);
      $$renderer2.push(`<div class="card-body p-0">`);
      push_element($$renderer2, "div", 31, 4);
      $$renderer2.push(`<div class="p-4 border-b font-semibold">`);
      push_element($$renderer2, "div", 32, 6);
      $$renderer2.push(`マイグレーションファイル (${escape_html(data.migrationFiles.length)}件)</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.migrationFiles.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="p-4 text-gray-400 text-sm">`);
        push_element($$renderer2, "p", 36, 8);
        $$renderer2.push(`drizzle/migrations/ ディレクトリにファイルがありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<table class="table table-sm w-full">`);
        push_element($$renderer2, "table", 38, 8);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 39, 10);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 39, 17);
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 39, 21);
        $$renderer2.push(`ファイル名</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 39, 35);
        $$renderer2.push(`状態</th>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 40, 10);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(data.migrationFiles);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let file = each_array_1[$$index_1];
          $$renderer2.push(`<tr>`);
          push_element($$renderer2, "tr", 42, 14);
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 43, 16);
          $$renderer2.push(`<code class="text-sm">`);
          push_element($$renderer2, "code", 43, 20);
          $$renderer2.push(`${escape_html(file)}</code>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 44, 16);
          $$renderer2.push(`<span class="badge badge-ghost badge-sm">`);
          push_element($$renderer2, "span", 45, 18);
          $$renderer2.push(`ファイル確認済み</span>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`</tr>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></tbody>`);
        pop_element();
        $$renderer2.push(`</table>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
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
//# sourceMappingURL=_page.svelte-CJXna9aF.js.map
