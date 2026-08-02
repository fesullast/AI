import { at as ensure_array_like, an as escape_html, au as attr, az as attr_style } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/sql/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let editing = null;
      let testing = false;
      let testContext = "create";
      let expandedTables = {};
      let editName = "";
      let editDesc = "";
      let editSql = "";
      let editCacheTtl = 0;
      let editExtDbId = "";
      function extDbLabel(id) {
        if (!id) return null;
        const c = data.extDbList.find((e) => e.id === id);
        return c ? `${c.name} (${c.dbType.toUpperCase()})` : `DB#${id}`;
      }
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 105, 0);
      $$renderer2.push(`<a href="/data-management" class="back-link">`);
      push_element($$renderer2, "a", 106, 2);
      $$renderer2.push(`← データ管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <header class="page-header">`);
      push_element($$renderer2, "header", 107, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 108, 4);
      $$renderer2.push(`<h1 class="page-title">`);
      push_element($$renderer2, "h1", 109, 6);
      $$renderer2.push(`🗃 SQLクエリ管理</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle">`);
      push_element($$renderer2, "p", 110, 6);
      $$renderer2.push(`SELECT 文を登録し、フォームのコントロールにデータをバインドします。</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button class="btn btn-primary">`);
      push_element($$renderer2, "button", 112, 4);
      $$renderer2.push(`＋ 新規作成</button>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="sql-layout svelte-11pioau">`);
      push_element($$renderer2, "div", 117, 2);
      $$renderer2.push(`<aside class="table-browser svelte-11pioau">`);
      push_element($$renderer2, "aside", 119, 2);
      $$renderer2.push(`<p class="browser-title svelte-11pioau">`);
      push_element($$renderer2, "p", 120, 4);
      $$renderer2.push(`🗄 テーブル参照</p>`);
      pop_element();
      $$renderer2.push(` <p class="browser-hint svelte-11pioau">`);
      push_element($$renderer2, "p", 121, 4);
      $$renderer2.push(`ダブルクリックで SQL に挿入</p>`);
      pop_element();
      $$renderer2.push(` <div class="browser-list svelte-11pioau">`);
      push_element($$renderer2, "div", 122, 4);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(data.tables);
      for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
        let t = each_array[$$index_1];
        $$renderer2.push(`<div class="tbl-item svelte-11pioau">`);
        push_element($$renderer2, "div", 124, 8);
        $$renderer2.push(`<button class="tbl-name svelte-11pioau">`);
        push_element($$renderer2, "button", 125, 10);
        $$renderer2.push(`<span class="tbl-arrow svelte-11pioau">`);
        push_element($$renderer2, "span", 127, 12);
        $$renderer2.push(`${escape_html(expandedTables[t.name] ? "▼" : "▶")}</span>`);
        pop_element();
        $$renderer2.push(` ${escape_html(t.name)}</button>`);
        pop_element();
        $$renderer2.push(` `);
        if (expandedTables[t.name]) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="col-list svelte-11pioau">`);
          push_element($$renderer2, "div", 131, 12);
          $$renderer2.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(t.columns);
          for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
            let c = each_array_1[$$index];
            $$renderer2.push(`<button class="col-item svelte-11pioau">`);
            push_element($$renderer2, "button", 133, 16);
            $$renderer2.push(`<span class="col-name svelte-11pioau">`);
            push_element($$renderer2, "span", 134, 18);
            $$renderer2.push(`${escape_html(c.name)}</span>`);
            pop_element();
            $$renderer2.push(` <span class="col-type svelte-11pioau">`);
            push_element($$renderer2, "span", 135, 18);
            $$renderer2.push(`${escape_html(c.type)}</span>`);
            pop_element();
            $$renderer2.push(`</button>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</aside>`);
      pop_element();
      $$renderer2.push(` <div class="sql-main svelte-11pioau">`);
      push_element($$renderer2, "div", 146, 2);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert alert-error" style="margin-bottom:1rem">`);
        push_element($$renderer2, "div", 149, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.queries.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="empty-state">`);
        push_element($$renderer2, "div", 206, 4);
        $$renderer2.push(`SQLクエリがありません。「新規作成」から登録してください。</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="queries-list svelte-11pioau">`);
        push_element($$renderer2, "div", 208, 4);
        $$renderer2.push(`<!--[-->`);
        const each_array_6 = ensure_array_like(data.queries);
        for (let $$index_10 = 0, $$length = each_array_6.length; $$index_10 < $$length; $$index_10++) {
          let q = each_array_6[$$index_10];
          if (editing?.id === q.id) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<div class="card editor-card svelte-11pioau">`);
            push_element($$renderer2, "div", 212, 10);
            $$renderer2.push(`<h2 class="editor-title svelte-11pioau">`);
            push_element($$renderer2, "h2", 213, 12);
            $$renderer2.push(`編集: ${escape_html(q.name)}</h2>`);
            pop_element();
            $$renderer2.push(` <form method="POST" action="?/update">`);
            push_element($$renderer2, "form", 214, 12);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", q.id)}/>`);
            push_element($$renderer2, "input", 215, 14);
            pop_element();
            $$renderer2.push(` <div class="field-row svelte-11pioau">`);
            push_element($$renderer2, "div", 216, 14);
            $$renderer2.push(`<label class="flabel svelte-11pioau">`);
            push_element($$renderer2, "label", 217, 16);
            $$renderer2.push(`名前 <span class="req svelte-11pioau">`);
            push_element($$renderer2, "span", 217, 41);
            $$renderer2.push(`*</span>`);
            pop_element();
            $$renderer2.push(` <input class="input" type="text" name="name"${attr("value", editName)} required=""/>`);
            push_element($$renderer2, "input", 218, 18);
            pop_element();
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(` <label class="flabel svelte-11pioau">`);
            push_element($$renderer2, "label", 220, 16);
            $$renderer2.push(`説明 <input class="input" type="text" name="description"${attr("value", editDesc)}/>`);
            push_element($$renderer2, "input", 221, 18);
            pop_element();
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(` <label class="flabel narrow svelte-11pioau">`);
            push_element($$renderer2, "label", 223, 16);
            $$renderer2.push(`キャッシュ（秒） <input class="input" type="number" name="cacheTtlSec"${attr("value", editCacheTtl)} min="0" max="3600"/>`);
            push_element($$renderer2, "input", 224, 18);
            pop_element();
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(` <label class="flabel svelte-11pioau">`);
            push_element($$renderer2, "label", 226, 16);
            $$renderer2.push(`接続先DB `);
            $$renderer2.select({ class: "input", name: "externalDbId", value: editExtDbId }, ($$renderer3) => {
              $$renderer3.option({ value: "" }, ($$renderer4) => {
                push_element($$renderer4, "option", 228, 20);
                $$renderer4.push(`内部DB (SQLite)`);
                pop_element();
              });
              $$renderer3.push(`<!--[-->`);
              const each_array_7 = ensure_array_like(data.extDbList);
              for (let $$index_6 = 0, $$length2 = each_array_7.length; $$index_6 < $$length2; $$index_6++) {
                let c = each_array_7[$$index_6];
                $$renderer3.option({ value: c.id }, ($$renderer4) => {
                  push_element($$renderer4, "option", 230, 22);
                  $$renderer4.push(`${escape_html(c.name)}${escape_html(c.category ? ` [${c.category}]` : "")} (${escape_html(c.dbType.toUpperCase())})`);
                  pop_element();
                });
              }
              $$renderer3.push(`<!--]-->`);
            });
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <label class="flabel svelte-11pioau" style="margin-bottom:0.5rem">`);
            push_element($$renderer2, "label", 235, 14);
            $$renderer2.push(`SQL <span class="req svelte-11pioau">`);
            push_element($$renderer2, "span", 235, 69);
            $$renderer2.push(`*</span>`);
            pop_element();
            $$renderer2.push(` <textarea class="sql-editor svelte-11pioau" name="sqlText" rows="8" spellcheck="false">`);
            push_element($$renderer2, "textarea", 236, 16);
            const $$body_1 = escape_html(editSql);
            if ($$body_1) {
              $$renderer2.push(`${$$body_1}`);
            }
            $$renderer2.push(`</textarea>`);
            pop_element();
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(` <div class="form-actions svelte-11pioau">`);
            push_element($$renderer2, "div", 238, 14);
            $$renderer2.push(`<button type="submit" class="btn btn-primary btn-sm">`);
            push_element($$renderer2, "button", 239, 16);
            $$renderer2.push(`保存</button>`);
            pop_element();
            $$renderer2.push(` <button type="button" class="btn btn-sm">`);
            push_element($$renderer2, "button", 240, 16);
            $$renderer2.push(`キャンセル</button>`);
            pop_element();
            $$renderer2.push(` <button type="button" class="btn btn-ghost btn-sm"${attr("disabled", testing, true)}>`);
            push_element($$renderer2, "button", 241, 16);
            $$renderer2.push(`${escape_html("▶ テスト実行")}</button>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(`</form>`);
            pop_element();
            $$renderer2.push(` `);
            if (testContext === q.id) {
              $$renderer2.push("<!--[0-->");
              {
                $$renderer2.push("<!--[-1-->");
              }
              $$renderer2.push(`<!--]--> `);
              {
                $$renderer2.push("<!--[-1-->");
              }
              $$renderer2.push(`<!--]-->`);
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
            $$renderer2.push(`<div class="card query-card svelte-11pioau">`);
            push_element($$renderer2, "div", 262, 10);
            $$renderer2.push(`<div class="query-header svelte-11pioau">`);
            push_element($$renderer2, "div", 263, 12);
            $$renderer2.push(`<div class="query-info svelte-11pioau">`);
            push_element($$renderer2, "div", 264, 14);
            $$renderer2.push(`<span class="query-name svelte-11pioau">`);
            push_element($$renderer2, "span", 265, 16);
            $$renderer2.push(`${escape_html(q.name)}</span>`);
            pop_element();
            $$renderer2.push(` `);
            if (q.description) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<span class="query-desc svelte-11pioau">`);
              push_element($$renderer2, "span", 266, 35);
              $$renderer2.push(`${escape_html(q.description)}</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> <span class="badge badge-gray">`);
            push_element($$renderer2, "span", 267, 16);
            $$renderer2.push(`ID: ${escape_html(q.id)}</span>`);
            pop_element();
            $$renderer2.push(` `);
            if (q.cacheTtlSec > 0) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<span class="badge badge-blue">`);
              push_element($$renderer2, "span", 268, 39);
              $$renderer2.push(`キャッシュ ${escape_html(q.cacheTtlSec)}秒</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> `);
            if (q.externalDbId) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<span class="badge badge-purple">`);
              push_element($$renderer2, "span", 270, 18);
              $$renderer2.push(`🔌 ${escape_html(extDbLabel(q.externalDbId))}</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
              $$renderer2.push(`<span class="badge badge-gray">`);
              push_element($$renderer2, "span", 272, 18);
              $$renderer2.push(`内部DB</span>`);
              pop_element();
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
            $$renderer2.push(` <div class="query-actions svelte-11pioau">`);
            push_element($$renderer2, "div", 275, 14);
            $$renderer2.push(`<button class="btn btn-sm">`);
            push_element($$renderer2, "button", 276, 16);
            $$renderer2.push(`編集</button>`);
            pop_element();
            $$renderer2.push(` <form method="POST" action="?/delete"${attr_style("", { display: "inline" })}>`);
            push_element($$renderer2, "form", 277, 16);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", q.id)}/>`);
            push_element($$renderer2, "input", 278, 18);
            pop_element();
            $$renderer2.push(` <button type="submit" class="btn btn-sm btn-danger">`);
            push_element($$renderer2, "button", 279, 18);
            $$renderer2.push(`削除</button>`);
            pop_element();
            $$renderer2.push(`</form>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <pre class="sql-preview svelte-11pioau">`);
            push_element($$renderer2, "pre", 286, 12);
            $$renderer2.push(`${escape_html(q.sqlText)}</pre>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]-->`);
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
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-Bj9iuErl.js.map
