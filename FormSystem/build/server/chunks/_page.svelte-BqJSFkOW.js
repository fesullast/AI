import { F as FILENAME } from './constants-iYvHctYb.js';
import { an as escape_html, au as attr } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import './client-DyZtByyx.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/login/mfa/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { form } = $$props;
      let loading = false;
      $$renderer2.push(`<div class="wrapper svelte-w5ph3f">`);
      push_element($$renderer2, "div", 13, 0);
      $$renderer2.push(`<div class="card svelte-w5ph3f">`);
      push_element($$renderer2, "div", 14, 2);
      $$renderer2.push(`<h1 class="title svelte-w5ph3f">`);
      push_element($$renderer2, "h1", 15, 4);
      $$renderer2.push(`二段階認証</h1>`);
      pop_element();
      $$renderer2.push(` <p class="desc svelte-w5ph3f">`);
      push_element($$renderer2, "p", 16, 4);
      $$renderer2.push(`認証アプリに表示された 6 桁のコードを入力してください。</p>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="error-banner svelte-w5ph3f">`);
        push_element($$renderer2, "p", 19, 6);
        $$renderer2.push(`${escape_html(form.error)}</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <form method="POST" action="?/verify">`);
      push_element($$renderer2, "form", 22, 4);
      $$renderer2.push(`<label class="field svelte-w5ph3f">`);
      push_element($$renderer2, "label", 33, 6);
      $$renderer2.push(`<span class="svelte-w5ph3f">`);
      push_element($$renderer2, "span", 34, 8);
      $$renderer2.push(`認証コード</span>`);
      pop_element();
      $$renderer2.push(` <input type="text" name="token" inputmode="numeric" autocomplete="one-time-code" placeholder="000000" maxlength="6" pattern="[0-9]6" required=""${attr("disabled", loading, true)} class="token-input svelte-w5ph3f"/>`);
      push_element($$renderer2, "input", 35, 8);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn-primary svelte-w5ph3f"${attr("disabled", loading, true)}>`);
      push_element($$renderer2, "button", 49, 6);
      $$renderer2.push(`${escape_html("認証する")}</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(` <a href="/login" class="back-link svelte-w5ph3f">`);
      push_element($$renderer2, "a", 54, 4);
      $$renderer2.push(`ログイン画面に戻る</a>`);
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
//# sourceMappingURL=_page.svelte-BqJSFkOW.js.map
