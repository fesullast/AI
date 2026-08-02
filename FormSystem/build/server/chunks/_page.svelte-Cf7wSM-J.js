import { an as escape_html, at as ensure_array_like, au as attr } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/teams/[id]/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      $$renderer2.push(`<div class="page svelte-102ap9s">`);
      push_element($$renderer2, "div", 12, 0);
      $$renderer2.push(`<a href="/teams" class="back-link svelte-102ap9s">`);
      push_element($$renderer2, "a", 13, 2);
      $$renderer2.push(`← チーム一覧</a>`);
      pop_element();
      $$renderer2.push(` <header class="page-header svelte-102ap9s">`);
      push_element($$renderer2, "header", 14, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 15, 4);
      $$renderer2.push(`<h1 class="page-title svelte-102ap9s">`);
      push_element($$renderer2, "h1", 16, 6);
      $$renderer2.push(`👥 ${escape_html(data.team.name)}</h1>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.team.description) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="page-subtitle svelte-102ap9s">`);
        push_element($$renderer2, "p", 17, 33);
        $$renderer2.push(`${escape_html(data.team.description)}</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <button class="btn btn-primary svelte-102ap9s">`);
      push_element($$renderer2, "button", 19, 4);
      $$renderer2.push(`${escape_html("+ メンバー追加")}</button>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert-error svelte-102ap9s">`);
        push_element($$renderer2, "div", 25, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="card svelte-102ap9s">`);
      push_element($$renderer2, "div", 48, 2);
      $$renderer2.push(`<h2 class="section-title svelte-102ap9s">`);
      push_element($$renderer2, "h2", 49, 4);
      $$renderer2.push(`メンバー一覧 (${escape_html(data.members.length)} 名)</h2>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.members.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="empty svelte-102ap9s">`);
        push_element($$renderer2, "p", 51, 6);
        $$renderer2.push(`メンバーがいません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<table class="member-table svelte-102ap9s">`);
        push_element($$renderer2, "table", 53, 6);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 54, 8);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 55, 10);
        $$renderer2.push(`<th class="svelte-102ap9s">`);
        push_element($$renderer2, "th", 55, 14);
        $$renderer2.push(`ユーザー名</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-102ap9s">`);
        push_element($$renderer2, "th", 55, 28);
        $$renderer2.push(`メール</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-102ap9s">`);
        push_element($$renderer2, "th", 55, 40);
        $$renderer2.push(`ロール</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-102ap9s">`);
        push_element($$renderer2, "th", 55, 52);
        $$renderer2.push(`参加日</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-102ap9s">`);
        push_element($$renderer2, "th", 55, 64);
        $$renderer2.push(`</th>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 57, 8);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(data.members);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let m = each_array_1[$$index_1];
          $$renderer2.push(`<tr>`);
          push_element($$renderer2, "tr", 59, 12);
          $$renderer2.push(`<td class="col-name svelte-102ap9s">`);
          push_element($$renderer2, "td", 60, 14);
          $$renderer2.push(`${escape_html(m.username ?? "—")}</td>`);
          pop_element();
          $$renderer2.push(`<td class="col-email svelte-102ap9s">`);
          push_element($$renderer2, "td", 61, 14);
          $$renderer2.push(`${escape_html(m.email ?? "—")}</td>`);
          pop_element();
          $$renderer2.push(`<td class="svelte-102ap9s">`);
          push_element($$renderer2, "td", 62, 14);
          $$renderer2.push(`<form method="POST" action="?/updateRole" class="role-form svelte-102ap9s">`);
          push_element($$renderer2, "form", 63, 16);
          $$renderer2.push(`<input type="hidden" name="memberId"${attr("value", m.id)}/>`);
          push_element($$renderer2, "input", 64, 18);
          pop_element();
          $$renderer2.push(` <select name="role" class="select-sm svelte-102ap9s">`);
          push_element($$renderer2, "select", 65, 18);
          $$renderer2.option({ value: "member", selected: m.role === "member" }, ($$renderer3) => {
            push_element($$renderer3, "option", 66, 20);
            $$renderer3.push(`メンバー`);
            pop_element();
          });
          $$renderer2.option({ value: "leader", selected: m.role === "leader" }, ($$renderer3) => {
            push_element($$renderer3, "option", 67, 20);
            $$renderer3.push(`リーダー`);
            pop_element();
          });
          $$renderer2.option({ value: "admin", selected: m.role === "admin" }, ($$renderer3) => {
            push_element($$renderer3, "option", 68, 20);
            $$renderer3.push(`管理者`);
            pop_element();
          });
          $$renderer2.push(`</select>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<td class="svelte-102ap9s">`);
          push_element($$renderer2, "td", 72, 14);
          $$renderer2.push(`${escape_html(m.joinedAt.slice(0, 10))}</td>`);
          pop_element();
          $$renderer2.push(`<td class="svelte-102ap9s">`);
          push_element($$renderer2, "td", 73, 14);
          $$renderer2.push(`<form method="POST" action="?/removeMember" class="inline-form svelte-102ap9s">`);
          push_element($$renderer2, "form", 74, 16);
          $$renderer2.push(`<input type="hidden" name="memberId"${attr("value", m.id)}/>`);
          push_element($$renderer2, "input", 75, 18);
          pop_element();
          $$renderer2.push(` <button class="btn-link danger svelte-102ap9s" type="submit">`);
          push_element($$renderer2, "button", 76, 18);
          $$renderer2.push(`削除</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`</tr>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></tbody>`);
        pop_element();
        $$renderer2.push(`</table>`);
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
//# sourceMappingURL=_page.svelte-Cf7wSM-J.js.map
