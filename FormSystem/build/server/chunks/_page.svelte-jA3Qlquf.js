import { an as escape_html, at as ensure_array_like, av as attr_class, au as attr } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/compliance/terms/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let previewId = null;
      $$renderer2.push(`<div class="page svelte-1iiaai5">`);
      push_element($$renderer2, "div", 19, 0);
      $$renderer2.push(`<a href="/compliance" class="back-link">`);
      push_element($$renderer2, "a", 20, 2);
      $$renderer2.push(`← 法令対応に戻る</a>`);
      pop_element();
      $$renderer2.push(` <header class="page-header svelte-1iiaai5">`);
      push_element($$renderer2, "header", 21, 2);
      $$renderer2.push(`<h1 class="page-title svelte-1iiaai5">`);
      push_element($$renderer2, "h1", 22, 4);
      $$renderer2.push(`利用規約バージョン管理</h1>`);
      pop_element();
      $$renderer2.push(` <button class="btn-new svelte-1iiaai5">`);
      push_element($$renderer2, "button", 23, 4);
      $$renderer2.push(`${escape_html("＋ 新しいバージョンを作成")}</button>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.success) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="success-banner svelte-1iiaai5">`);
        push_element($$renderer2, "div", 29, 4);
        $$renderer2.push(`✓ 変更を保存しました</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="error-banner svelte-1iiaai5">`);
        push_element($$renderer2, "div", 32, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="terms-list svelte-1iiaai5">`);
      push_element($$renderer2, "div", 48, 2);
      const each_array = ensure_array_like(data.terms);
      if (each_array.length !== 0) {
        $$renderer2.push("<!--[-->");
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let term = each_array[$$index];
          $$renderer2.push(`<div${attr_class("term-row svelte-1iiaai5", void 0, { "active": term.isActive })}>`);
          push_element($$renderer2, "div", 50, 6);
          $$renderer2.push(`<div class="term-meta svelte-1iiaai5">`);
          push_element($$renderer2, "div", 51, 8);
          $$renderer2.push(`<span class="term-version svelte-1iiaai5">`);
          push_element($$renderer2, "span", 52, 10);
          $$renderer2.push(`${escape_html(term.version)}</span>`);
          pop_element();
          $$renderer2.push(` `);
          if (term.isActive) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<span class="active-badge svelte-1iiaai5">`);
            push_element($$renderer2, "span", 53, 29);
            $$renderer2.push(`有効</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <span class="term-date svelte-1iiaai5">`);
          push_element($$renderer2, "span", 54, 10);
          $$renderer2.push(`${escape_html(term.createdAt.slice(0, 10))}</span>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <div class="term-preview svelte-1iiaai5" role="button" tabindex="0">`);
          push_element($$renderer2, "div", 56, 8);
          $$renderer2.push(`${escape_html(term.content.slice(0, 120))}${escape_html(term.content.length > 120 ? "…" : "")} <span class="preview-toggle svelte-1iiaai5">`);
          push_element($$renderer2, "span", 58, 10);
          $$renderer2.push(`${escape_html(previewId === term.id ? "▲ 閉じる" : "▼ 本文を見る")}</span>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` `);
          if (previewId === term.id) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<pre class="term-content svelte-1iiaai5">`);
            push_element($$renderer2, "pre", 61, 10);
            $$renderer2.push(`${escape_html(term.content)}</pre>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <div class="term-actions svelte-1iiaai5">`);
          push_element($$renderer2, "div", 63, 8);
          if (!term.isActive) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<form method="POST" action="?/activate">`);
            push_element($$renderer2, "form", 65, 12);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", term.id)}/>`);
            push_element($$renderer2, "input", 66, 14);
            pop_element();
            $$renderer2.push(` <button type="submit" class="btn-activate svelte-1iiaai5">`);
            push_element($$renderer2, "button", 67, 14);
            $$renderer2.push(`有効化</button>`);
            pop_element();
            $$renderer2.push(`</form>`);
            pop_element();
            $$renderer2.push(` <form method="POST" action="?/delete">`);
            push_element($$renderer2, "form", 69, 12);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", term.id)}/>`);
            push_element($$renderer2, "input", 70, 14);
            pop_element();
            $$renderer2.push(` <button type="submit" class="btn-delete svelte-1iiaai5">`);
            push_element($$renderer2, "button", 71, 14);
            $$renderer2.push(`削除</button>`);
            pop_element();
            $$renderer2.push(`</form>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push(`<div class="empty svelte-1iiaai5">`);
        push_element($$renderer2, "div", 77, 6);
        $$renderer2.push(`利用規約はまだありません</div>`);
        pop_element();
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
//# sourceMappingURL=_page.svelte-jA3Qlquf.js.map
