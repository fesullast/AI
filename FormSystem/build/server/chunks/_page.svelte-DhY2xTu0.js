import { aC as head, au as attr, ay as stringify, an as escape_html, at as ensure_array_like, av as attr_class } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/entries/[entryId]/receipt/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      function displayValue(fieldName) {
        const v = data.entry.dataJson[fieldName];
        if (v === void 0 || v === null || v === "") return "（未入力）";
        if (Array.isArray(v)) return v.length > 0 ? v.join("、") : "（未選択）";
        return String(v);
      }
      const submittedAt = data.entry.submittedAt.slice(0, 16).replace("T", " ");
      head("udr9vz", $$renderer2, ($$renderer3) => {
        $$renderer3.title(($$renderer4) => {
          $$renderer4.push(`<title>受付票 — ${escape_html(data.entry.form.title)} 受付番号 ${escape_html(data.entry.id)}</title>`);
        });
      });
      $$renderer2.push(`<div class="receipt-page svelte-udr9vz">`);
      push_element($$renderer2, "div", 24, 0);
      $$renderer2.push(`<div class="no-print controls svelte-udr9vz">`);
      push_element($$renderer2, "div", 26, 2);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.entry.formId)}/entries/${stringify(data.entry.id)}`)} class="back-link svelte-udr9vz">`);
      push_element($$renderer2, "a", 27, 4);
      $$renderer2.push(`← 詳細に戻る</a>`);
      pop_element();
      $$renderer2.push(` <button class="btn-print svelte-udr9vz">`);
      push_element($$renderer2, "button", 28, 4);
      $$renderer2.push(`印刷する</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="receipt svelte-udr9vz">`);
      push_element($$renderer2, "div", 31, 2);
      $$renderer2.push(`<header class="receipt-header svelte-udr9vz">`);
      push_element($$renderer2, "header", 33, 4);
      $$renderer2.push(`<h1 class="receipt-title svelte-udr9vz">`);
      push_element($$renderer2, "h1", 34, 6);
      $$renderer2.push(`${escape_html(data.entry.form.title)}</h1>`);
      pop_element();
      $$renderer2.push(` <div class="receipt-meta svelte-udr9vz">`);
      push_element($$renderer2, "div", 35, 6);
      $$renderer2.push(`<div class="receipt-meta-item svelte-udr9vz">`);
      push_element($$renderer2, "div", 36, 8);
      $$renderer2.push(`<span class="receipt-meta-label svelte-udr9vz">`);
      push_element($$renderer2, "span", 37, 10);
      $$renderer2.push(`受付番号</span>`);
      pop_element();
      $$renderer2.push(` <span class="receipt-number svelte-udr9vz">`);
      push_element($$renderer2, "span", 38, 10);
      $$renderer2.push(`${escape_html(data.entry.id)}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="receipt-meta-item svelte-udr9vz">`);
      push_element($$renderer2, "div", 40, 8);
      $$renderer2.push(`<span class="receipt-meta-label svelte-udr9vz">`);
      push_element($$renderer2, "span", 41, 10);
      $$renderer2.push(`受付日時</span>`);
      pop_element();
      $$renderer2.push(` <span class="receipt-meta-value svelte-udr9vz">`);
      push_element($$renderer2, "span", 42, 10);
      $$renderer2.push(`${escape_html(submittedAt)}</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.entry.submittedByUser) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="receipt-meta-item svelte-udr9vz">`);
        push_element($$renderer2, "div", 45, 10);
        $$renderer2.push(`<span class="receipt-meta-label svelte-udr9vz">`);
        push_element($$renderer2, "span", 46, 12);
        $$renderer2.push(`送信者</span>`);
        pop_element();
        $$renderer2.push(` <span class="receipt-meta-value svelte-udr9vz">`);
        push_element($$renderer2, "span", 47, 12);
        $$renderer2.push(`${escape_html(data.entry.submittedByUser.username)}</span>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <hr class="receipt-divider svelte-udr9vz"/>`);
      push_element($$renderer2, "hr", 53, 4);
      pop_element();
      $$renderer2.push(` <section class="receipt-body svelte-udr9vz">`);
      push_element($$renderer2, "section", 56, 4);
      $$renderer2.push(`<h2 class="section-title svelte-udr9vz">`);
      push_element($$renderer2, "h2", 57, 6);
      $$renderer2.push(`入力内容</h2>`);
      pop_element();
      $$renderer2.push(` <table class="receipt-table svelte-udr9vz">`);
      push_element($$renderer2, "table", 58, 6);
      $$renderer2.push(`<tbody>`);
      push_element($$renderer2, "tbody", 59, 8);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(data.fields);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let field = each_array[$$index];
        $$renderer2.push(`<tr class="svelte-udr9vz">`);
        push_element($$renderer2, "tr", 61, 12);
        $$renderer2.push(`<th class="field-label svelte-udr9vz">`);
        push_element($$renderer2, "th", 62, 14);
        $$renderer2.push(`${escape_html(field.label)} `);
        if (field.required) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<span class="required-mark svelte-udr9vz">`);
          push_element($$renderer2, "span", 64, 36);
          $$renderer2.push(`*</span>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></th>`);
        pop_element();
        $$renderer2.push(`<td${attr_class("field-value svelte-udr9vz", void 0, { "empty": !data.entry.dataJson[field.name] })}>`);
        push_element($$renderer2, "td", 66, 14);
        $$renderer2.push(`${escape_html(displayValue(field.name))}</td>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></tbody>`);
      pop_element();
      $$renderer2.push(`</table>`);
      pop_element();
      $$renderer2.push(`</section>`);
      pop_element();
      $$renderer2.push(` <footer class="receipt-footer svelte-udr9vz">`);
      push_element($$renderer2, "footer", 76, 4);
      $$renderer2.push(`<p class="receipt-notice svelte-udr9vz">`);
      push_element($$renderer2, "p", 77, 6);
      $$renderer2.push(`この受付票は受付内容を確認するための書類です。正式な証明書ではありません。</p>`);
      pop_element();
      $$renderer2.push(` <p class="receipt-notice svelte-udr9vz">`);
      push_element($$renderer2, "p", 80, 6);
      $$renderer2.push(`内容に誤りがある場合は、担当窓口までお問い合わせください。</p>`);
      pop_element();
      $$renderer2.push(`</footer>`);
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
//# sourceMappingURL=_page.svelte-DhY2xTu0.js.map
