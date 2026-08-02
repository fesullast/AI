import { au as attr, ay as stringify, an as escape_html, av as attr_class, at as ensure_array_like, az as attr_style, aA as bind_props } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/analytics/advanced/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 6, 0);
      $$renderer2.push(`<div class="mb-4">`);
      push_element($$renderer2, "div", 7, 2);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.form.id)}/analytics`)} class="text-sm text-gray-500 hover:underline">`);
      push_element($$renderer2, "a", 8, 4);
      $$renderer2.push(`← ${escape_html(data.form.title)} 分析</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <h1 class="text-2xl font-bold mb-2">`);
      push_element($$renderer2, "h1", 10, 2);
      $$renderer2.push(`高度な分析</h1>`);
      pop_element();
      $$renderer2.push(` <div class="tabs tabs-boxed mb-6">`);
      push_element($$renderer2, "div", 12, 2);
      $$renderer2.push(`<a${attr_class(`tab ${data.tab === "anomaly" ? "tab-active" : ""}`)} href="?tab=anomaly">`);
      push_element($$renderer2, "a", 13, 4);
      $$renderer2.push(`異常検知</a>`);
      pop_element();
      $$renderer2.push(` <a${attr_class(`tab ${data.tab === "keywords" ? "tab-active" : ""}`)} href="?tab=keywords">`);
      push_element($$renderer2, "a", 14, 4);
      $$renderer2.push(`キーワード抽出</a>`);
      pop_element();
      $$renderer2.push(` <a${attr_class(`tab ${data.tab === "timeseries" ? "tab-active" : ""}`)} href="?tab=timeseries">`);
      push_element($$renderer2, "a", 15, 4);
      $$renderer2.push(`時系列</a>`);
      pop_element();
      $$renderer2.push(` <a${attr_class(`tab ${data.tab === "funnel" ? "tab-active" : ""}`)} href="?tab=funnel">`);
      push_element($$renderer2, "a", 16, 4);
      $$renderer2.push(`ファネル</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.tab === "anomaly") {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="card bg-base-100 shadow">`);
        push_element($$renderer2, "div", 20, 4);
        $$renderer2.push(`<div class="card-body">`);
        push_element($$renderer2, "div", 21, 6);
        $$renderer2.push(`<h2 class="card-title text-base">`);
        push_element($$renderer2, "h2", 22, 8);
        $$renderer2.push(`異常値検知 (Z-score法)</h2>`);
        pop_element();
        $$renderer2.push(` `);
        if (data.numericFields.length === 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="alert alert-info text-sm">`);
          push_element($$renderer2, "div", 24, 10);
          $$renderer2.push(`数値フィールドがありません</div>`);
          pop_element();
        } else if (data.anomalies.length === 0) {
          $$renderer2.push("<!--[1-->");
          $$renderer2.push(`<div class="alert alert-success text-sm">`);
          push_element($$renderer2, "div", 26, 10);
          $$renderer2.push(`異常値は検出されませんでした</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<table class="table table-sm w-full">`);
          push_element($$renderer2, "table", 28, 10);
          $$renderer2.push(`<thead>`);
          push_element($$renderer2, "thead", 29, 12);
          $$renderer2.push(`<tr>`);
          push_element($$renderer2, "tr", 29, 19);
          $$renderer2.push(`<th>`);
          push_element($$renderer2, "th", 29, 23);
          $$renderer2.push(`回答ID</th>`);
          pop_element();
          $$renderer2.push(`<th>`);
          push_element($$renderer2, "th", 29, 36);
          $$renderer2.push(`フィールド</th>`);
          pop_element();
          $$renderer2.push(`<th>`);
          push_element($$renderer2, "th", 29, 50);
          $$renderer2.push(`値</th>`);
          pop_element();
          $$renderer2.push(`<th>`);
          push_element($$renderer2, "th", 29, 60);
          $$renderer2.push(`Zスコア</th>`);
          pop_element();
          $$renderer2.push(`<th>`);
          push_element($$renderer2, "th", 29, 73);
          $$renderer2.push(`重要度</th>`);
          pop_element();
          $$renderer2.push(`</tr>`);
          pop_element();
          $$renderer2.push(`</thead>`);
          pop_element();
          $$renderer2.push(`<tbody>`);
          push_element($$renderer2, "tbody", 30, 12);
          $$renderer2.push(`<!--[-->`);
          const each_array = ensure_array_like(data.anomalies);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let a = each_array[$$index];
            $$renderer2.push(`<tr>`);
            push_element($$renderer2, "tr", 32, 16);
            $$renderer2.push(`<td>`);
            push_element($$renderer2, "td", 33, 18);
            $$renderer2.push(`#${escape_html(a.entryId)}</td>`);
            pop_element();
            $$renderer2.push(`<td>`);
            push_element($$renderer2, "td", 34, 18);
            $$renderer2.push(`${escape_html(a.field)}</td>`);
            pop_element();
            $$renderer2.push(`<td>`);
            push_element($$renderer2, "td", 35, 18);
            $$renderer2.push(`${escape_html(a.value)}</td>`);
            pop_element();
            $$renderer2.push(`<td>`);
            push_element($$renderer2, "td", 36, 18);
            $$renderer2.push(`${escape_html(a.zScore?.toFixed(2) ?? "-")}</td>`);
            pop_element();
            $$renderer2.push(`<td>`);
            push_element($$renderer2, "td", 37, 18);
            $$renderer2.push(`<span${attr_class(`badge badge-sm ${a.severity === "high" ? "badge-error" : a.severity === "medium" ? "badge-warning" : "badge-info"}`)}>`);
            push_element($$renderer2, "span", 37, 22);
            $$renderer2.push(`${escape_html(a.severity)}</span>`);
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
      } else if (data.tab === "keywords") {
        $$renderer2.push("<!--[1-->");
        $$renderer2.push(`<div class="card bg-base-100 shadow">`);
        push_element($$renderer2, "div", 47, 4);
        $$renderer2.push(`<div class="card-body">`);
        push_element($$renderer2, "div", 48, 6);
        $$renderer2.push(`<h2 class="card-title text-base">`);
        push_element($$renderer2, "h2", 49, 8);
        $$renderer2.push(`頻出キーワード</h2>`);
        pop_element();
        $$renderer2.push(` `);
        if (data.textFields.length === 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="alert alert-info text-sm">`);
          push_element($$renderer2, "div", 51, 10);
          $$renderer2.push(`テキストフィールドがありません</div>`);
          pop_element();
        } else if (data.keywords.length === 0) {
          $$renderer2.push("<!--[1-->");
          $$renderer2.push(`<div class="alert text-sm">`);
          push_element($$renderer2, "div", 53, 10);
          $$renderer2.push(`キーワードがありません</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<div class="flex flex-wrap gap-2 mt-2">`);
          push_element($$renderer2, "div", 55, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(data.keywords);
          for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
            let kw = each_array_1[$$index_1];
            $$renderer2.push(`<span class="badge badge-lg"${attr_style("", {
              "font-size": `${stringify(Math.min(1.2, 0.7 + kw.count / 10))}rem`
            })}>`);
            push_element($$renderer2, "span", 57, 14);
            $$renderer2.push(`${escape_html(kw.keyword)} (${escape_html(kw.count)})</span>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else if (data.tab === "timeseries") {
        $$renderer2.push("<!--[2-->");
        $$renderer2.push(`<div class="card bg-base-100 shadow">`);
        push_element($$renderer2, "div", 67, 4);
        $$renderer2.push(`<div class="card-body">`);
        push_element($$renderer2, "div", 68, 6);
        $$renderer2.push(`<div class="flex gap-2 mb-4">`);
        push_element($$renderer2, "div", 69, 8);
        $$renderer2.push(`<a href="?tab=timeseries&amp;group=day"${attr_class(`btn btn-xs ${data.group === "day" ? "btn-primary" : "btn-ghost"}`)}>`);
        push_element($$renderer2, "a", 70, 10);
        $$renderer2.push(`日別</a>`);
        pop_element();
        $$renderer2.push(` <a href="?tab=timeseries&amp;group=week"${attr_class(`btn btn-xs ${data.group === "week" ? "btn-primary" : "btn-ghost"}`)}>`);
        push_element($$renderer2, "a", 71, 10);
        $$renderer2.push(`週別</a>`);
        pop_element();
        $$renderer2.push(` <a href="?tab=timeseries&amp;group=month"${attr_class(`btn btn-xs ${data.group === "month" ? "btn-primary" : "btn-ghost"}`)}>`);
        push_element($$renderer2, "a", 72, 10);
        $$renderer2.push(`月別</a>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <h2 class="card-title text-base">`);
        push_element($$renderer2, "h2", 74, 8);
        $$renderer2.push(`時系列分析</h2>`);
        pop_element();
        $$renderer2.push(` `);
        if (data.timeSeries.length === 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="alert text-sm">`);
          push_element($$renderer2, "div", 76, 10);
          $$renderer2.push(`データがありません</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          const maxCount = Math.max(...data.timeSeries.map((t) => t.count), 1);
          $$renderer2.push(`<div class="space-y-1 mt-2">`);
          push_element($$renderer2, "div", 79, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_2 = ensure_array_like(data.timeSeries);
          for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
            let ts = each_array_2[$$index_2];
            $$renderer2.push(`<div class="flex gap-2 items-center">`);
            push_element($$renderer2, "div", 81, 14);
            $$renderer2.push(`<span class="text-xs text-gray-500 w-24 flex-shrink-0">`);
            push_element($$renderer2, "span", 82, 16);
            $$renderer2.push(`${escape_html(ts.period)}</span>`);
            pop_element();
            $$renderer2.push(` <div class="flex-1 bg-base-200 rounded"${attr_style("", { height: "18px" })}>`);
            push_element($$renderer2, "div", 83, 16);
            $$renderer2.push(`<div class="bg-primary rounded"${attr_style("", {
              height: "18px",
              width: `${stringify((ts.count / maxCount * 100).toFixed(0))}%`
            })}>`);
            push_element($$renderer2, "div", 84, 18);
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <span class="text-xs w-8 text-right">`);
            push_element($$renderer2, "span", 86, 16);
            $$renderer2.push(`${escape_html(ts.count)}</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else if (data.tab === "funnel") {
        $$renderer2.push("<!--[3-->");
        $$renderer2.push(`<div class="card bg-base-100 shadow">`);
        push_element($$renderer2, "div", 95, 4);
        $$renderer2.push(`<div class="card-body">`);
        push_element($$renderer2, "div", 96, 6);
        $$renderer2.push(`<h2 class="card-title text-base">`);
        push_element($$renderer2, "h2", 97, 8);
        $$renderer2.push(`ファネル分析</h2>`);
        pop_element();
        $$renderer2.push(` `);
        if (data.funnel.length === 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="alert alert-info text-sm">`);
          push_element($$renderer2, "div", 99, 10);
          $$renderer2.push(`ページビューデータがありません（多ページフォームのページビューが記録されると表示されます）</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          const maxReached = Math.max(...data.funnel.map((f) => f.reached), 1);
          $$renderer2.push(`<!--[-->`);
          const each_array_3 = ensure_array_like(data.funnel);
          for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
            let f = each_array_3[$$index_3];
            $$renderer2.push(`<div class="mb-2">`);
            push_element($$renderer2, "div", 103, 12);
            $$renderer2.push(`<div class="flex justify-between text-sm mb-1">`);
            push_element($$renderer2, "div", 104, 14);
            $$renderer2.push(`<span>`);
            push_element($$renderer2, "span", 105, 16);
            $$renderer2.push(`ページ ${escape_html(f.page + 1)}</span>`);
            pop_element();
            $$renderer2.push(` <span>`);
            push_element($$renderer2, "span", 106, 16);
            $$renderer2.push(`${escape_html(f.reached)}件 (離脱率 ${escape_html(f.dropRate)}%)</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(` <progress class="progress progress-primary w-full"${attr("value", f.reached)}${attr("max", maxReached)}>`);
            push_element($$renderer2, "progress", 108, 14);
            $$renderer2.push(`</progress>`);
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
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      bind_props($$props, { data });
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-CvBrkPVU.js.map
