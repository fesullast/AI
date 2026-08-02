import { an as escape_html, at as ensure_array_like, au as attr, av as attr_class, az as attr_style } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/conversions/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let editing = null;
      let editName = "";
      let editDesc = "";
      let editMappings = [];
      $$renderer2.push(`<div class="page svelte-18qc92v">`);
      push_element($$renderer2, "div", 51, 0);
      $$renderer2.push(`<a href="/data-management" class="back-link">`);
      push_element($$renderer2, "a", 52, 2);
      $$renderer2.push(`← データ管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <header class="page-header svelte-18qc92v">`);
      push_element($$renderer2, "header", 53, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 54, 4);
      $$renderer2.push(`<h1 class="page-title svelte-18qc92v">`);
      push_element($$renderer2, "h1", 55, 6);
      $$renderer2.push(`🔄 変換管理</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-desc svelte-18qc92v">`);
      push_element($$renderer2, "p", 56, 6);
      $$renderer2.push(`入力値 → 表示値の変換ルールです。システム区分はコード定義、ユーザー区分はここで管理します。</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button class="btn btn-primary svelte-18qc92v">`);
      push_element($$renderer2, "button", 58, 4);
      $$renderer2.push(`＋ 新規作成</button>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` `);
      if (
        // action 成功後にリセット
        form?.error
      ) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert alert-error svelte-18qc92v" style="margin-bottom:1rem">`);
        push_element($$renderer2, "div", 62, 4);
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
      if (data.sets.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="empty-state svelte-18qc92v">`);
        push_element($$renderer2, "div", 101, 4);
        $$renderer2.push(`変換区分がありません。「新規作成」から追加してください。</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="sets-list svelte-18qc92v">`);
        push_element($$renderer2, "div", 103, 4);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(data.sets);
        for (let $$index_3 = 0, $$length = each_array_1.length; $$index_3 < $$length; $$index_3++) {
          let s = each_array_1[$$index_3];
          if (editing?.id === s.id) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<div class="card editor-card svelte-18qc92v">`);
            push_element($$renderer2, "div", 107, 10);
            $$renderer2.push(`<h2 class="editor-title svelte-18qc92v">`);
            push_element($$renderer2, "h2", 108, 12);
            $$renderer2.push(`編集: ${escape_html(s.name)}</h2>`);
            pop_element();
            $$renderer2.push(` <form method="POST" action="?/update">`);
            push_element($$renderer2, "form", 109, 12);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", s.id)}/>`);
            push_element($$renderer2, "input", 110, 14);
            pop_element();
            $$renderer2.push(` <input type="hidden" name="mappings"${attr("value", JSON.stringify(editMappings.filter((m) => m.from || m.to)))}/>`);
            push_element($$renderer2, "input", 111, 14);
            pop_element();
            $$renderer2.push(` <div class="field-row svelte-18qc92v">`);
            push_element($$renderer2, "div", 112, 14);
            $$renderer2.push(`<label class="flabel svelte-18qc92v">`);
            push_element($$renderer2, "label", 113, 16);
            $$renderer2.push(`区分名 <span class="req svelte-18qc92v">`);
            push_element($$renderer2, "span", 113, 42);
            $$renderer2.push(`*</span>`);
            pop_element();
            $$renderer2.push(` <input class="input svelte-18qc92v" type="text" name="name"${attr("value", editName)} required=""/>`);
            push_element($$renderer2, "input", 114, 18);
            pop_element();
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(` <label class="flabel svelte-18qc92v">`);
            push_element($$renderer2, "label", 116, 16);
            $$renderer2.push(`説明 <input class="input svelte-18qc92v" type="text" name="description"${attr("value", editDesc)}/>`);
            push_element($$renderer2, "input", 117, 18);
            pop_element();
            $$renderer2.push(`</label>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <p class="sub-label svelte-18qc92v">`);
            push_element($$renderer2, "p", 120, 14);
            $$renderer2.push(`変換ルール（変換前 → 変換後）</p>`);
            pop_element();
            $$renderer2.push(` <div class="mapping-list svelte-18qc92v">`);
            push_element($$renderer2, "div", 121, 14);
            $$renderer2.push(`<!--[-->`);
            const each_array_2 = ensure_array_like(editMappings);
            for (let i = 0, $$length2 = each_array_2.length; i < $$length2; i++) {
              let m = each_array_2[i];
              $$renderer2.push(`<div class="mapping-row svelte-18qc92v">`);
              push_element($$renderer2, "div", 123, 18);
              $$renderer2.push(`<input class="input mapping-input svelte-18qc92v" type="text" placeholder="変換前"${attr("value", m.from)}/>`);
              push_element($$renderer2, "input", 124, 20);
              pop_element();
              $$renderer2.push(` <span class="arrow svelte-18qc92v">`);
              push_element($$renderer2, "span", 125, 20);
              $$renderer2.push(`→</span>`);
              pop_element();
              $$renderer2.push(` <input class="input mapping-input svelte-18qc92v" type="text" placeholder="変換後"${attr("value", m.to)}/>`);
              push_element($$renderer2, "input", 126, 20);
              pop_element();
              $$renderer2.push(` <button type="button" class="icon-btn del svelte-18qc92v" title="削除">`);
              push_element($$renderer2, "button", 127, 20);
              $$renderer2.push(`✕</button>`);
              pop_element();
              $$renderer2.push(`</div>`);
              pop_element();
            }
            $$renderer2.push(`<!--]--> <button type="button" class="btn-add-row svelte-18qc92v">`);
            push_element($$renderer2, "button", 130, 16);
            $$renderer2.push(`＋ 行を追加</button>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <div class="form-actions svelte-18qc92v">`);
            push_element($$renderer2, "div", 132, 14);
            $$renderer2.push(`<button type="submit" class="btn btn-primary btn-sm svelte-18qc92v">`);
            push_element($$renderer2, "button", 133, 16);
            $$renderer2.push(`保存</button>`);
            pop_element();
            $$renderer2.push(` <button type="button" class="btn btn-sm svelte-18qc92v">`);
            push_element($$renderer2, "button", 134, 16);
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
            $$renderer2.push(`<div${attr_class("card set-card svelte-18qc92v", void 0, { "is-system": s.isSystem, "is-user": !s.isSystem })}>`);
            push_element($$renderer2, "div", 140, 10);
            $$renderer2.push(`<div class="set-header svelte-18qc92v">`);
            push_element($$renderer2, "div", 141, 12);
            $$renderer2.push(`<div class="set-info svelte-18qc92v">`);
            push_element($$renderer2, "div", 142, 14);
            $$renderer2.push(`<span class="set-name svelte-18qc92v">`);
            push_element($$renderer2, "span", 143, 16);
            $$renderer2.push(`${escape_html(s.name)}</span>`);
            pop_element();
            $$renderer2.push(` `);
            if (s.isSystem) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<span class="badge badge-system svelte-18qc92v">`);
              push_element($$renderer2, "span", 145, 18);
              $$renderer2.push(`システム</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
              $$renderer2.push(`<span class="badge badge-user svelte-18qc92v">`);
              push_element($$renderer2, "span", 147, 18);
              $$renderer2.push(`ユーザー</span>`);
              pop_element();
            }
            $$renderer2.push(`<!--]--> `);
            if (s.description) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<span class="set-desc svelte-18qc92v">`);
              push_element($$renderer2, "span", 149, 35);
              $$renderer2.push(`${escape_html(s.description)}</span>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--> <span class="set-count svelte-18qc92v">`);
            push_element($$renderer2, "span", 150, 16);
            $$renderer2.push(`${escape_html(s.mappings?.length ?? 0)} 件</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` `);
            if (!s.isSystem) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<div class="set-actions svelte-18qc92v">`);
              push_element($$renderer2, "div", 153, 16);
              $$renderer2.push(`<button class="btn btn-sm svelte-18qc92v">`);
              push_element($$renderer2, "button", 154, 18);
              $$renderer2.push(`編集</button>`);
              pop_element();
              $$renderer2.push(` <form method="POST" action="?/delete"${attr_style("", { display: "inline" })}>`);
              push_element($$renderer2, "form", 155, 18);
              $$renderer2.push(`<input type="hidden" name="id"${attr("value", s.id)}/>`);
              push_element($$renderer2, "input", 156, 20);
              pop_element();
              $$renderer2.push(` <button type="submit" class="btn btn-sm btn-danger svelte-18qc92v">`);
              push_element($$renderer2, "button", 157, 20);
              $$renderer2.push(`削除</button>`);
              pop_element();
              $$renderer2.push(`</form>`);
              pop_element();
              $$renderer2.push(`</div>`);
              pop_element();
            } else {
              $$renderer2.push("<!--[-1-->");
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
            $$renderer2.push(` `);
            if (s.mappings?.length) {
              $$renderer2.push("<!--[0-->");
              $$renderer2.push(`<div class="mappings-preview svelte-18qc92v">`);
              push_element($$renderer2, "div", 166, 14);
              $$renderer2.push(`<!--[-->`);
              const each_array_3 = ensure_array_like(s.mappings);
              for (let $$index_2 = 0, $$length2 = each_array_3.length; $$index_2 < $$length2; $$index_2++) {
                let m = each_array_3[$$index_2];
                $$renderer2.push(`<span class="mapping-chip svelte-18qc92v">`);
                push_element($$renderer2, "span", 168, 18);
                $$renderer2.push(`${escape_html(m.from)} → ${escape_html(m.to)}</span>`);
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
//# sourceMappingURL=_page.svelte-DPCmc-OO.js.map
