import { an as escape_html, at as ensure_array_like, au as attr } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/api-keys/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      const AVAILABLE_SCOPES = [
        { value: "forms:read", label: "フォーム 読み取り" },
        { value: "forms:write", label: "フォーム 書き込み" },
        { value: "entries:read", label: "回答データ 読み取り" },
        { value: "admin.*", label: "全スコープ（管理者）" }
      ];
      function formatDate(dt) {
        if (!dt) return "未使用";
        return new Date(dt).toLocaleString("ja-JP");
      }
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 51, 0);
      $$renderer2.push(`<a href="/settings" class="back-link">`);
      push_element($$renderer2, "a", 52, 2);
      $$renderer2.push(`← システム設定に戻る</a>`);
      pop_element();
      $$renderer2.push(` <div class="page-header">`);
      push_element($$renderer2, "div", 53, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 54, 4);
      $$renderer2.push(`<h1 class="page-title">`);
      push_element($$renderer2, "h1", 55, 6);
      $$renderer2.push(`APIキー管理</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle">`);
      push_element($$renderer2, "p", 56, 6);
      $$renderer2.push(`外部システム連携用の API キーを発行・管理します。</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card create-card svelte-9me3vh">`);
      push_element($$renderer2, "div", 61, 2);
      $$renderer2.push(`<h2 class="section-title svelte-9me3vh">`);
      push_element($$renderer2, "h2", 62, 4);
      $$renderer2.push(`新規キー発行</h2>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/create">`);
      push_element($$renderer2, "form", 63, 4);
      if (form && "error" in form && form.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="alert alert-error">`);
        push_element($$renderer2, "p", 65, 8);
        $$renderer2.push(`${escape_html(form.error)}</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="form-row svelte-9me3vh">`);
      push_element($$renderer2, "div", 68, 6);
      $$renderer2.push(`<label class="form-label svelte-9me3vh" for="key-name">`);
      push_element($$renderer2, "label", 69, 8);
      $$renderer2.push(`キー名 <span class="required svelte-9me3vh">`);
      push_element($$renderer2, "span", 69, 53);
      $$renderer2.push(`*</span>`);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <input id="key-name" name="name" type="text" class="input svelte-9me3vh" placeholder="例: 外部連携システムA" required=""/>`);
      push_element($$renderer2, "input", 70, 8);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="form-row svelte-9me3vh">`);
      push_element($$renderer2, "div", 80, 6);
      $$renderer2.push(`<span class="form-label svelte-9me3vh">`);
      push_element($$renderer2, "span", 81, 8);
      $$renderer2.push(`スコープ <span class="required svelte-9me3vh">`);
      push_element($$renderer2, "span", 81, 38);
      $$renderer2.push(`*</span>`);
      pop_element();
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` <div class="scopes-grid svelte-9me3vh">`);
      push_element($$renderer2, "div", 82, 8);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(AVAILABLE_SCOPES);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let scope = each_array[$$index];
        $$renderer2.push(`<label class="scope-check svelte-9me3vh">`);
        push_element($$renderer2, "label", 84, 12);
        $$renderer2.push(`<input type="checkbox" name="scopes"${attr("value", scope.value)}/>`);
        push_element($$renderer2, "input", 85, 14);
        pop_element();
        $$renderer2.push(` <span>`);
        push_element($$renderer2, "span", 86, 14);
        $$renderer2.push(`${escape_html(scope.label)}</span>`);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn btn-primary">`);
      push_element($$renderer2, "button", 92, 6);
      $$renderer2.push(`キーを発行する</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card table-card svelte-9me3vh">`);
      push_element($$renderer2, "div", 97, 2);
      $$renderer2.push(`<h2 class="section-title svelte-9me3vh">`);
      push_element($$renderer2, "h2", 98, 4);
      $$renderer2.push(`発行済みキー</h2>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.keys.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="empty-state">`);
        push_element($$renderer2, "div", 101, 6);
        $$renderer2.push(`APIキーが登録されていません。</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="table-wrap">`);
        push_element($$renderer2, "div", 103, 6);
        $$renderer2.push(`<table class="data-table">`);
        push_element($$renderer2, "table", 104, 8);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 105, 10);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 106, 12);
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 107, 14);
        $$renderer2.push(`キー名</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 108, 14);
        $$renderer2.push(`スコープ</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 109, 14);
        $$renderer2.push(`最終使用</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 110, 14);
        $$renderer2.push(`作成日時</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 111, 14);
        $$renderer2.push(`</th>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 114, 10);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(data.keys);
        for (let $$index_2 = 0, $$length = each_array_1.length; $$index_2 < $$length; $$index_2++) {
          let key = each_array_1[$$index_2];
          $$renderer2.push(`<tr>`);
          push_element($$renderer2, "tr", 116, 14);
          $$renderer2.push(`<td class="key-name svelte-9me3vh">`);
          push_element($$renderer2, "td", 117, 16);
          $$renderer2.push(`${escape_html(key.name)}</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 118, 16);
          $$renderer2.push(`<div class="scope-badges svelte-9me3vh">`);
          push_element($$renderer2, "div", 119, 18);
          $$renderer2.push(`<!--[-->`);
          const each_array_2 = ensure_array_like(key.scopes);
          for (let $$index_1 = 0, $$length2 = each_array_2.length; $$index_1 < $$length2; $$index_1++) {
            let scope = each_array_2[$$index_1];
            $$renderer2.push(`<span class="badge badge-blue">`);
            push_element($$renderer2, "span", 121, 22);
            $$renderer2.push(`${escape_html(scope)}</span>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<td class="date-cell svelte-9me3vh">`);
          push_element($$renderer2, "td", 125, 16);
          $$renderer2.push(`${escape_html(formatDate(key.lastUsedAt))}</td>`);
          pop_element();
          $$renderer2.push(`<td class="date-cell svelte-9me3vh">`);
          push_element($$renderer2, "td", 126, 16);
          $$renderer2.push(`${escape_html(formatDate(key.createdAt))}</td>`);
          pop_element();
          $$renderer2.push(`<td class="action-cell svelte-9me3vh">`);
          push_element($$renderer2, "td", 127, 16);
          $$renderer2.push(`<form method="POST" action="?/delete">`);
          push_element($$renderer2, "form", 128, 18);
          $$renderer2.push(`<input type="hidden" name="id"${attr("value", key.id)}/>`);
          push_element($$renderer2, "input", 129, 20);
          pop_element();
          $$renderer2.push(` <button type="submit" class="btn btn-danger btn-sm">`);
          push_element($$renderer2, "button", 130, 20);
          $$renderer2.push(`削除</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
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
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-B4FUacaM.js.map
