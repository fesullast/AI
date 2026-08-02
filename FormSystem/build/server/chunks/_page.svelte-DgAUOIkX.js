import { au as attr, at as ensure_array_like, an as escape_html } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/settings/password-policy/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let p = { ...data.policy };
      $$renderer2.push(`<div class="page svelte-wgaxpk">`);
      push_element($$renderer2, "div", 11, 0);
      $$renderer2.push(`<a href="/settings" class="back-link">`);
      push_element($$renderer2, "a", 12, 2);
      $$renderer2.push(`← 設定に戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="page-title svelte-wgaxpk">`);
      push_element($$renderer2, "h1", 13, 2);
      $$renderer2.push(`🔐 パスワードポリシー設定</h1>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.success) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert-ok svelte-wgaxpk">`);
        push_element($$renderer2, "div", 15, 4);
        $$renderer2.push(`設定を保存しました</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <form method="POST" class="card svelte-wgaxpk">`);
      push_element($$renderer2, "form", 17, 2);
      $$renderer2.push(`<div class="field-row svelte-wgaxpk">`);
      push_element($$renderer2, "div", 18, 4);
      $$renderer2.push(`<label class="field-label svelte-wgaxpk">`);
      push_element($$renderer2, "label", 19, 6);
      $$renderer2.push(`最小文字数</label>`);
      pop_element();
      $$renderer2.push(` <input type="number" name="minLength"${attr("value", p.minLength)} min="4" max="64" class="input-sm svelte-wgaxpk"/>`);
      push_element($$renderer2, "input", 20, 6);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <!--[-->`);
      const each_array = ensure_array_like([
        { key: "requireUppercase", label: "大文字を必須にする" },
        { key: "requireLowercase", label: "小文字を必須にする" },
        { key: "requireNumber", label: "数字を必須にする" },
        { key: "requireSymbol", label: "記号を必須にする" }
      ]);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let opt = each_array[$$index];
        $$renderer2.push(`<div class="field-row svelte-wgaxpk">`);
        push_element($$renderer2, "div", 28, 6);
        $$renderer2.push(`<label class="field-label svelte-wgaxpk">`);
        push_element($$renderer2, "label", 29, 8);
        $$renderer2.push(`${escape_html(opt.label)}</label>`);
        pop_element();
        $$renderer2.push(` <input type="hidden"${attr("name", opt.key)} value="0"/>`);
        push_element($$renderer2, "input", 30, 8);
        pop_element();
        $$renderer2.push(` <input type="checkbox"${attr("name", opt.key)} value="1"${attr("checked", p[opt.key], true)}/>`);
        push_element($$renderer2, "input", 31, 8);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> <div class="field-row svelte-wgaxpk">`);
      push_element($$renderer2, "div", 35, 4);
      $$renderer2.push(`<label class="field-label svelte-wgaxpk">`);
      push_element($$renderer2, "label", 36, 6);
      $$renderer2.push(`パスワード有効期限（日数、空白=無制限）</label>`);
      pop_element();
      $$renderer2.push(` <input type="number" name="maxAgeDays"${attr("value", p.maxAgeDays ?? "")} min="1" placeholder="無制限" class="input-sm svelte-wgaxpk"/>`);
      push_element($$renderer2, "input", 37, 6);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn-save svelte-wgaxpk">`);
      push_element($$renderer2, "button", 39, 4);
      $$renderer2.push(`保存</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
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
//# sourceMappingURL=_page.svelte-DgAUOIkX.js.map
