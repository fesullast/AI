import { an as escape_html, au as attr, at as ensure_array_like, av as attr_class, ay as stringify, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/backup/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let running = false;
      let selectedTables = /* @__PURE__ */ new Set();
      const exportTables = derived(() => selectedTables.size > 0 ? [...selectedTables] : data.tables);
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 26, 0);
      $$renderer2.push(`<a href="/settings" class="back-link">`);
      push_element($$renderer2, "a", 27, 2);
      $$renderer2.push(`← システム設定に戻る</a>`);
      pop_element();
      $$renderer2.push(` <header class="page-header">`);
      push_element($$renderer2, "header", 28, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 29, 4);
      $$renderer2.push(`<h1 class="page-title">`);
      push_element($$renderer2, "h1", 30, 6);
      $$renderer2.push(`💾 バックアップ / エクスポート</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle">`);
      push_element($$renderer2, "p", 31, 6);
      $$renderer2.push(`DBバックアップとテーブルデータのCSVエクスポート</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="sections svelte-169n63e">`);
      push_element($$renderer2, "div", 35, 2);
      $$renderer2.push(`<section class="card section-card svelte-169n63e">`);
      push_element($$renderer2, "section", 38, 4);
      $$renderer2.push(`<h2 class="card-title svelte-169n63e">`);
      push_element($$renderer2, "h2", 39, 6);
      $$renderer2.push(`💾 データベース全体バックアップ</h2>`);
      pop_element();
      $$renderer2.push(` <p class="card-desc svelte-169n63e">`);
      push_element($$renderer2, "p", 40, 6);
      $$renderer2.push(`SQLite ファイル全体を <code class="svelte-169n63e">`);
      push_element($$renderer2, "code", 41, 23);
      $$renderer2.push(`./data/backups/</code>`);
      pop_element();
      $$renderer2.push(` へ保存します。</p>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.success) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert alert-success">`);
        push_element($$renderer2, "div", 44, 8);
        $$renderer2.push(`${escape_html(form.message)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert alert-error">`);
        push_element($$renderer2, "div", 47, 8);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <form method="POST" action="?/runBackup">`);
      push_element($$renderer2, "form", 49, 6);
      $$renderer2.push(`<button type="submit" class="btn btn-primary"${attr("disabled", running, true)}>`);
      push_element($$renderer2, "button", 54, 8);
      $$renderer2.push(`${escape_html("🔄 バックアップ実行")}</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</section>`);
      pop_element();
      $$renderer2.push(` <section class="card section-card svelte-169n63e">`);
      push_element($$renderer2, "section", 61, 4);
      $$renderer2.push(`<h2 class="card-title svelte-169n63e">`);
      push_element($$renderer2, "h2", 62, 6);
      $$renderer2.push(`📊 テーブルデータ CSV エクスポート</h2>`);
      pop_element();
      $$renderer2.push(` <p class="card-desc svelte-169n63e">`);
      push_element($$renderer2, "p", 63, 6);
      $$renderer2.push(`テーブルを選択してCSVをダウンロードします。</p>`);
      pop_element();
      $$renderer2.push(` <div class="table-select-header svelte-169n63e">`);
      push_element($$renderer2, "div", 65, 6);
      $$renderer2.push(`<span class="select-count svelte-169n63e">`);
      push_element($$renderer2, "span", 66, 8);
      $$renderer2.push(`${escape_html(selectedTables.size === 0 ? `全テーブル (${data.tables.length}件)` : `${selectedTables.size}件選択中`)}</span>`);
      pop_element();
      $$renderer2.push(` <div class="select-btns svelte-169n63e">`);
      push_element($$renderer2, "div", 69, 8);
      $$renderer2.push(`<button type="button" class="btn btn-xs btn-ghost">`);
      push_element($$renderer2, "button", 70, 10);
      $$renderer2.push(`すべて選択</button>`);
      pop_element();
      $$renderer2.push(` <button type="button" class="btn btn-xs btn-ghost">`);
      push_element($$renderer2, "button", 71, 10);
      $$renderer2.push(`選択解除</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="table-check-list svelte-169n63e">`);
      push_element($$renderer2, "div", 75, 6);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(data.tables);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let t = each_array[$$index];
        $$renderer2.push(`<label${attr_class("table-check-item svelte-169n63e", void 0, { "selected": selectedTables.has(t) })}>`);
        push_element($$renderer2, "label", 77, 10);
        $$renderer2.push(`<input type="checkbox"${attr("checked", selectedTables.has(t), true)} class="svelte-169n63e"/>`);
        push_element($$renderer2, "input", 78, 12);
        pop_element();
        $$renderer2.push(` <span class="tbl-name svelte-169n63e">`);
        push_element($$renderer2, "span", 81, 12);
        $$renderer2.push(`${escape_html(t)}</span>`);
        pop_element();
        $$renderer2.push(` <span class="tbl-count svelte-169n63e">`);
        push_element($$renderer2, "span", 82, 12);
        $$renderer2.push(`${escape_html(data.tableCounts[t] ?? 0)} 件</span>`);
        pop_element();
        $$renderer2.push(` <a${attr("href", `/backup/csv?table=${stringify(encodeURIComponent(t))}`)}${attr("download", `${stringify(t)}.csv`)} class="btn btn-xs btn-ghost dl-btn svelte-169n63e">`);
        push_element($$renderer2, "a", 83, 12);
        $$renderer2.push(`↓ CSV</a>`);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` `);
      if (exportTables().length > 1) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="batch-dl svelte-169n63e">`);
        push_element($$renderer2, "div", 94, 8);
        $$renderer2.push(`<p class="batch-note svelte-169n63e">`);
        push_element($$renderer2, "p", 95, 10);
        $$renderer2.push(`一括ダウンロード（ブラウザが複数ダウンロードを許可している場合）</p>`);
        pop_element();
        $$renderer2.push(` <button type="button" class="btn btn-primary">`);
        push_element($$renderer2, "button", 96, 10);
        $$renderer2.push(`📥 選択テーブルを一括ダウンロード (${escape_html(exportTables().length)}件)</button>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></section>`);
      pop_element();
      $$renderer2.push(` <section class="card section-card svelte-169n63e">`);
      push_element($$renderer2, "section", 112, 4);
      $$renderer2.push(`<h2 class="card-title svelte-169n63e">`);
      push_element($$renderer2, "h2", 113, 6);
      $$renderer2.push(`📤 フォーム定義 JSON エクスポート</h2>`);
      pop_element();
      $$renderer2.push(` <p class="card-desc svelte-169n63e">`);
      push_element($$renderer2, "p", 114, 6);
      $$renderer2.push(`フォームの項目定義を JSON ファイルとしてダウンロードします。</p>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.forms.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="empty svelte-169n63e">`);
        push_element($$renderer2, "p", 116, 8);
        $$renderer2.push(`フォームがありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="export-list svelte-169n63e">`);
        push_element($$renderer2, "div", 118, 8);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(data.forms);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let f = each_array_1[$$index_1];
          $$renderer2.push(`<div class="export-item svelte-169n63e">`);
          push_element($$renderer2, "div", 120, 12);
          $$renderer2.push(`<span class="export-name svelte-169n63e">`);
          push_element($$renderer2, "span", 121, 14);
          $$renderer2.push(`${escape_html(f.title)}</span>`);
          pop_element();
          $$renderer2.push(` <span${attr_class("badge", void 0, {
            "badge-green": f.status === "published",
            "badge-gray": f.status !== "published"
          })}>`);
          push_element($$renderer2, "span", 122, 14);
          $$renderer2.push(`${escape_html(f.status === "published" ? "公開中" : "下書き")}</span>`);
          pop_element();
          $$renderer2.push(` <a${attr("href", `/api/forms/${stringify(f.id)}/export`)}${attr("download", `${stringify(f.title)}.json`)} class="btn btn-xs btn-ghost">`);
          push_element($$renderer2, "a", 125, 14);
          $$renderer2.push(`↓ JSON</a>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></section>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-DgBsFLqB.js.map
