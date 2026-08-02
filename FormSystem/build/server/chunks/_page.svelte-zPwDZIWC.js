import { au as attr, ay as stringify, an as escape_html, at as ensure_array_like, av as attr_class } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/analytics/ranking/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      let scoreField = data.scoreField;
      let limit = data.limit;
      $$renderer2.push(`<div class="page svelte-t5a3y7">`);
      push_element($$renderer2, "div", 13, 0);
      $$renderer2.push(`<header class="page-header svelte-t5a3y7">`);
      push_element($$renderer2, "header", 14, 2);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.form.id)}/analytics`)} class="back-link svelte-t5a3y7">`);
      push_element($$renderer2, "a", 15, 4);
      $$renderer2.push(`← 分析</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="page-title svelte-t5a3y7">`);
      push_element($$renderer2, "h1", 16, 4);
      $$renderer2.push(`スコアランキング — ${escape_html(data.form.title)}</h1>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="card filter-card svelte-t5a3y7">`);
      push_element($$renderer2, "div", 19, 2);
      $$renderer2.push(`<form class="filter-form svelte-t5a3y7">`);
      push_element($$renderer2, "form", 20, 4);
      $$renderer2.push(`<label class="svelte-t5a3y7">`);
      push_element($$renderer2, "label", 21, 6);
      $$renderer2.push(`スコアフィールドID <input class="input svelte-t5a3y7" name="scoreField"${attr("value", scoreField)} placeholder="例: score, point, total"/>`);
      push_element($$renderer2, "input", 23, 8);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <label class="svelte-t5a3y7">`);
      push_element($$renderer2, "label", 26, 6);
      $$renderer2.push(`表示件数 <select class="select svelte-t5a3y7" name="limit">`);
      push_element($$renderer2, "select", 28, 8);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like([10, 20, 50, 100]);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let n = each_array[$$index];
        $$renderer2.option({ value: n, selected: n === limit }, ($$renderer3) => {
          push_element($$renderer3, "option", 30, 12);
          $$renderer3.push(`${escape_html(n)} 件`);
          pop_element();
        });
      }
      $$renderer2.push(`<!--]--></select>`);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <button class="btn btn-primary svelte-t5a3y7" type="submit">`);
      push_element($$renderer2, "button", 34, 6);
      $$renderer2.push(`適用</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card svelte-t5a3y7">`);
      push_element($$renderer2, "div", 38, 2);
      if (data.ranked.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="empty svelte-t5a3y7">`);
        push_element($$renderer2, "p", 40, 6);
        $$renderer2.push(`${escape_html(data.scoreField ? `フィールド「${data.scoreField}」のスコアデータがありません` : "スコアフィールドIDを入力してください")}</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<table class="rank-table svelte-t5a3y7">`);
        push_element($$renderer2, "table", 46, 6);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 47, 8);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 48, 10);
        $$renderer2.push(`<th class="svelte-t5a3y7">`);
        push_element($$renderer2, "th", 49, 12);
        $$renderer2.push(`順位</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-t5a3y7">`);
        push_element($$renderer2, "th", 50, 12);
        $$renderer2.push(`回答ID</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-t5a3y7">`);
        push_element($$renderer2, "th", 51, 12);
        $$renderer2.push(`スコア</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-t5a3y7">`);
        push_element($$renderer2, "th", 52, 12);
        $$renderer2.push(`送信日時</th>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 55, 8);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(data.ranked);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let r = each_array_1[$$index_1];
          $$renderer2.push(`<tr${attr_class("svelte-t5a3y7", void 0, { "top3": r.rank <= 3 })}>`);
          push_element($$renderer2, "tr", 57, 12);
          $$renderer2.push(`<td class="col-rank svelte-t5a3y7">`);
          push_element($$renderer2, "td", 58, 14);
          if (r.rank === 1) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`🥇`);
          } else if (r.rank === 2) {
            $$renderer2.push("<!--[1-->");
            $$renderer2.push(`🥈`);
          } else if (r.rank === 3) {
            $$renderer2.push("<!--[2-->");
            $$renderer2.push(`🥉`);
          } else {
            $$renderer2.push("<!--[-1-->");
            $$renderer2.push(`${escape_html(r.rank)}`);
          }
          $$renderer2.push(`<!--]--></td>`);
          pop_element();
          $$renderer2.push(`<td class="svelte-t5a3y7">`);
          push_element($$renderer2, "td", 61, 14);
          $$renderer2.push(`${escape_html(r.entryId)}</td>`);
          pop_element();
          $$renderer2.push(`<td class="col-score svelte-t5a3y7">`);
          push_element($$renderer2, "td", 62, 14);
          $$renderer2.push(`${escape_html(r.score)}</td>`);
          pop_element();
          $$renderer2.push(`<td class="svelte-t5a3y7">`);
          push_element($$renderer2, "td", 63, 14);
          $$renderer2.push(`${escape_html(r.submittedAt?.slice(0, 16) ?? "—")}</td>`);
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
//# sourceMappingURL=_page.svelte-zPwDZIWC.js.map
