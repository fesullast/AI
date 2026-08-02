import { an as escape_html, at as ensure_array_like, au as attr, ay as stringify } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/judgment-rules/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      $$renderer2.push(`<div class="page svelte-bv8p4u">`);
      push_element($$renderer2, "div", 12, 0);
      $$renderer2.push(`<a href="/data-management" class="back-link">`);
      push_element($$renderer2, "a", 13, 2);
      $$renderer2.push(`← データ管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <header class="page-header svelte-bv8p4u">`);
      push_element($$renderer2, "header", 14, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 15, 4);
      $$renderer2.push(`<h1 class="page-title svelte-bv8p4u">`);
      push_element($$renderer2, "h1", 16, 6);
      $$renderer2.push(`⚖️ 判定条件管理</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle svelte-bv8p4u">`);
      push_element($$renderer2, "p", 17, 6);
      $$renderer2.push(`複数の条件を組み合わせたルールセット（区分）を管理します</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button class="btn btn-primary svelte-bv8p4u">`);
      push_element($$renderer2, "button", 19, 4);
      $$renderer2.push(`${escape_html("+ 新規区分")}</button>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert-error svelte-bv8p4u">`);
        push_element($$renderer2, "div", 25, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="rule-list svelte-bv8p4u">`);
      push_element($$renderer2, "div", 49, 2);
      if (data.ruleSets.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="empty svelte-bv8p4u">`);
        push_element($$renderer2, "p", 51, 6);
        $$renderer2.push(`区分がありません。上から作成してください。</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(data.ruleSets);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let rs = each_array[$$index];
          $$renderer2.push(`<div class="rule-card svelte-bv8p4u">`);
          push_element($$renderer2, "div", 54, 8);
          $$renderer2.push(`<div class="rule-body svelte-bv8p4u">`);
          push_element($$renderer2, "div", 55, 10);
          $$renderer2.push(`<h3 class="rule-name svelte-bv8p4u">`);
          push_element($$renderer2, "h3", 56, 12);
          $$renderer2.push(`${escape_html(rs.name)}</h3>`);
          pop_element();
          $$renderer2.push(` `);
          if (rs.description) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<p class="rule-desc svelte-bv8p4u">`);
            push_element($$renderer2, "p", 57, 32);
            $$renderer2.push(`${escape_html(rs.description)}</p>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <p class="rule-meta svelte-bv8p4u">`);
          push_element($$renderer2, "p", 58, 12);
          $$renderer2.push(`条件数: ${escape_html(rs.conditionCount)} · 作成: ${escape_html(rs.createdAt.slice(0, 10))}</p>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <div class="rule-footer svelte-bv8p4u">`);
          push_element($$renderer2, "div", 60, 10);
          $$renderer2.push(`<a${attr("href", `/judgment-rules/${stringify(rs.id)}`)} class="btn btn-sm btn-outline svelte-bv8p4u">`);
          push_element($$renderer2, "a", 61, 12);
          $$renderer2.push(`条件編集</a>`);
          pop_element();
          $$renderer2.push(` <form method="POST" action="?/delete" class="inline-form svelte-bv8p4u">`);
          push_element($$renderer2, "form", 62, 12);
          $$renderer2.push(`<input type="hidden" name="id"${attr("value", rs.id)}/>`);
          push_element($$renderer2, "input", 63, 14);
          pop_element();
          $$renderer2.push(` <button class="btn btn-sm btn-danger svelte-bv8p4u" type="submit">`);
          push_element($$renderer2, "button", 64, 14);
          $$renderer2.push(`削除</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]--></div>`);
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
//# sourceMappingURL=_page.svelte-CQjxApaD.js.map
