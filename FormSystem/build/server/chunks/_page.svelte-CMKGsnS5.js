import { an as escape_html, at as ensure_array_like, au as attr, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/templates/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      const categories = derived(() => [...new Set(data.templates.map((t) => t.category))]);
      function templatesByCategory(cat) {
        return data.templates.filter((t) => t.category === cat);
      }
      const CATEGORY_ICONS = { "医療": "🏥", "教育": "🎓", "人事": "👔", "一般": "📋" };
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 25, 0);
      $$renderer2.push(`<a href="/forms" class="back-link">`);
      push_element($$renderer2, "a", 26, 2);
      $$renderer2.push(`← フォーム管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <header class="page-header">`);
      push_element($$renderer2, "header", 27, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 28, 4);
      $$renderer2.push(`<h1 class="page-title">`);
      push_element($$renderer2, "h1", 29, 6);
      $$renderer2.push(`フォームテンプレート</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle">`);
      push_element($$renderer2, "p", 30, 6);
      $$renderer2.push(`分野をクリックして展開、テンプレートからフォームを作成できます</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert alert-error" style="margin-bottom:1rem;">`);
        push_element($$renderer2, "div", 35, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <!--[-->`);
      const each_array = ensure_array_like(categories());
      for (let i = 0, $$length = each_array.length; i < $$length; i++) {
        let category = each_array[i];
        $$renderer2.push(`<details class="category-details svelte-xmmnct"${attr("open", i === 0, true)}>`);
        push_element($$renderer2, "details", 39, 4);
        $$renderer2.push(`<summary class="category-summary svelte-xmmnct">`);
        push_element($$renderer2, "summary", 40, 6);
        $$renderer2.push(`<span class="category-icon svelte-xmmnct">`);
        push_element($$renderer2, "span", 41, 8);
        $$renderer2.push(`${escape_html(CATEGORY_ICONS[category] ?? "📋")}</span>`);
        pop_element();
        $$renderer2.push(` <span class="category-name svelte-xmmnct">`);
        push_element($$renderer2, "span", 42, 8);
        $$renderer2.push(`${escape_html(category)}</span>`);
        pop_element();
        $$renderer2.push(` <span class="category-count svelte-xmmnct">`);
        push_element($$renderer2, "span", 43, 8);
        $$renderer2.push(`${escape_html(templatesByCategory(category).length)} 件</span>`);
        pop_element();
        $$renderer2.push(` <span class="chevron svelte-xmmnct">`);
        push_element($$renderer2, "span", 44, 8);
        $$renderer2.push(`▾</span>`);
        pop_element();
        $$renderer2.push(`</summary>`);
        pop_element();
        $$renderer2.push(` <div class="template-grid svelte-xmmnct">`);
        push_element($$renderer2, "div", 46, 6);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(templatesByCategory(category));
        for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
          let template = each_array_1[$$index];
          $$renderer2.push(`<div class="template-card svelte-xmmnct">`);
          push_element($$renderer2, "div", 48, 10);
          $$renderer2.push(`<div class="template-card-body svelte-xmmnct">`);
          push_element($$renderer2, "div", 49, 12);
          $$renderer2.push(`<h3 class="template-name svelte-xmmnct">`);
          push_element($$renderer2, "h3", 50, 14);
          $$renderer2.push(`${escape_html(template.name)}</h3>`);
          pop_element();
          $$renderer2.push(` <p class="template-desc svelte-xmmnct">`);
          push_element($$renderer2, "p", 51, 14);
          $$renderer2.push(`${escape_html(template.description)}</p>`);
          pop_element();
          $$renderer2.push(` <div class="template-fields-count svelte-xmmnct">`);
          push_element($$renderer2, "div", 52, 14);
          $$renderer2.push(`フィールド数: ${escape_html(template.definition.fields.length)}</div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <div class="template-card-footer svelte-xmmnct">`);
          push_element($$renderer2, "div", 56, 12);
          $$renderer2.push(`<form method="POST" action="?/createFromTemplate">`);
          push_element($$renderer2, "form", 57, 14);
          $$renderer2.push(`<input type="hidden" name="templateId"${attr("value", template.id)}/>`);
          push_element($$renderer2, "input", 58, 16);
          pop_element();
          $$renderer2.push(` <button type="submit" class="btn btn-primary btn-sm">`);
          push_element($$renderer2, "button", 59, 16);
          $$renderer2.push(`このテンプレートを使う</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</details>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> `);
      if (data.templates.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="empty-state">`);
        push_element($$renderer2, "div", 71, 4);
        $$renderer2.push(`利用可能なテンプレートがありません</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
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
//# sourceMappingURL=_page.svelte-CMKGsnS5.js.map
