import { at as ensure_array_like, an as escape_html, av as attr_class, az as attr_style, ay as stringify, au as attr, aA as bind_props } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/compliance/sla-dashboard/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      let selectedFormId = "";
      let responseMinutes = 60;
      let alertEmails = "";
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 11, 0);
      $$renderer2.push(`<a href="/compliance" class="back-link">`);
      push_element($$renderer2, "a", 12, 2);
      $$renderer2.push(`← 法令対応に戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="text-2xl font-bold mb-6">`);
      push_element($$renderer2, "h1", 13, 2);
      $$renderer2.push(`SLA設定・ダッシュボード</h1>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.withSla.length > 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">`);
        push_element($$renderer2, "div", 17, 4);
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(data.withSla);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let item = each_array[$$index];
          if (item.sla) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<div class="card bg-base-100 shadow">`);
            push_element($$renderer2, "div", 20, 10);
            $$renderer2.push(`<div class="card-body p-4">`);
            push_element($$renderer2, "div", 21, 12);
            $$renderer2.push(`<h3 class="font-bold text-sm truncate">`);
            push_element($$renderer2, "h3", 22, 14);
            $$renderer2.push(`${escape_html(item.title)}</h3>`);
            pop_element();
            $$renderer2.push(` <div class="flex items-center gap-3 mt-2">`);
            push_element($$renderer2, "div", 23, 14);
            $$renderer2.push(`<div${attr_class(`radial-progress ${item.sla.slaRate >= 90 ? "text-success" : item.sla.slaRate >= 70 ? "text-warning" : "text-error"}`)}${attr_style(`--value:${stringify(item.sla.slaRate)}; --size:3.5rem; --thickness:4px`)}>`);
            push_element($$renderer2, "div", 24, 16);
            $$renderer2.push(`<span class="text-xs">`);
            push_element($$renderer2, "span", 26, 18);
            $$renderer2.push(`${escape_html(item.sla.slaRate)}%</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <div class="text-sm">`);
            push_element($$renderer2, "div", 28, 16);
            $$renderer2.push(`<p>`);
            push_element($$renderer2, "p", 29, 18);
            $$renderer2.push(`未対応: <strong>`);
            push_element($$renderer2, "strong", 29, 26);
            $$renderer2.push(`${escape_html(item.sla.pending)}件</strong>`);
            pop_element();
            $$renderer2.push(`</p>`);
            pop_element();
            $$renderer2.push(` <p class="text-error">`);
            push_element($$renderer2, "p", 30, 18);
            $$renderer2.push(`SLA超過: <strong>`);
            push_element($$renderer2, "strong", 30, 47);
            $$renderer2.push(`${escape_html(item.sla.violated)}件</strong>`);
            pop_element();
            $$renderer2.push(`</p>`);
            pop_element();
            $$renderer2.push(` <p class="text-gray-400">`);
            push_element($$renderer2, "p", 31, 18);
            $$renderer2.push(`制限: ${escape_html(item.sla.sla.responseMinutes)}分</p>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="alert mb-6">`);
        push_element($$renderer2, "div", 40, 4);
        $$renderer2.push(`SLAが設定されているフォームはありません</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> <div class="grid grid-cols-1 md:grid-cols-2 gap-6">`);
      push_element($$renderer2, "div", 43, 2);
      $$renderer2.push(`<div class="card bg-base-100 shadow">`);
      push_element($$renderer2, "div", 45, 4);
      $$renderer2.push(`<div class="card-body">`);
      push_element($$renderer2, "div", 46, 6);
      $$renderer2.push(`<h2 class="card-title text-base">`);
      push_element($$renderer2, "h2", 47, 8);
      $$renderer2.push(`SLA設定を追加/更新</h2>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/saveSla">`);
      push_element($$renderer2, "form", 48, 8);
      $$renderer2.push(`<div class="form-control mb-2">`);
      push_element($$renderer2, "div", 49, 10);
      $$renderer2.push(`<label class="label label-text text-xs">`);
      push_element($$renderer2, "label", 50, 12);
      $$renderer2.push(`対象フォーム</label>`);
      pop_element();
      $$renderer2.push(` `);
      $$renderer2.select(
        {
          name: "formId",
          value: selectedFormId,
          class: "select select-bordered select-sm",
          required: true
        },
        ($$renderer3) => {
          $$renderer3.option({ value: "" }, ($$renderer4) => {
            push_element($$renderer4, "option", 52, 14);
            $$renderer4.push(`フォームを選択`);
            pop_element();
          });
          $$renderer3.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(data.forms);
          for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
            let f = each_array_1[$$index_1];
            $$renderer3.option({ value: f.id }, ($$renderer4) => {
              push_element($$renderer4, "option", 54, 16);
              $$renderer4.push(`${escape_html(f.title)}`);
              pop_element();
            });
          }
          $$renderer3.push(`<!--]-->`);
        }
      );
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="form-control mb-2">`);
      push_element($$renderer2, "div", 58, 10);
      $$renderer2.push(`<label class="label label-text text-xs">`);
      push_element($$renderer2, "label", 59, 12);
      $$renderer2.push(`対応期限（分）</label>`);
      pop_element();
      $$renderer2.push(` <input name="responseMinutes" type="number"${attr("value", responseMinutes)} min="1" class="input input-bordered input-sm"/>`);
      push_element($$renderer2, "input", 60, 12);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="form-control mb-3">`);
      push_element($$renderer2, "div", 63, 10);
      $$renderer2.push(`<label class="label label-text text-xs">`);
      push_element($$renderer2, "label", 64, 12);
      $$renderer2.push(`アラート通知先メール（カンマ区切り）</label>`);
      pop_element();
      $$renderer2.push(` <input name="alertEmails"${attr("value", alertEmails)} placeholder="admin@example.com" class="input input-bordered input-sm"/>`);
      push_element($$renderer2, "input", 65, 12);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn btn-primary btn-sm">`);
      push_element($$renderer2, "button", 68, 10);
      $$renderer2.push(`保存</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow">`);
      push_element($$renderer2, "div", 74, 4);
      $$renderer2.push(`<div class="card-body">`);
      push_element($$renderer2, "div", 75, 6);
      $$renderer2.push(`<h2 class="card-title text-base">`);
      push_element($$renderer2, "h2", 76, 8);
      $$renderer2.push(`SLA違反チェック</h2>`);
      pop_element();
      $$renderer2.push(` <p class="text-sm text-gray-500 mb-4">`);
      push_element($$renderer2, "p", 77, 8);
      $$renderer2.push(`全フォームのSLA超過を検知してアラートメールを送信します。</p>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <form method="POST" action="?/checkViolations">`);
      push_element($$renderer2, "form", 81, 8);
      $$renderer2.push(`<button type="submit" class="btn btn-warning btn-sm">`);
      push_element($$renderer2, "button", 88, 10);
      $$renderer2.push(`今すぐチェック</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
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
//# sourceMappingURL=_page.svelte-CIB7GH1_.js.map
