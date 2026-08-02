import { F as FILENAME } from './constants-iYvHctYb.js';
import { an as escape_html } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';

_page[FILENAME] = "src/routes/(input)/form/[formId]/password/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      $$renderer2.push(`<div class="page svelte-1700t6f">`);
      push_element($$renderer2, "div", 10, 0);
      $$renderer2.push(`<div class="card svelte-1700t6f">`);
      push_element($$renderer2, "div", 11, 2);
      $$renderer2.push(`<div class="lock-icon svelte-1700t6f">`);
      push_element($$renderer2, "div", 12, 4);
      $$renderer2.push(`🔒</div>`);
      pop_element();
      $$renderer2.push(` <h1 class="title svelte-1700t6f">`);
      push_element($$renderer2, "h1", 13, 4);
      $$renderer2.push(`${escape_html(data.formTitle)}</h1>`);
      pop_element();
      $$renderer2.push(` <p class="desc svelte-1700t6f">`);
      push_element($$renderer2, "p", 14, 4);
      $$renderer2.push(`このフォームはパスワードで保護されています。</p>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="error svelte-1700t6f">`);
        push_element($$renderer2, "div", 17, 6);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <form method="POST">`);
      push_element($$renderer2, "form", 20, 4);
      $$renderer2.push(`<input type="password" name="password" placeholder="パスワードを入力" class="input svelte-1700t6f" autofocus="" required=""/>`);
      push_element($$renderer2, "input", 21, 6);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn svelte-1700t6f">`);
      push_element($$renderer2, "button", 22, 6);
      $$renderer2.push(`確認</button>`);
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
//# sourceMappingURL=_page.svelte-AmMw0IF8.js.map
