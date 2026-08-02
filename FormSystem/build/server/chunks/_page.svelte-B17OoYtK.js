import { av as attr_class, an as escape_html, at as ensure_array_like, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/tables/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let activeTab = "browse";
      let selectedTable = null;
      const tableDetail = derived(() => data.tables.find((t) => t.name === selectedTable) ?? null);
      const userTables = derived(() => data.tables.filter((t) => t.isUser));
      const appTables = derived(() => data.tables.filter((t) => t.isApp));
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 36, 0);
      $$renderer2.push(`<header class="page-header">`);
      push_element($$renderer2, "header", 37, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 38, 4);
      $$renderer2.push(`<h1 class="page-title">`);
      push_element($$renderer2, "h1", 39, 6);
      $$renderer2.push(`🗄 テーブル管理</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle">`);
      push_element($$renderer2, "p", 40, 6);
      $$renderer2.push(`データベースのテーブル構造を閲覧・管理します</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="tool-links svelte-83x2qf">`);
      push_element($$renderer2, "div", 45, 2);
      $$renderer2.push(`<a href="/import" class="tool-link svelte-83x2qf">`);
      push_element($$renderer2, "a", 46, 4);
      $$renderer2.push(`📥 データインポート</a>`);
      pop_element();
      $$renderer2.push(` <a href="/external-db" class="tool-link svelte-83x2qf">`);
      push_element($$renderer2, "a", 47, 4);
      $$renderer2.push(`🌐 外部DB接続</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="tabs svelte-83x2qf">`);
      push_element($$renderer2, "div", 51, 2);
      $$renderer2.push(`<button${attr_class("tab svelte-83x2qf", void 0, { "active": activeTab === "browse" })}>`);
      push_element($$renderer2, "button", 52, 4);
      $$renderer2.push(`🔍 テーブル閲覧</button>`);
      pop_element();
      $$renderer2.push(` <button${attr_class("tab svelte-83x2qf", void 0, { "active": activeTab === "manage" })}>`);
      push_element($$renderer2, "button", 55, 4);
      $$renderer2.push(`⚙ テーブル作成・管理</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="browse-layout svelte-83x2qf">`);
        push_element($$renderer2, "div", 62, 4);
        $$renderer2.push(`<aside class="table-list card svelte-83x2qf">`);
        push_element($$renderer2, "aside", 64, 6);
        $$renderer2.push(`<p class="list-label svelte-83x2qf">`);
        push_element($$renderer2, "p", 65, 8);
        $$renderer2.push(`テーブル一覧 (${escape_html(data.tables.length)}件)</p>`);
        pop_element();
        $$renderer2.push(` `);
        if (appTables().length) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p class="group-label svelte-83x2qf">`);
          push_element($$renderer2, "p", 67, 10);
          $$renderer2.push(`システム</p>`);
          pop_element();
          $$renderer2.push(` <!--[-->`);
          const each_array = ensure_array_like(appTables());
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let t = each_array[$$index];
            $$renderer2.push(`<button type="button"${attr_class("table-btn svelte-83x2qf", void 0, { "active": selectedTable === t.name })}>`);
            push_element($$renderer2, "button", 69, 12);
            $$renderer2.push(`<span class="table-name svelte-83x2qf">`);
            push_element($$renderer2, "span", 71, 14);
            $$renderer2.push(`${escape_html(t.name)}</span>`);
            pop_element();
            $$renderer2.push(` <span class="col-cnt svelte-83x2qf">`);
            push_element($$renderer2, "span", 72, 14);
            $$renderer2.push(`${escape_html(t.columns.length)}</span>`);
            pop_element();
            $$renderer2.push(`</button>`);
            pop_element();
          }
          $$renderer2.push(`<!--]-->`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (userTables().length) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p class="group-label svelte-83x2qf">`);
          push_element($$renderer2, "p", 77, 10);
          $$renderer2.push(`ユーザー作成</p>`);
          pop_element();
          $$renderer2.push(` <!--[-->`);
          const each_array_1 = ensure_array_like(userTables());
          for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
            let t = each_array_1[$$index_1];
            $$renderer2.push(`<button type="button"${attr_class("table-btn user-table svelte-83x2qf", void 0, { "active": selectedTable === t.name })}>`);
            push_element($$renderer2, "button", 79, 12);
            $$renderer2.push(`<span class="table-name svelte-83x2qf">`);
            push_element($$renderer2, "span", 81, 14);
            $$renderer2.push(`${escape_html(t.name)}</span>`);
            pop_element();
            $$renderer2.push(` <span class="col-cnt svelte-83x2qf">`);
            push_element($$renderer2, "span", 82, 14);
            $$renderer2.push(`${escape_html(t.columns.length)}</span>`);
            pop_element();
            $$renderer2.push(`</button>`);
            pop_element();
          }
          $$renderer2.push(`<!--]-->`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (data.tables.length === 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p class="empty svelte-83x2qf">`);
          push_element($$renderer2, "p", 87, 10);
          $$renderer2.push(`テーブルがありません</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></aside>`);
        pop_element();
        $$renderer2.push(` <main class="detail card svelte-83x2qf">`);
        push_element($$renderer2, "main", 92, 6);
        if (tableDetail()) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="detail-header svelte-83x2qf">`);
          push_element($$renderer2, "div", 94, 10);
          $$renderer2.push(`<h2 class="detail-title svelte-83x2qf">`);
          push_element($$renderer2, "h2", 95, 12);
          $$renderer2.push(`${escape_html(tableDetail().name)}</h2>`);
          pop_element();
          $$renderer2.push(` <div class="detail-badges svelte-83x2qf">`);
          push_element($$renderer2, "div", 96, 12);
          $$renderer2.push(`<span class="badge badge-blue">`);
          push_element($$renderer2, "span", 97, 14);
          $$renderer2.push(`${escape_html(tableDetail().columns.length)} カラム</span>`);
          pop_element();
          $$renderer2.push(` `);
          if (tableDetail().isUser) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<span class="badge badge-green">`);
            push_element($$renderer2, "span", 98, 38);
            $$renderer2.push(`ユーザー作成</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <div class="section svelte-83x2qf">`);
          push_element($$renderer2, "div", 102, 10);
          $$renderer2.push(`<p class="section-label">`);
          push_element($$renderer2, "p", 103, 12);
          $$renderer2.push(`カラム定義</p>`);
          pop_element();
          $$renderer2.push(` <div class="table-wrap">`);
          push_element($$renderer2, "div", 104, 12);
          $$renderer2.push(`<table class="data-table">`);
          push_element($$renderer2, "table", 105, 14);
          $$renderer2.push(`<thead>`);
          push_element($$renderer2, "thead", 106, 16);
          $$renderer2.push(`<tr>`);
          push_element($$renderer2, "tr", 106, 23);
          $$renderer2.push(`<th>`);
          push_element($$renderer2, "th", 106, 27);
          $$renderer2.push(`#</th>`);
          pop_element();
          $$renderer2.push(`<th>`);
          push_element($$renderer2, "th", 106, 37);
          $$renderer2.push(`カラム名</th>`);
          pop_element();
          $$renderer2.push(`<th>`);
          push_element($$renderer2, "th", 106, 50);
          $$renderer2.push(`型</th>`);
          pop_element();
          $$renderer2.push(`<th>`);
          push_element($$renderer2, "th", 106, 60);
          $$renderer2.push(`NOT NULL</th>`);
          pop_element();
          $$renderer2.push(`<th>`);
          push_element($$renderer2, "th", 106, 77);
          $$renderer2.push(`デフォルト</th>`);
          pop_element();
          $$renderer2.push(`<th>`);
          push_element($$renderer2, "th", 106, 91);
          $$renderer2.push(`PK</th>`);
          pop_element();
          $$renderer2.push(`</tr>`);
          pop_element();
          $$renderer2.push(`</thead>`);
          pop_element();
          $$renderer2.push(`<tbody>`);
          push_element($$renderer2, "tbody", 107, 16);
          $$renderer2.push(`<!--[-->`);
          const each_array_2 = ensure_array_like(tableDetail().columns);
          for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
            let col = each_array_2[$$index_2];
            $$renderer2.push(`<tr>`);
            push_element($$renderer2, "tr", 109, 20);
            $$renderer2.push(`<td class="muted svelte-83x2qf">`);
            push_element($$renderer2, "td", 110, 22);
            $$renderer2.push(`${escape_html(col.cid)}</td>`);
            pop_element();
            $$renderer2.push(`<td class="mono bold svelte-83x2qf">`);
            push_element($$renderer2, "td", 111, 22);
            $$renderer2.push(`${escape_html(col.name)}</td>`);
            pop_element();
            $$renderer2.push(`<td class="mono accent svelte-83x2qf">`);
            push_element($$renderer2, "td", 112, 22);
            $$renderer2.push(`${escape_html(col.type)}</td>`);
            pop_element();
            $$renderer2.push(`<td class="center svelte-83x2qf">`);
            push_element($$renderer2, "td", 113, 22);
            $$renderer2.push(`${escape_html(col.notnull ? "✓" : "")}</td>`);
            pop_element();
            $$renderer2.push(`<td class="mono muted svelte-83x2qf">`);
            push_element($$renderer2, "td", 114, 22);
            $$renderer2.push(`${escape_html(col.dflt_value ?? "")}</td>`);
            pop_element();
            $$renderer2.push(`<td class="center svelte-83x2qf">`);
            push_element($$renderer2, "td", 115, 22);
            $$renderer2.push(`${escape_html(col.pk ? "🔑" : "")}</td>`);
            pop_element();
            $$renderer2.push(`</tr>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></tbody>`);
          pop_element();
          $$renderer2.push(`</table>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` `);
          if (tableDetail().indexes.length > 0) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<div class="section svelte-83x2qf">`);
            push_element($$renderer2, "div", 124, 12);
            $$renderer2.push(`<p class="section-label">`);
            push_element($$renderer2, "p", 125, 14);
            $$renderer2.push(`インデックス</p>`);
            pop_element();
            $$renderer2.push(` <div class="table-wrap">`);
            push_element($$renderer2, "div", 126, 14);
            $$renderer2.push(`<table class="data-table">`);
            push_element($$renderer2, "table", 127, 16);
            $$renderer2.push(`<thead>`);
            push_element($$renderer2, "thead", 128, 18);
            $$renderer2.push(`<tr>`);
            push_element($$renderer2, "tr", 128, 25);
            $$renderer2.push(`<th>`);
            push_element($$renderer2, "th", 128, 29);
            $$renderer2.push(`名前</th>`);
            pop_element();
            $$renderer2.push(`<th>`);
            push_element($$renderer2, "th", 128, 40);
            $$renderer2.push(`ユニーク</th>`);
            pop_element();
            $$renderer2.push(`<th>`);
            push_element($$renderer2, "th", 128, 53);
            $$renderer2.push(`由来</th>`);
            pop_element();
            $$renderer2.push(`</tr>`);
            pop_element();
            $$renderer2.push(`</thead>`);
            pop_element();
            $$renderer2.push(`<tbody>`);
            push_element($$renderer2, "tbody", 129, 18);
            $$renderer2.push(`<!--[-->`);
            const each_array_3 = ensure_array_like(tableDetail().indexes);
            for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
              let idx = each_array_3[$$index_3];
              $$renderer2.push(`<tr>`);
              push_element($$renderer2, "tr", 131, 22);
              $$renderer2.push(`<td class="mono svelte-83x2qf">`);
              push_element($$renderer2, "td", 132, 24);
              $$renderer2.push(`${escape_html(idx.name)}</td>`);
              pop_element();
              $$renderer2.push(`<td class="center svelte-83x2qf">`);
              push_element($$renderer2, "td", 133, 24);
              $$renderer2.push(`${escape_html(idx.unique ? "✓" : "")}</td>`);
              pop_element();
              $$renderer2.push(`<td>`);
              push_element($$renderer2, "td", 134, 24);
              $$renderer2.push(`${escape_html(idx.origin)}</td>`);
              pop_element();
              $$renderer2.push(`</tr>`);
              pop_element();
            }
            $$renderer2.push(`<!--]--></tbody>`);
            pop_element();
            $$renderer2.push(`</table>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <div class="copy-section svelte-83x2qf">`);
          push_element($$renderer2, "div", 143, 10);
          $$renderer2.push(`<p class="section-label">`);
          push_element($$renderer2, "p", 144, 12);
          $$renderer2.push(`カラム名コピー（クリック）</p>`);
          pop_element();
          $$renderer2.push(` <div class="chips svelte-83x2qf">`);
          push_element($$renderer2, "div", 145, 12);
          $$renderer2.push(`<!--[-->`);
          const each_array_4 = ensure_array_like(tableDetail().columns);
          for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
            let col = each_array_4[$$index_4];
            $$renderer2.push(`<button type="button" class="chip svelte-83x2qf">`);
            push_element($$renderer2, "button", 147, 16);
            $$renderer2.push(`${escape_html(col.name)}</button>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<div class="empty-detail svelte-83x2qf">`);
          push_element($$renderer2, "div", 156, 10);
          $$renderer2.push(`← 左のテーブルを選択するとカラム詳細が表示されます</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></main>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-B17OoYtK.js.map
