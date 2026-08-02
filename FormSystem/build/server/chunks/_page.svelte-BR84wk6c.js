import { aC as head, an as escape_html, at as ensure_array_like, au as attr, av as attr_class, aE as clsx, ay as stringify } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/approval/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      let selected = [];
      function summarize(dataJson) {
        if (!dataJson) return "(データなし)";
        const entries = Object.entries(dataJson).slice(0, 3);
        return entries.map(([k, v]) => `${k}: ${String(v).slice(0, 20)}`).join(" / ");
      }
      head("3j2urt", $$renderer2, ($$renderer3) => {
        $$renderer3.title(($$renderer4) => {
          $$renderer4.push(`<title>承認キュー</title>`);
        });
      });
      $$renderer2.push(`<div class="page svelte-3j2urt">`);
      push_element($$renderer2, "div", 32, 0);
      $$renderer2.push(`<a href="/forms" class="back-link">`);
      push_element($$renderer2, "a", 33, 2);
      $$renderer2.push(`← フォーム管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="title svelte-3j2urt">`);
      push_element($$renderer2, "h1", 34, 2);
      $$renderer2.push(`承認申請キュー</h1>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.entries.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="empty svelte-3j2urt">`);
        push_element($$renderer2, "div", 37, 4);
        $$renderer2.push(`承認待ちの回答はありません。</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="toolbar svelte-3j2urt">`);
        push_element($$renderer2, "div", 39, 4);
        $$renderer2.push(`<span class="count svelte-3j2urt">`);
        push_element($$renderer2, "span", 40, 6);
        $$renderer2.push(`${escape_html(data.entries.length)}件 承認待ち</span>`);
        pop_element();
        $$renderer2.push(` `);
        if (selected.length > 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<form method="POST" action="?/approve" class="inline svelte-3j2urt">`);
          push_element($$renderer2, "form", 42, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array = ensure_array_like(selected);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let id = each_array[$$index];
            $$renderer2.push(`<input type="hidden" name="ids"${attr("value", id)}/>`);
            push_element($$renderer2, "input", 43, 32);
            pop_element();
          }
          $$renderer2.push(`<!--]--> <button type="submit" class="btn-approve svelte-3j2urt">`);
          push_element($$renderer2, "button", 44, 10);
          $$renderer2.push(`✅ 選択を承認 (${escape_html(selected.length)})</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(` <button class="btn-reject svelte-3j2urt">`);
          push_element($$renderer2, "button", 46, 8);
          $$renderer2.push(`❌ 選択を却下 (${escape_html(selected.length)})</button>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(` <table class="table svelte-3j2urt">`);
        push_element($$renderer2, "table", 50, 4);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 51, 6);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 52, 8);
        $$renderer2.push(`<th class="svelte-3j2urt">`);
        push_element($$renderer2, "th", 53, 10);
        $$renderer2.push(`<input type="checkbox"/>`);
        push_element($$renderer2, "input", 53, 14);
        pop_element();
        $$renderer2.push(`</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-3j2urt">`);
        push_element($$renderer2, "th", 54, 10);
        $$renderer2.push(`ID</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-3j2urt">`);
        push_element($$renderer2, "th", 55, 10);
        $$renderer2.push(`フォーム</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-3j2urt">`);
        push_element($$renderer2, "th", 56, 10);
        $$renderer2.push(`内容（抜粋）</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-3j2urt">`);
        push_element($$renderer2, "th", 57, 10);
        $$renderer2.push(`送信日時</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-3j2urt">`);
        push_element($$renderer2, "th", 58, 10);
        $$renderer2.push(`承認期限</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-3j2urt">`);
        push_element($$renderer2, "th", 59, 10);
        $$renderer2.push(`操作</th>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 62, 6);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(data.entries);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let entry = each_array_1[$$index_1];
          $$renderer2.push(`<tr${attr_class("svelte-3j2urt", void 0, {
            "selected": selected.includes(entry.id),
            "overdue": entry.isOverdue
          })}>`);
          push_element($$renderer2, "tr", 64, 10);
          $$renderer2.push(`<td class="svelte-3j2urt">`);
          push_element($$renderer2, "td", 65, 12);
          $$renderer2.push(`<input type="checkbox"${attr("checked", selected.includes(entry.id), true)}/>`);
          push_element($$renderer2, "input", 65, 16);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<td class="svelte-3j2urt">`);
          push_element($$renderer2, "td", 66, 12);
          $$renderer2.push(`#${escape_html(entry.id)}</td>`);
          pop_element();
          $$renderer2.push(`<td class="svelte-3j2urt">`);
          push_element($$renderer2, "td", 67, 12);
          $$renderer2.push(`${escape_html(entry.formTitle ?? `フォーム#${entry.formId}`)}</td>`);
          pop_element();
          $$renderer2.push(`<td class="summary svelte-3j2urt">`);
          push_element($$renderer2, "td", 68, 12);
          $$renderer2.push(`${escape_html(summarize(entry.dataJson))}</td>`);
          pop_element();
          $$renderer2.push(`<td class="svelte-3j2urt">`);
          push_element($$renderer2, "td", 69, 12);
          $$renderer2.push(`${escape_html(entry.submittedAt?.slice(0, 16) ?? "")}</td>`);
          pop_element();
          $$renderer2.push(`<td class="svelte-3j2urt">`);
          push_element($$renderer2, "td", 70, 12);
          if (entry.deadlineAt) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<span${attr_class(clsx(entry.isOverdue ? "deadline-over" : "deadline-ok"), "svelte-3j2urt")}>`);
            push_element($$renderer2, "span", 72, 16);
            $$renderer2.push(`${escape_html(entry.isOverdue ? "⚠️ 期限超過" : "")}
                  ${escape_html(entry.deadlineAt.slice(0, 16))}</span>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
            $$renderer2.push(`<span class="no-deadline svelte-3j2urt">`);
            push_element($$renderer2, "span", 77, 16);
            $$renderer2.push(`-</span>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></td>`);
          pop_element();
          $$renderer2.push(`<td class="svelte-3j2urt">`);
          push_element($$renderer2, "td", 80, 12);
          $$renderer2.push(`<a${attr("href", `/forms/${stringify(entry.formId)}/entries/${stringify(entry.id)}`)} class="link svelte-3j2urt">`);
          push_element($$renderer2, "a", 81, 14);
          $$renderer2.push(`詳細</a>`);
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
//# sourceMappingURL=_page.svelte-BR84wk6c.js.map
