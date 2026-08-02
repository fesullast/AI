import { an as escape_html, au as attr, am as derived, aw as store_get, ax as unsubscribe_stores } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as page } from './stores-NUB7vzEC.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_layout[FILENAME] = "src/routes/(input)/+layout.svelte";
function _layout($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      var $$store_subs;
      let { data, children } = $$props;
      const formId = derived(() => store_get($$store_subs ??= {}, "$page", page).params.formId ?? "");
      const logoutHref = derived(() => formId() ? `/form/${formId()}/login?/logout` : "/login?/logout");
      const categoryName = derived(() => store_get($$store_subs ??= {}, "$page", page).data.form?.categoryName ?? "フォームシステム");
      $$renderer2.push(`<div class="shell svelte-1oi4uth">`);
      push_element($$renderer2, "div", 17, 0);
      $$renderer2.push(`<header class="header svelte-1oi4uth">`);
      push_element($$renderer2, "header", 18, 2);
      $$renderer2.push(`<span class="logo svelte-1oi4uth">`);
      push_element($$renderer2, "span", 19, 4);
      $$renderer2.push(`${escape_html(categoryName())}</span>`);
      pop_element();
      $$renderer2.push(` <div class="header-right svelte-1oi4uth">`);
      push_element($$renderer2, "div", 20, 4);
      $$renderer2.push(`<span class="username svelte-1oi4uth">`);
      push_element($$renderer2, "span", 21, 6);
      $$renderer2.push(`${escape_html(data.user?.username ?? "")}</span>`);
      pop_element();
      $$renderer2.push(` <form method="POST"${attr("action", logoutHref())}>`);
      push_element($$renderer2, "form", 22, 6);
      $$renderer2.push(`<button type="submit" class="logout-btn svelte-1oi4uth">`);
      push_element($$renderer2, "button", 23, 8);
      $$renderer2.push(`ログアウト</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <main class="main svelte-1oi4uth">`);
      push_element($$renderer2, "main", 28, 2);
      children($$renderer2);
      $$renderer2.push(`<!----></main>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      if ($$store_subs) unsubscribe_stores($$store_subs);
    },
    _layout
  );
}
_layout.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _layout as default };
//# sourceMappingURL=_layout.svelte-CL0XpHFA.js.map
