import { an as escape_html, au as attr, ay as stringify, at as ensure_array_like, av as attr_class } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/deprecate/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let step = data.deprecated ? 3 : 1;
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 14, 0);
      $$renderer2.push(`<div class="page-header">`);
      push_element($$renderer2, "div", 15, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 16, 4);
      $$renderer2.push(`<h1 class="page-title">`);
      push_element($$renderer2, "h1", 17, 6);
      $$renderer2.push(`廃止・移行ウィザード</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle">`);
      push_element($$renderer2, "p", 18, 6);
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
        push_element($$renderer2, "div", 23, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.deprecated) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="card" style="padding:1.5rem; margin-bottom:1.5rem;">`);
        push_element($$renderer2, "div", 28, 4);
        $$renderer2.push(`<div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:1rem;">`);
        push_element($$renderer2, "div", 29, 6);
        $$renderer2.push(`<span style="font-size:1.5rem;">`);
        push_element($$renderer2, "span", 30, 8);
        $$renderer2.push(`⚠️</span>`);
        pop_element();
        $$renderer2.push(` <div>`);
        push_element($$renderer2, "div", 31, 8);
        $$renderer2.push(`<p style="margin:0; font-weight:600; color:var(--danger);">`);
        push_element($$renderer2, "p", 32, 10);
        $$renderer2.push(`このフォームは廃止済みです</p>`);
        pop_element();
        $$renderer2.push(` <p style="margin:0.25rem 0 0; font-size:0.875rem; color:var(--text-secondary);">`);
        push_element($$renderer2, "p", 33, 10);
        $$renderer2.push(`${escape_html(data.deprecatedMessage)}</p>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` `);
        if (data.successorFormId) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p style="font-size:0.875rem; color:var(--text-secondary);">`);
          push_element($$renderer2, "p", 37, 8);
          $$renderer2.push(`移行先フォームID: <strong>`);
          push_element($$renderer2, "strong", 38, 21);
          $$renderer2.push(`${escape_html(data.successorFormId)}</strong>`);
          pop_element();
          $$renderer2.push(` <a${attr("href", `/forms/${stringify(data.successorFormId)}`)} class="btn btn-sm btn-ghost" style="margin-left:0.5rem;">`);
          push_element($$renderer2, "a", 39, 10);
          $$renderer2.push(`移行先を開く</a>`);
          pop_element();
          $$renderer2.push(`</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <form method="POST" action="?/restore" style="margin-top:1rem;">`);
        push_element($$renderer2, "form", 42, 6);
        $$renderer2.push(`<button type="submit" class="btn">`);
        push_element($$renderer2, "button", 43, 8);
        $$renderer2.push(`廃止を取り消して再公開可能にする</button>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div style="display:flex; gap:0.5rem; margin-bottom:1.5rem; font-size:0.82rem;">`);
        push_element($$renderer2, "div", 48, 4);
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like([1, 2, 3]);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let s = each_array[$$index];
          $$renderer2.push(`<button${attr_class("btn btn-sm", void 0, { "btn-primary": step === s })}>`);
          push_element($$renderer2, "button", 50, 8);
          $$renderer2.push(`Step ${escape_html(s)}</button>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(` `);
        if (step === 1) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="card" style="padding:1.5rem;">`);
          push_element($$renderer2, "div", 61, 6);
          $$renderer2.push(`<h2 style="margin:0 0 1rem; font-size:1rem; font-weight:600;">`);
          push_element($$renderer2, "h2", 62, 8);
          $$renderer2.push(`Step 1 — 影響範囲の確認</h2>`);
          pop_element();
          $$renderer2.push(` <p style="font-size:0.875rem; color:var(--text-secondary); margin-bottom:1rem;">`);
          push_element($$renderer2, "p", 63, 8);
          $$renderer2.push(`フォームを廃止する前に以下を確認してください。</p>`);
          pop_element();
          $$renderer2.push(` <ul style="font-size:0.875rem; color:var(--text-secondary); padding-left:1.25rem; line-height:1.8;">`);
          push_element($$renderer2, "ul", 64, 8);
          $$renderer2.push(`<li>`);
          push_element($$renderer2, "li", 65, 10);
          $$renderer2.push(`このフォームの回答データはアーカイブされます</li>`);
          pop_element();
          $$renderer2.push(` <li>`);
          push_element($$renderer2, "li", 66, 10);
          $$renderer2.push(`既存の埋め込みコードやリンクは無効になります</li>`);
          pop_element();
          $$renderer2.push(` <li>`);
          push_element($$renderer2, "li", 67, 10);
          $$renderer2.push(`受付中の回答は以後受け付けられなくなります</li>`);
          pop_element();
          $$renderer2.push(` <li>`);
          push_element($$renderer2, "li", 68, 10);
          $$renderer2.push(`廃止後も管理画面から回答データは参照できます</li>`);
          pop_element();
          $$renderer2.push(`</ul>`);
          pop_element();
          $$renderer2.push(` <button class="btn btn-primary" style="margin-top:1rem;">`);
          push_element($$renderer2, "button", 70, 8);
          $$renderer2.push(`次へ →</button>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else if (step === 2) {
          $$renderer2.push("<!--[1-->");
          $$renderer2.push(`<div class="card" style="padding:1.5rem;">`);
          push_element($$renderer2, "div", 75, 6);
          $$renderer2.push(`<h2 style="margin:0 0 1rem; font-size:1rem; font-weight:600;">`);
          push_element($$renderer2, "h2", 76, 8);
          $$renderer2.push(`Step 2 — 移行先の設定</h2>`);
          pop_element();
          $$renderer2.push(` <form method="POST" action="?/deprecate" style="display:flex; flex-direction:column; gap:0.875rem;">`);
          push_element($$renderer2, "form", 77, 8);
          $$renderer2.push(`<div>`);
          push_element($$renderer2, "div", 78, 10);
          $$renderer2.push(`<label style="display:block; font-size:0.8rem; font-weight:500; color:var(--text-secondary); margin-bottom:0.3rem;">`);
          push_element($$renderer2, "label", 79, 12);
          $$renderer2.push(`移行先フォーム（任意）</label>`);
          pop_element();
          $$renderer2.push(` <select name="successorFormId" class="select" style="width:100%;">`);
          push_element($$renderer2, "select", 82, 12);
          $$renderer2.option({ value: "" }, ($$renderer3) => {
            push_element($$renderer3, "option", 83, 14);
            $$renderer3.push(`移行先なし（廃止のみ）`);
            pop_element();
          });
          $$renderer2.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(data.otherForms);
          for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
            let f = each_array_1[$$index_1];
            $$renderer2.option({ value: f.id }, ($$renderer3) => {
              push_element($$renderer3, "option", 85, 16);
              $$renderer3.push(`${escape_html(f.title)} (ID: ${escape_html(f.id)})`);
              pop_element();
            });
          }
          $$renderer2.push(`<!--]--></select>`);
          pop_element();
          $$renderer2.push(` <p style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;">`);
          push_element($$renderer2, "p", 88, 12);
          $$renderer2.push(`選択すると回答者を新フォームへ誘導します</p>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <div>`);
          push_element($$renderer2, "div", 90, 10);
          $$renderer2.push(`<label style="display:block; font-size:0.8rem; font-weight:500; color:var(--text-secondary); margin-bottom:0.3rem;">`);
          push_element($$renderer2, "label", 91, 12);
          $$renderer2.push(`廃止メッセージ</label>`);
          pop_element();
          $$renderer2.push(` <textarea name="deprecatedMessage" rows="3" class="input" style="width:100%; resize:vertical;" placeholder="このフォームは廃止されました。新しいフォームをご利用ください。">`);
          push_element($$renderer2, "textarea", 94, 12);
          const $$body = escape_html(data.deprecatedMessage);
          if ($$body) {
            $$renderer2.push(`${$$body}`);
          }
          $$renderer2.push(`</textarea>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <div style="display:flex; gap:0.5rem;">`);
          push_element($$renderer2, "div", 103, 10);
          $$renderer2.push(`<button type="button" class="btn">`);
          push_element($$renderer2, "button", 104, 12);
          $$renderer2.push(`← 戻る</button>`);
          pop_element();
          $$renderer2.push(` <button type="submit" class="btn btn-danger">`);
          push_element($$renderer2, "button", 105, 12);
          $$renderer2.push(`フォームを廃止する</button>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<div class="card" style="padding:1.5rem; text-align:center;">`);
          push_element($$renderer2, "div", 110, 6);
          $$renderer2.push(`<div style="font-size:3rem; margin-bottom:1rem;">`);
          push_element($$renderer2, "div", 111, 8);
          $$renderer2.push(`✓</div>`);
          pop_element();
          $$renderer2.push(` <h2 style="margin:0 0 0.5rem; font-size:1.125rem; font-weight:600;">`);
          push_element($$renderer2, "h2", 112, 8);
          $$renderer2.push(`廃止が完了しました</h2>`);
          pop_element();
          $$renderer2.push(` <p style="font-size:0.875rem; color:var(--text-secondary); margin-bottom:1.5rem;">`);
          push_element($$renderer2, "p", 113, 8);
          $$renderer2.push(`フォームは廃止済み状態になりました。回答データは引き続き管理画面で参照できます。</p>`);
          pop_element();
          $$renderer2.push(` <a${attr("href", `/forms/${stringify(data.form.id)}`)} class="btn btn-primary">`);
          push_element($$renderer2, "a", 116, 8);
          $$renderer2.push(`フォーム管理に戻る</a>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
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
//# sourceMappingURL=_page.svelte-BeGSzk7h.js.map
