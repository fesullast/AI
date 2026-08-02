import { au as attr, ay as stringify, an as escape_html, at as ensure_array_like, az as attr_style, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/pre-publish-checklist/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let checklist = data.checklist.map((c) => ({ ...c }));
      const allChecked = derived(() => checklist.every((c) => c.checked));
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 15, 0);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.form.id)}`)} class="back-link">`);
      push_element($$renderer2, "a", 16, 2);
      $$renderer2.push(`← フォームに戻る</a>`);
      pop_element();
      $$renderer2.push(` <div class="page-header">`);
      push_element($$renderer2, "div", 17, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 18, 4);
      $$renderer2.push(`<h1 class="page-title">`);
      push_element($$renderer2, "h1", 19, 6);
      $$renderer2.push(`公開前チェックリスト</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle">`);
      push_element($$renderer2, "p", 20, 6);
      $$renderer2.push(`${escape_html(data.form.title)}</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert alert-error" style="margin-bottom:1rem;">`);
        push_element($$renderer2, "div", 25, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (form?.success) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert alert-success" style="margin-bottom:1rem;">`);
        push_element($$renderer2, "div", 28, 4);
        $$renderer2.push(`チェック内容を保存しました</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="card" style="padding:1.5rem; margin-bottom:1.5rem;">`);
      push_element($$renderer2, "div", 31, 2);
      $$renderer2.push(`<form method="POST" action="?/save">`);
      push_element($$renderer2, "form", 32, 4);
      $$renderer2.push(`<p class="section-label" style="margin-bottom:1rem;">`);
      push_element($$renderer2, "p", 33, 6);
      $$renderer2.push(`公開前に以下の項目を確認してチェックを入れてください</p>`);
      pop_element();
      $$renderer2.push(` <div style="display:flex; flex-direction:column; gap:0.75rem; margin-bottom:1.5rem;">`);
      push_element($$renderer2, "div", 34, 6);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(checklist);
      for (let i = 0, $$length = each_array.length; i < $$length; i++) {
        let item = each_array[i];
        $$renderer2.push(`<label${attr_style(`display:flex; align-items:center; gap:0.75rem; cursor:pointer; padding:0.75rem; border:1px solid var(--border); border-radius:var(--radius-md); background:${item.checked ? "var(--success-bg)" : "var(--surface)"}; transition:background 0.15s;`)}>`);
        push_element($$renderer2, "label", 36, 10);
        $$renderer2.push(`<input type="checkbox"${attr("name", `check_${stringify(item.id)}`)}${attr("checked", checklist[i].checked, true)} style="width:18px; height:18px; cursor:pointer; accent-color:var(--success);"/>`);
        push_element($$renderer2, "input", 37, 12);
        pop_element();
        $$renderer2.push(` <span${attr_style(`font-size:0.9rem; color:${item.checked ? "var(--success)" : "var(--text-primary)"}; font-weight:${item.checked ? "600" : "400"};`)}>`);
        push_element($$renderer2, "span", 43, 12);
        $$renderer2.push(`${escape_html(item.label)}</span>`);
        pop_element();
        $$renderer2.push(` `);
        if (item.checked) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<span style="margin-left:auto; color:var(--success); font-size:1.1rem;">`);
          push_element($$renderer2, "span", 47, 14);
          $$renderer2.push(`✓</span>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></label>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn">`);
      push_element($$renderer2, "button", 52, 6);
      $$renderer2.push(`チェック状態を保存</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card" style="padding:1.5rem;">`);
      push_element($$renderer2, "div", 56, 2);
      $$renderer2.push(`<p style="font-size:0.875rem; color:var(--text-secondary); margin-bottom:1rem;">`);
      push_element($$renderer2, "p", 57, 4);
      $$renderer2.push(`すべての項目にチェックを入れると公開ボタンが有効になります（${escape_html(checklist.filter((c) => c.checked).length)}/${escape_html(checklist.length)} 完了）</p>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/publish">`);
      push_element($$renderer2, "form", 60, 4);
      $$renderer2.push(`<button type="submit" class="btn btn-primary"${attr("disabled", !allChecked(), true)}>`);
      push_element($$renderer2, "button", 61, 6);
      $$renderer2.push(`${escape_html(allChecked() ? "フォームを公開する" : `残り ${checklist.filter((c) => !c.checked).length} 項目 — 公開不可`)}</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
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
//# sourceMappingURL=_page.svelte-6-aJ-Y6T.js.map
