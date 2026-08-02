import { an as escape_html, at as ensure_array_like, au as attr, ay as stringify } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/teams/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      $$renderer2.push(`<div class="page svelte-f7syns">`);
      push_element($$renderer2, "div", 12, 0);
      $$renderer2.push(`<div class="tool-links" style="margin-bottom:1rem;">`);
      push_element($$renderer2, "div", 13, 2);
      $$renderer2.push(`<a href="/workspaces" class="tool-link">`);
      push_element($$renderer2, "a", 14, 4);
      $$renderer2.push(`🏢 ワークスペース</a>`);
      pop_element();
      $$renderer2.push(` <a href="/announcements" class="tool-link">`);
      push_element($$renderer2, "a", 15, 4);
      $$renderer2.push(`📢 お知らせ管理</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <header class="page-header svelte-f7syns">`);
      push_element($$renderer2, "header", 17, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 18, 4);
      $$renderer2.push(`<h1 class="page-title svelte-f7syns">`);
      push_element($$renderer2, "h1", 19, 6);
      $$renderer2.push(`👥 チーム管理</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle svelte-f7syns">`);
      push_element($$renderer2, "p", 20, 6);
      $$renderer2.push(`ユーザーをチームにまとめて管理します</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <button class="btn btn-primary svelte-f7syns">`);
      push_element($$renderer2, "button", 22, 4);
      $$renderer2.push(`${escape_html("+ 新規チーム")}</button>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert alert-error svelte-f7syns">`);
        push_element($$renderer2, "div", 28, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="team-grid svelte-f7syns">`);
      push_element($$renderer2, "div", 49, 2);
      if (data.teams.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="empty svelte-f7syns">`);
        push_element($$renderer2, "p", 51, 6);
        $$renderer2.push(`チームがありません。上から作成してください。</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(data.teams);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let team = each_array[$$index];
          $$renderer2.push(`<div class="team-card svelte-f7syns">`);
          push_element($$renderer2, "div", 54, 8);
          $$renderer2.push(`<div class="team-body svelte-f7syns">`);
          push_element($$renderer2, "div", 55, 10);
          $$renderer2.push(`<h3 class="team-name svelte-f7syns">`);
          push_element($$renderer2, "h3", 56, 12);
          $$renderer2.push(`${escape_html(team.name)}</h3>`);
          pop_element();
          $$renderer2.push(` `);
          if (team.description) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<p class="team-desc svelte-f7syns">`);
            push_element($$renderer2, "p", 57, 34);
            $$renderer2.push(`${escape_html(team.description)}</p>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--> <p class="team-meta svelte-f7syns">`);
          push_element($$renderer2, "p", 58, 12);
          $$renderer2.push(`${escape_html(team.memberCount)} 名 · ${escape_html(team.createdAt.slice(0, 10))}</p>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <div class="team-footer svelte-f7syns">`);
          push_element($$renderer2, "div", 60, 10);
          $$renderer2.push(`<a${attr("href", `/teams/${stringify(team.id)}`)} class="btn btn-sm btn-outline svelte-f7syns">`);
          push_element($$renderer2, "a", 61, 12);
          $$renderer2.push(`メンバー管理</a>`);
          pop_element();
          $$renderer2.push(` <form method="POST" action="?/delete" class="inline-form svelte-f7syns">`);
          push_element($$renderer2, "form", 62, 12);
          $$renderer2.push(`<input type="hidden" name="id"${attr("value", team.id)}/>`);
          push_element($$renderer2, "input", 63, 14);
          pop_element();
          $$renderer2.push(` <button class="btn btn-sm btn-danger svelte-f7syns" type="submit">`);
          push_element($$renderer2, "button", 64, 14);
          $$renderer2.push(`削除</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(`</div>`);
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
//# sourceMappingURL=_page.svelte-D0_Fdpc5.js.map
