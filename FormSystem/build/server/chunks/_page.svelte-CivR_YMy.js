import { an as escape_html, at as ensure_array_like, au as attr, av as attr_class, ay as stringify } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/external-db/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let editing = null;
      let testing = null;
      let testResults = {};
      const DB_TYPE_LABELS = { mysql: "MySQL", postgresql: "PostgreSQL", sqlite: "SQLite" };
      const DB_TYPE_CLASSES = {
        mysql: "badge-mysql",
        postgresql: "badge-pg",
        sqlite: "badge-sqlite"
      };
      $$renderer2.push(`<div class="page svelte-147fkhm">`);
      push_element($$renderer2, "div", 100, 0);
      $$renderer2.push(`<a href="/tables" class="back-link">`);
      push_element($$renderer2, "a", 101, 2);
      $$renderer2.push(`← テーブル管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <div class="page-header svelte-147fkhm">`);
      push_element($$renderer2, "div", 102, 2);
      $$renderer2.push(`<h1 class="page-title svelte-147fkhm">`);
      push_element($$renderer2, "h1", 103, 4);
      $$renderer2.push(`🔌 外部DB接続管理</h1>`);
      pop_element();
      $$renderer2.push(` <button class="btn-primary svelte-147fkhm">`);
      push_element($$renderer2, "button", 104, 4);
      $$renderer2.push(`+ 新規作成</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert-error svelte-147fkhm">`);
        push_element($$renderer2, "div", 110, 4);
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
      if (data.connections.length === 0 && true) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="empty-state svelte-147fkhm">`);
        push_element($$renderer2, "div", 193, 4);
        $$renderer2.push(`<p>`);
        push_element($$renderer2, "p", 194, 6);
        $$renderer2.push(`外部DB接続がまだ登録されていません。</p>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="connections-list svelte-147fkhm">`);
        push_element($$renderer2, "div", 197, 4);
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(data.connections);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let conn = each_array[$$index];
          if (editing?.id === conn.id) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<div class="card form-card svelte-147fkhm">`);
            push_element($$renderer2, "div", 201, 10);
            $$renderer2.push(`<h2 class="card-title svelte-147fkhm">`);
            push_element($$renderer2, "h2", 202, 12);
            $$renderer2.push(`接続を編集</h2>`);
            pop_element();
            $$renderer2.push(` <form method="POST" action="?/update">`);
            push_element($$renderer2, "form", 203, 12);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", conn.id)}/>`);
            push_element($$renderer2, "input", 212, 14);
            pop_element();
            $$renderer2.push(` <div class="form-grid svelte-147fkhm">`);
            push_element($$renderer2, "div", 213, 14);
            $$renderer2.push(`<label class="field svelte-147fkhm">`);
            push_element($$renderer2, "label", 214, 16);
            $$renderer2.push(`<span class="label svelte-147fkhm">`);
            push_element($$renderer2, "span", 215, 18);
            $$renderer2.push(`接続名 <span class="required svelte-147fkhm">`);
            push_element($$renderer2, "span", 215, 42);
            $$renderer2.push(`*</span>`);
            pop_element();
            $$renderer2.push(`</span>`);
            pop_element();
            $$renderer2.push(` <input name="name"${attr("value", editing.name)} required="" class="input svelte-147fkhm"/>`);
            push_element($$renderer2, "input", 216, 18);
            pop_element();
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(` <label class="field svelte-147fkhm">`);
            push_element($$renderer2, "label", 219, 16);
            $$renderer2.push(`<span class="label svelte-147fkhm">`);
            push_element($$renderer2, "span", 220, 18);
            $$renderer2.push(`DBタイプ <span class="required svelte-147fkhm">`);
            push_element($$renderer2, "span", 220, 44);
            $$renderer2.push(`*</span>`);
            pop_element();
            $$renderer2.push(`</span>`);
            pop_element();
            $$renderer2.push(` <select name="dbType" class="input svelte-147fkhm">`);
            push_element($$renderer2, "select", 221, 18);
            $$renderer2.option({ value: "mysql", selected: editing.dbType === "mysql" }, ($$renderer3) => {
              push_element($$renderer3, "option", 222, 20);
              $$renderer3.push(`MySQL`);
              pop_element();
            });
            $$renderer2.option(
              {
                value: "postgresql",
                selected: editing.dbType === "postgresql"
              },
              ($$renderer3) => {
                push_element($$renderer3, "option", 223, 20);
                $$renderer3.push(`PostgreSQL`);
                pop_element();
              }
            );
            $$renderer2.option({ value: "sqlite", selected: editing.dbType === "sqlite" }, ($$renderer3) => {
              push_element($$renderer3, "option", 224, 20);
              $$renderer3.push(`SQLite`);
              pop_element();
            });
            $$renderer2.push(`</select>`);
            pop_element();
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(` `);
            if (editing.dbType !== "sqlite") {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<label class="field svelte-147fkhm">`);
              push_element($$renderer2, "label", 229, 18);
              $$renderer2.push(`<span class="label svelte-147fkhm">`);
              push_element($$renderer2, "span", 230, 20);
              $$renderer2.push(`ホスト</span>`);
              pop_element();
              $$renderer2.push(` <input name="host"${attr("value", editing.host ?? "")} class="input svelte-147fkhm"/>`);
              push_element($$renderer2, "input", 231, 20);
              pop_element();
              $$renderer2.push(`</label>`);
              pop_element();
              $$renderer2.push(` <label class="field svelte-147fkhm">`);
              push_element($$renderer2, "label", 234, 18);
              $$renderer2.push(`<span class="label svelte-147fkhm">`);
              push_element($$renderer2, "span", 235, 20);
              $$renderer2.push(`ポート</span>`);
              pop_element();
              $$renderer2.push(` <input name="port"${attr("value", editing.port ?? "")} type="number" class="input svelte-147fkhm"/>`);
              push_element($$renderer2, "input", 236, 20);
              pop_element();
              $$renderer2.push(`</label>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> <label class="field svelte-147fkhm">`);
            push_element($$renderer2, "label", 240, 16);
            $$renderer2.push(`<span class="label svelte-147fkhm">`);
            push_element($$renderer2, "span", 241, 18);
            $$renderer2.push(`${escape_html(editing.dbType === "sqlite" ? "ファイルパス" : "データベース名")} <span class="required svelte-147fkhm">`);
            push_element($$renderer2, "span", 241, 91);
            $$renderer2.push(`*</span>`);
            pop_element();
            $$renderer2.push(`</span>`);
            pop_element();
            $$renderer2.push(` <input name="database"${attr("value", editing.database)} required="" class="input svelte-147fkhm"/>`);
            push_element($$renderer2, "input", 242, 18);
            pop_element();
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(` `);
            if (editing.dbType !== "sqlite") {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<label class="field svelte-147fkhm">`);
              push_element($$renderer2, "label", 246, 18);
              $$renderer2.push(`<span class="label svelte-147fkhm">`);
              push_element($$renderer2, "span", 247, 20);
              $$renderer2.push(`ユーザー名</span>`);
              pop_element();
              $$renderer2.push(` <input name="username"${attr("value", editing.username ?? "")} class="input svelte-147fkhm"/>`);
              push_element($$renderer2, "input", 248, 20);
              pop_element();
              $$renderer2.push(`</label>`);
              pop_element();
              $$renderer2.push(` <label class="field svelte-147fkhm">`);
              push_element($$renderer2, "label", 251, 18);
              $$renderer2.push(`<span class="label svelte-147fkhm">`);
              push_element($$renderer2, "span", 252, 20);
              $$renderer2.push(`パスワード（変更する場合のみ入力）</span>`);
              pop_element();
              $$renderer2.push(` <input name="password" type="password" class="input svelte-147fkhm"/>`);
              push_element($$renderer2, "input", 253, 20);
              pop_element();
              $$renderer2.push(`</label>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> <label class="field svelte-147fkhm">`);
            push_element($$renderer2, "label", 257, 16);
            $$renderer2.push(`<span class="label svelte-147fkhm">`);
            push_element($$renderer2, "span", 258, 18);
            $$renderer2.push(`区分</span>`);
            pop_element();
            $$renderer2.push(` <input name="category"${attr("value", editing.category ?? "")} class="input svelte-147fkhm" placeholder="例: 生産・販売・人事"/>`);
            push_element($$renderer2, "input", 259, 18);
            pop_element();
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(` <label class="field field-full svelte-147fkhm">`);
            push_element($$renderer2, "label", 262, 16);
            $$renderer2.push(`<span class="label svelte-147fkhm">`);
            push_element($$renderer2, "span", 263, 18);
            $$renderer2.push(`説明</span>`);
            pop_element();
            $$renderer2.push(` <input name="description"${attr("value", editing.description ?? "")} class="input svelte-147fkhm"/>`);
            push_element($$renderer2, "input", 264, 18);
            pop_element();
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <div class="form-actions svelte-147fkhm">`);
            push_element($$renderer2, "div", 268, 14);
            $$renderer2.push(`<button type="submit" class="btn-primary svelte-147fkhm">`);
            push_element($$renderer2, "button", 269, 16);
            $$renderer2.push(`保存</button>`);
            pop_element();
            $$renderer2.push(` <button type="button" class="btn-ghost svelte-147fkhm">`);
            push_element($$renderer2, "button", 270, 16);
            $$renderer2.push(`キャンセル</button>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(`</form>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
            $$renderer2.push(`<div class="card conn-card svelte-147fkhm">`);
            push_element($$renderer2, "div", 277, 10);
            $$renderer2.push(`<div class="conn-header svelte-147fkhm">`);
            push_element($$renderer2, "div", 278, 12);
            $$renderer2.push(`<div class="conn-title-row svelte-147fkhm">`);
            push_element($$renderer2, "div", 279, 14);
            $$renderer2.push(`<span class="conn-name svelte-147fkhm">`);
            push_element($$renderer2, "span", 280, 16);
            $$renderer2.push(`${escape_html(conn.name)}</span>`);
            pop_element();
            $$renderer2.push(` <span${attr_class(`badge ${stringify(DB_TYPE_CLASSES[conn.dbType])}`, "svelte-147fkhm")}>`);
            push_element($$renderer2, "span", 281, 16);
            $$renderer2.push(`${escape_html(DB_TYPE_LABELS[conn.dbType])}</span>`);
            pop_element();
            $$renderer2.push(` `);
            if (conn.category) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<span class="badge badge-cat svelte-147fkhm">`);
              push_element($$renderer2, "span", 283, 18);
              $$renderer2.push(`${escape_html(conn.category)}</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
            $$renderer2.push(` <div class="conn-meta svelte-147fkhm">`);
            push_element($$renderer2, "div", 286, 14);
            if (conn.dbType !== "sqlite" && conn.host) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<span class="meta-item svelte-147fkhm">`);
              push_element($$renderer2, "span", 288, 18);
              $$renderer2.push(`🖥 ${escape_html(conn.host)}${escape_html(conn.port ? `:${conn.port}` : "")}</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> <span class="meta-item svelte-147fkhm">`);
            push_element($$renderer2, "span", 290, 16);
            $$renderer2.push(`🗄 ${escape_html(conn.database)}</span>`);
            pop_element();
            $$renderer2.push(` `);
            if (conn.username) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<span class="meta-item svelte-147fkhm">`);
              push_element($$renderer2, "span", 292, 18);
              $$renderer2.push(`👤 ${escape_html(conn.username)}</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
            $$renderer2.push(` `);
            if (conn.description) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<p class="conn-desc svelte-147fkhm">`);
              push_element($$renderer2, "p", 296, 16);
              $$renderer2.push(`${escape_html(conn.description)}</p>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
            $$renderer2.push(` <div class="conn-actions svelte-147fkhm">`);
            push_element($$renderer2, "div", 300, 12);
            $$renderer2.push(`<button class="btn-sm btn-outline svelte-147fkhm">`);
            push_element($$renderer2, "button", 301, 14);
            $$renderer2.push(`編集</button>`);
            pop_element();
            $$renderer2.push(` <button class="btn-sm btn-outline svelte-147fkhm"${attr("disabled", testing === conn.id, true)}>`);
            push_element($$renderer2, "button", 303, 14);
            $$renderer2.push(`${escape_html(testing === conn.id ? "⏳ テスト中…" : "接続テスト")}</button>`);
            pop_element();
            $$renderer2.push(` <form method="POST" action="?/delete" class="svelte-147fkhm">`);
            push_element($$renderer2, "form", 311, 14);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", conn.id)}/>`);
            push_element($$renderer2, "input", 312, 16);
            pop_element();
            $$renderer2.push(` <button type="submit" class="btn-sm btn-danger svelte-147fkhm">`);
            push_element($$renderer2, "button", 313, 16);
            $$renderer2.push(`削除</button>`);
            pop_element();
            $$renderer2.push(`</form>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` `);
            if (testResults[conn.id]) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<div${attr_class("test-result svelte-147fkhm", void 0, {
                "ok": testResults[conn.id].ok,
                "ng": !testResults[conn.id].ok
              })}>`);
              push_element($$renderer2, "div", 325, 14);
              $$renderer2.push(`${escape_html(testResults[conn.id].ok ? "✅" : "❌")} ${escape_html(testResults[conn.id].msg)}</div>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]--></div>`);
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
//# sourceMappingURL=_page.svelte-CivR_YMy.js.map
