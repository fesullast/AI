import { F as FILENAME } from './constants-iYvHctYb.js';
import { an as escape_html, au as attr } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import './client-DyZtByyx.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/settings/mfa/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let loading = false;
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 25, 0);
      $$renderer2.push(`<a href="/settings" class="back-link">`);
      push_element($$renderer2, "a", 26, 2);
      $$renderer2.push(`← 設定に戻る</a>`);
      pop_element();
      $$renderer2.push(` <div class="page-header">`);
      push_element($$renderer2, "div", 27, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 28, 4);
      $$renderer2.push(`<h1 class="page-title">`);
      push_element($$renderer2, "h1", 29, 6);
      $$renderer2.push(`多要素認証（MFA）設定</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle">`);
      push_element($$renderer2, "p", 30, 6);
      $$renderer2.push(`TOTP アプリ（Google Authenticator 等）を使った二段階認証</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card mfa-card svelte-12euf88">`);
      push_element($$renderer2, "div", 34, 2);
      $$renderer2.push(`<div class="status-row svelte-12euf88">`);
      push_element($$renderer2, "div", 36, 4);
      $$renderer2.push(`<span class="status-label svelte-12euf88">`);
      push_element($$renderer2, "span", 37, 6);
      $$renderer2.push(`現在の状態:</span>`);
      pop_element();
      $$renderer2.push(` `);
      if (
        // setup アクションが成功したら自動的にセットアップ画面を表示
        data.mfaEnabled
      ) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="badge badge-green">`);
        push_element($$renderer2, "span", 39, 8);
        $$renderer2.push(`有効</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<span class="badge badge-gray">`);
        push_element($$renderer2, "span", 41, 8);
        $$renderer2.push(`無効</span>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert alert-error">`);
        push_element($$renderer2, "div", 47, 6);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (form?.verified) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert alert-success">`);
        push_element($$renderer2, "div", 50, 6);
        $$renderer2.push(`MFA を有効化しました。次回ログインからコード入力が必要です。</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (form?.disabled) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert alert-success">`);
        push_element($$renderer2, "div", 53, 6);
        $$renderer2.push(`MFA を無効化しました。</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (!data.mfaEnabled) {
        $$renderer2.push("<!--[0-->");
        {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<form method="POST" action="?/setup">`);
          push_element($$renderer2, "form", 59, 8);
          $$renderer2.push(`<button type="submit" class="btn btn-primary"${attr("disabled", loading, true)}>`);
          push_element($$renderer2, "button", 63, 10);
          $$renderer2.push(`MFA を有効化する</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
        {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<button class="btn btn-danger">`);
          push_element($$renderer2, "button", 124, 8);
          $$renderer2.push(`MFA を無効化する</button>`);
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
//# sourceMappingURL=_page.svelte-BcEOh4hS.js.map
