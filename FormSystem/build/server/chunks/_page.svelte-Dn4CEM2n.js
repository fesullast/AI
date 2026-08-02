import { au as attr, ay as stringify, an as escape_html, at as ensure_array_like, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/discussion/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      const threads = derived(() => data.threads.filter((t) => t.parentId == null));
      const replies = derived(() => (id) => data.threads.filter((t) => t.parentId === id));
      $$renderer2.push(`<div class="page svelte-fq20uq">`);
      push_element($$renderer2, "div", 17, 0);
      $$renderer2.push(`<header class="page-header svelte-fq20uq">`);
      push_element($$renderer2, "header", 18, 2);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.form.id)}`)} class="back-link svelte-fq20uq">`);
      push_element($$renderer2, "a", 19, 4);
      $$renderer2.push(`← フォーム詳細</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="page-title svelte-fq20uq">`);
      push_element($$renderer2, "h1", 20, 4);
      $$renderer2.push(`ディスカッション — ${escape_html(data.form.title)}</h1>`);
      pop_element();
      $$renderer2.push(` <button class="btn btn-primary svelte-fq20uq">`);
      push_element($$renderer2, "button", 21, 4);
      $$renderer2.push(`${escape_html("+ 投稿")}</button>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="threads">`);
      push_element($$renderer2, "div", 35, 2);
      if (threads().length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="empty svelte-fq20uq">`);
        push_element($$renderer2, "p", 37, 6);
        $$renderer2.push(`まだコメントはありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(threads());
        for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
          let t = each_array[$$index_1];
          $$renderer2.push(`<div class="thread-card svelte-fq20uq">`);
          push_element($$renderer2, "div", 40, 8);
          $$renderer2.push(`<div class="post-header svelte-fq20uq">`);
          push_element($$renderer2, "div", 41, 10);
          $$renderer2.push(`<span class="post-user svelte-fq20uq">`);
          push_element($$renderer2, "span", 42, 12);
          $$renderer2.push(`${escape_html(t.createdBy ?? "匿名")}</span>`);
          pop_element();
          $$renderer2.push(` <span class="post-date svelte-fq20uq">`);
          push_element($$renderer2, "span", 43, 12);
          $$renderer2.push(`${escape_html(t.createdAt?.slice(0, 16) ?? "")}</span>`);
          pop_element();
          $$renderer2.push(` <form method="POST" action="?/delete" class="del-form svelte-fq20uq">`);
          push_element($$renderer2, "form", 44, 12);
          $$renderer2.push(`<input type="hidden" name="id"${attr("value", t.id)}/>`);
          push_element($$renderer2, "input", 45, 14);
          pop_element();
          $$renderer2.push(` <button class="btn-link danger svelte-fq20uq" type="submit">`);
          push_element($$renderer2, "button", 46, 14);
          $$renderer2.push(`削除</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <p class="post-body svelte-fq20uq">`);
          push_element($$renderer2, "p", 50, 10);
          $$renderer2.push(`${escape_html(t.body)}</p>`);
          pop_element();
          $$renderer2.push(` <div class="replies svelte-fq20uq">`);
          push_element($$renderer2, "div", 52, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(replies()(t.id));
          for (let $$index = 0, $$length2 = each_array_1.length; $$index < $$length2; $$index++) {
            let r = each_array_1[$$index];
            $$renderer2.push(`<div class="reply svelte-fq20uq">`);
            push_element($$renderer2, "div", 54, 14);
            $$renderer2.push(`<div class="post-header svelte-fq20uq">`);
            push_element($$renderer2, "div", 55, 16);
            $$renderer2.push(`<span class="post-user svelte-fq20uq">`);
            push_element($$renderer2, "span", 56, 18);
            $$renderer2.push(`${escape_html(r.createdBy ?? "匿名")}</span>`);
            pop_element();
            $$renderer2.push(` <span class="post-date svelte-fq20uq">`);
            push_element($$renderer2, "span", 57, 18);
            $$renderer2.push(`${escape_html(r.createdAt?.slice(0, 16) ?? "")}</span>`);
            pop_element();
            $$renderer2.push(` <form method="POST" action="?/delete" class="del-form svelte-fq20uq">`);
            push_element($$renderer2, "form", 58, 18);
            $$renderer2.push(`<input type="hidden" name="id"${attr("value", r.id)}/>`);
            push_element($$renderer2, "input", 59, 20);
            pop_element();
            $$renderer2.push(` <button class="btn-link danger svelte-fq20uq" type="submit">`);
            push_element($$renderer2, "button", 60, 20);
            $$renderer2.push(`削除</button>`);
            pop_element();
            $$renderer2.push(`</form>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <p class="post-body svelte-fq20uq">`);
            push_element($$renderer2, "p", 65, 16);
            $$renderer2.push(`${escape_html(r.body)}</p>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
          $$renderer2.push(` <button class="btn-link reply-btn svelte-fq20uq">`);
          push_element($$renderer2, "button", 70, 10);
          $$renderer2.push(`返信</button>`);
          pop_element();
          $$renderer2.push(` `);
          {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></div>`);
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
//# sourceMappingURL=_page.svelte-Dn4CEM2n.js.map
