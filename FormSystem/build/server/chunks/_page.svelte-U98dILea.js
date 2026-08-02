import { az as attr_style, an as escape_html, au as attr } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/form/[formId]/login/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let loading = false;
      $$renderer2.push(`<div class="wrapper svelte-1ul59vb">`);
      push_element($$renderer2, "div", 13, 0);
      $$renderer2.push(`<div class="card svelte-1ul59vb">`);
      push_element($$renderer2, "div", 14, 2);
      if (data.categoryName) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="category-badge svelte-1ul59vb"${attr_style("", { background: data.categoryColor ?? "#6366f1" })}>`);
        push_element($$renderer2, "div", 16, 6);
        $$renderer2.push(`${escape_html(data.categoryName)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <h1 class="form-title svelte-1ul59vb">`);
      push_element($$renderer2, "h1", 21, 4);
      $$renderer2.push(`${escape_html(data.formTitle)}</h1>`);
      pop_element();
      $$renderer2.push(` <p class="login-note svelte-1ul59vb">`);
      push_element($$renderer2, "p", 22, 4);
      $$renderer2.push(`ログインしてフォームにアクセスしてください</p>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="error-banner svelte-1ul59vb">`);
        push_element($$renderer2, "p", 25, 6);
        $$renderer2.push(`${escape_html(form.error)}</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <form method="POST" action="?/login">`);
      push_element($$renderer2, "form", 28, 4);
      $$renderer2.push(`<label class="field svelte-1ul59vb">`);
      push_element($$renderer2, "label", 39, 6);
      $$renderer2.push(`<span class="svelte-1ul59vb">`);
      push_element($$renderer2, "span", 40, 8);
      $$renderer2.push(`ユーザーID</span>`);
      pop_element();
      $$renderer2.push(` <input type="text" name="username" autocomplete="username" required=""${attr("disabled", loading, true)} class="svelte-1ul59vb"/>`);
      push_element($$renderer2, "input", 41, 8);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <label class="field svelte-1ul59vb">`);
      push_element($$renderer2, "label", 50, 6);
      $$renderer2.push(`<span class="svelte-1ul59vb">`);
      push_element($$renderer2, "span", 51, 8);
      $$renderer2.push(`パスワード</span>`);
      pop_element();
      $$renderer2.push(` <input type="password" name="password" autocomplete="current-password" required=""${attr("disabled", loading, true)} class="svelte-1ul59vb"/>`);
      push_element($$renderer2, "input", 52, 8);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn-primary svelte-1ul59vb"${attr("disabled", loading, true)}>`);
      push_element($$renderer2, "button", 61, 6);
      $$renderer2.push(`${escape_html("ログイン")}</button>`);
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
//# sourceMappingURL=_page.svelte-U98dILea.js.map
