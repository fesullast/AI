import { an as escape_html, at as ensure_array_like, av as attr_class, au as attr } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/announcements/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      $$renderer2.push(`<div class="page svelte-gek396">`);
      push_element($$renderer2, "div", 13, 0);
      $$renderer2.push(`<a href="/teams" class="back-link">`);
      push_element($$renderer2, "a", 14, 2);
      $$renderer2.push(`← チーム管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <header class="page-header svelte-gek396">`);
      push_element($$renderer2, "header", 15, 2);
      $$renderer2.push(`<h1 class="page-title svelte-gek396">`);
      push_element($$renderer2, "h1", 16, 4);
      $$renderer2.push(`チームアナウンス</h1>`);
      pop_element();
      $$renderer2.push(` <button class="btn btn-primary svelte-gek396">`);
      push_element($$renderer2, "button", 17, 4);
      $$renderer2.push(`${escape_html("+ 新規作成")}</button>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="list">`);
      push_element($$renderer2, "div", 47, 2);
      if (data.rows.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="empty svelte-gek396">`);
        push_element($$renderer2, "p", 49, 6);
        $$renderer2.push(`アナウンスはありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(data.rows);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let row = each_array[$$index];
          $$renderer2.push(`<div${attr_class("ann-card svelte-gek396", void 0, { "pinned": row.pinned })}>`);
          push_element($$renderer2, "div", 52, 8);
          $$renderer2.push(`<div class="ann-header svelte-gek396">`);
          push_element($$renderer2, "div", 53, 10);
          if (row.pinned) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<span class="pin-badge svelte-gek396">`);
            push_element($$renderer2, "span", 54, 28);
            $$renderer2.push(`📌 ピン留め</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <span class="ann-title svelte-gek396">`);
          push_element($$renderer2, "span", 55, 12);
          $$renderer2.push(`${escape_html(row.title)}</span>`);
          pop_element();
          $$renderer2.push(` <span class="ann-date svelte-gek396">`);
          push_element($$renderer2, "span", 56, 12);
          $$renderer2.push(`${escape_html(row.createdAt?.slice(0, 16) ?? "")}</span>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <p class="ann-body svelte-gek396">`);
          push_element($$renderer2, "p", 58, 10);
          $$renderer2.push(`${escape_html(row.body)}</p>`);
          pop_element();
          $$renderer2.push(` `);
          if (row.expiresAt) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<p class="ann-expire svelte-gek396">`);
            push_element($$renderer2, "p", 60, 12);
            $$renderer2.push(`有効期限: ${escape_html(row.expiresAt.slice(0, 16))}</p>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <form method="POST" action="?/delete" class="delete-form svelte-gek396">`);
          push_element($$renderer2, "form", 62, 10);
          $$renderer2.push(`<input type="hidden" name="id"${attr("value", row.id)}/>`);
          push_element($$renderer2, "input", 63, 12);
          pop_element();
          $$renderer2.push(` <button class="btn-link danger svelte-gek396" type="submit">`);
          push_element($$renderer2, "button", 64, 12);
          $$renderer2.push(`削除</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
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
//# sourceMappingURL=_page.svelte-Cq2Vze5S.js.map
