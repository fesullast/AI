import { aC as head, an as escape_html, au as attr } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(input)/form/[formId]/coming-soon/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      head("9ukxrz", $$renderer2, ($$renderer3) => {
        $$renderer3.title(($$renderer4) => {
          $$renderer4.push(`<title>${escape_html(data.title)}</title>`);
        });
        if (data.ogpDescription) {
          $$renderer3.push("<!--[0-->");
          $$renderer3.push(`<meta name="description"${attr("content", data.ogpDescription)} class="svelte-9ukxrz"/>`);
          push_element($$renderer3, "meta", 15, 4);
          pop_element();
          $$renderer3.push(` <meta property="og:description"${attr("content", data.ogpDescription)} class="svelte-9ukxrz"/>`);
          push_element($$renderer3, "meta", 16, 4);
          pop_element();
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--> <meta property="og:title"${attr("content", data.title)} class="svelte-9ukxrz"/>`);
        push_element($$renderer3, "meta", 18, 2);
        pop_element();
      });
      $$renderer2.push(`<div class="coming-soon-page svelte-9ukxrz">`);
      push_element($$renderer2, "div", 21, 0);
      $$renderer2.push(`<div class="card svelte-9ukxrz">`);
      push_element($$renderer2, "div", 22, 2);
      $$renderer2.push(`<div class="badge-wrap svelte-9ukxrz">`);
      push_element($$renderer2, "div", 23, 4);
      $$renderer2.push(`<span class="badge-cs svelte-9ukxrz">`);
      push_element($$renderer2, "span", 24, 6);
      $$renderer2.push(`近日公開</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <h1 class="title svelte-9ukxrz">`);
      push_element($$renderer2, "h1", 26, 4);
      $$renderer2.push(`${escape_html(data.title)}</h1>`);
      pop_element();
      $$renderer2.push(` <p class="message svelte-9ukxrz">`);
      push_element($$renderer2, "p", 27, 4);
      $$renderer2.push(`${escape_html(data.message)}</p>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.success) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="success-msg svelte-9ukxrz">`);
        push_element($$renderer2, "div", 30, 6);
        $$renderer2.push(`<span style="font-size:1.5rem;" class="svelte-9ukxrz">`);
        push_element($$renderer2, "span", 31, 8);
        $$renderer2.push(`✓</span>`);
        pop_element();
        $$renderer2.push(` <p class="svelte-9ukxrz">`);
        push_element($$renderer2, "p", 32, 8);
        $$renderer2.push(`事前登録が完了しました。公開時にご連絡いたします。</p>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<form method="POST" action="?/register" class="register-form svelte-9ukxrz">`);
        push_element($$renderer2, "form", 35, 6);
        if (form?.error) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p class="err svelte-9ukxrz">`);
          push_element($$renderer2, "p", 37, 10);
          $$renderer2.push(`${escape_html(form.error)}</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <input type="email" name="email" placeholder="メールアドレスを入力" required="" class="email-input svelte-9ukxrz"/>`);
        push_element($$renderer2, "input", 39, 8);
        pop_element();
        $$renderer2.push(` <button type="submit" class="btn-register svelte-9ukxrz">`);
        push_element($$renderer2, "button", 40, 8);
        $$renderer2.push(`事前登録する</button>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> <div class="dots svelte-9ukxrz">`);
      push_element($$renderer2, "div", 44, 4);
      $$renderer2.push(`<span class="dot svelte-9ukxrz">`);
      push_element($$renderer2, "span", 45, 6);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` <span class="dot svelte-9ukxrz">`);
      push_element($$renderer2, "span", 46, 6);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` <span class="dot svelte-9ukxrz">`);
      push_element($$renderer2, "span", 47, 6);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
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
//# sourceMappingURL=_page.svelte-CxvOFLA1.js.map
