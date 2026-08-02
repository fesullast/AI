import { an as escape_html, av as attr_class, at as ensure_array_like, au as attr } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/roles/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let selectedRole = null;
      let newRoleName = "";
      let catTabIdx = 0;
      $$renderer2.push(`<div class="page svelte-fc3taf">`);
      push_element($$renderer2, "div", 40, 0);
      $$renderer2.push(`<a href="/users" class="back-link">`);
      push_element($$renderer2, "a", 41, 2);
      $$renderer2.push(`← ユーザー管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <header class="page-header svelte-fc3taf">`);
      push_element($$renderer2, "header", 42, 2);
      $$renderer2.push(`<h1 class="page-title svelte-fc3taf">`);
      push_element($$renderer2, "h1", 43, 4);
      $$renderer2.push(`🔐 ロール・権限管理</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-desc svelte-fc3taf">`);
      push_element($$renderer2, "p", 44, 4);
      $$renderer2.push(`ロールごとの管理画面アクセス権限と、カテゴリアクセス制御を設定します。管理者は全権限を持ちます。</p>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.success) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="success-banner svelte-fc3taf">`);
        push_element($$renderer2, "div", 48, 4);
        $$renderer2.push(`更新しました ✓</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="error-banner svelte-fc3taf">`);
        push_element($$renderer2, "div", 51, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="tabs svelte-fc3taf">`);
      push_element($$renderer2, "div", 54, 2);
      $$renderer2.push(`<button${attr_class("tab svelte-fc3taf", void 0, { "active": catTabIdx === 0 })}>`);
      push_element($$renderer2, "button", 55, 4);
      $$renderer2.push(`ロール権限設定</button>`);
      pop_element();
      $$renderer2.push(` <button${attr_class("tab svelte-fc3taf", void 0, { "active": catTabIdx === 1 })}>`);
      push_element($$renderer2, "button", 56, 4);
      $$renderer2.push(`カテゴリアクセス制御</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="content-row svelte-fc3taf">`);
        push_element($$renderer2, "div", 61, 4);
        $$renderer2.push(`<div class="side-panel svelte-fc3taf">`);
        push_element($$renderer2, "div", 63, 6);
        $$renderer2.push(`<div class="side-header svelte-fc3taf">`);
        push_element($$renderer2, "div", 64, 8);
        $$renderer2.push(`<span class="side-title svelte-fc3taf">`);
        push_element($$renderer2, "span", 65, 10);
        $$renderer2.push(`ロール一覧</span>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <!--[-->`);
        const each_array = ensure_array_like(data.roleData);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let rd = each_array[$$index];
          $$renderer2.push(`<button type="button"${attr_class("role-btn svelte-fc3taf", void 0, { "active": selectedRole === rd.role })}>`);
          push_element($$renderer2, "button", 68, 10);
          $$renderer2.push(`<span class="role-name svelte-fc3taf">`);
          push_element($$renderer2, "span", 70, 12);
          $$renderer2.push(`${escape_html(rd.role)}</span>`);
          pop_element();
          $$renderer2.push(` `);
          if (rd.role === "admin") {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<span class="badge-admin svelte-fc3taf">`);
            push_element($$renderer2, "span", 71, 37);
            $$renderer2.push(`ADMIN</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></button>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--> <form method="POST" action="?/addRole" class="add-role-form svelte-fc3taf">`);
        push_element($$renderer2, "form", 76, 8);
        $$renderer2.push(`<input type="text" name="roleName"${attr("value", newRoleName)} placeholder="新しいロール名（英字）" pattern="[a-zA-Z_][a-zA-Z0-9_]*" class="svelte-fc3taf"/>`);
        push_element($$renderer2, "input", 77, 10);
        pop_element();
        $$renderer2.push(` <button type="submit" class="btn-add-role svelte-fc3taf">`);
        push_element($$renderer2, "button", 79, 10);
        $$renderer2.push(`追加</button>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <div class="perm-panel svelte-fc3taf">`);
        push_element($$renderer2, "div", 84, 6);
        {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<div class="empty-perm svelte-fc3taf">`);
          push_element($$renderer2, "div", 121, 10);
          $$renderer2.push(`← ロールを選択して権限を設定</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> `);
      {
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
//# sourceMappingURL=_page.svelte-BWAZWRJZ.js.map
