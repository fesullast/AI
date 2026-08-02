import { au as attr, ay as stringify, at as ensure_array_like, av as attr_class, an as escape_html, az as attr_style } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/analytics/cohort/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      const MAX_BAR = data.cohorts.length > 0 ? Math.max(...data.cohorts.map((c) => c.count), 1) : 1;
      function buildUrl(overrides) {
        const p = new URLSearchParams({
          g: data.granularity,
          field: data.groupField,
          metric: data.metricField
        });
        for (const [k, v] of Object.entries(overrides)) p.set(k, v);
        return `?${p}`;
      }
      const GROUP_COLORS = [
        "#6366f1",
        "#f59e0b",
        "#10b981",
        "#ef4444",
        "#8b5cf6",
        "#06b6d4",
        "#f97316",
        "#84cc16",
        "#ec4899",
        "#14b8a6",
        "#a855f7",
        "#eab308"
      ];
      $$renderer2.push(`<div class="page svelte-1cbbuyq">`);
      push_element($$renderer2, "div", 27, 0);
      $$renderer2.push(`<div class="header">`);
      push_element($$renderer2, "div", 28, 2);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.form.id)}/analytics`)} class="back svelte-1cbbuyq">`);
      push_element($$renderer2, "a", 29, 4);
      $$renderer2.push(`← アナリティクスに戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="title svelte-1cbbuyq">`);
      push_element($$renderer2, "h1", 30, 4);
      $$renderer2.push(`📅 コホート分析 <span class="badge svelte-1cbbuyq">`);
      push_element($$renderer2, "span", 30, 32);
      $$renderer2.push(`#410</span>`);
      pop_element();
      $$renderer2.push(`</h1>`);
      pop_element();
      $$renderer2.push(` <p class="subtitle svelte-1cbbuyq">`);
      push_element($$renderer2, "p", 31, 4);
      $$renderer2.push(`回答時期・属性でコホートを形成し、承認率・件数などを比較します。</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="filter-panel svelte-1cbbuyq">`);
      push_element($$renderer2, "div", 35, 2);
      $$renderer2.push(`<div class="filter-row svelte-1cbbuyq">`);
      push_element($$renderer2, "div", 36, 4);
      $$renderer2.push(`<span class="filter-label svelte-1cbbuyq">`);
      push_element($$renderer2, "span", 37, 6);
      $$renderer2.push(`期間粒度</span>`);
      pop_element();
      $$renderer2.push(` <div class="seg svelte-1cbbuyq">`);
      push_element($$renderer2, "div", 38, 6);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like([["week", "週次"], ["month", "月次"], ["quarter", "四半期"]]);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let [v, lbl] = each_array[$$index];
        $$renderer2.push(`<a${attr("href", buildUrl({ g: v }))}${attr_class("seg-btn svelte-1cbbuyq", void 0, { "active": data.granularity === v })}>`);
        push_element($$renderer2, "a", 40, 10);
        $$renderer2.push(`${escape_html(lbl)}</a>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.groupableFields.length > 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="filter-row svelte-1cbbuyq">`);
        push_element($$renderer2, "div", 46, 6);
        $$renderer2.push(`<span class="filter-label svelte-1cbbuyq">`);
        push_element($$renderer2, "span", 47, 8);
        $$renderer2.push(`属性フィールド</span>`);
        pop_element();
        $$renderer2.push(` <select class="select svelte-1cbbuyq">`);
        push_element($$renderer2, "select", 48, 8);
        $$renderer2.option({ value: "" }, ($$renderer3) => {
          push_element($$renderer3, "option", 49, 10);
          $$renderer3.push(`（なし）`);
          pop_element();
        });
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(data.groupableFields);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let f = each_array_1[$$index_1];
          $$renderer2.option({ value: f.name, selected: data.groupField === f.name }, ($$renderer3) => {
            push_element($$renderer3, "option", 51, 12);
            $$renderer3.push(`${escape_html(f.label)}`);
            pop_element();
          });
        }
        $$renderer2.push(`<!--]--></select>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.metricFields.length > 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="filter-row svelte-1cbbuyq">`);
        push_element($$renderer2, "div", 58, 6);
        $$renderer2.push(`<span class="filter-label svelte-1cbbuyq">`);
        push_element($$renderer2, "span", 59, 8);
        $$renderer2.push(`数値メトリクス</span>`);
        pop_element();
        $$renderer2.push(` <select class="select svelte-1cbbuyq">`);
        push_element($$renderer2, "select", 60, 8);
        $$renderer2.option({ value: "" }, ($$renderer3) => {
          push_element($$renderer3, "option", 61, 10);
          $$renderer3.push(`（なし）`);
          pop_element();
        });
        $$renderer2.push(`<!--[-->`);
        const each_array_2 = ensure_array_like(data.metricFields);
        for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
          let f = each_array_2[$$index_2];
          $$renderer2.option({ value: f.name, selected: data.metricField === f.name }, ($$renderer3) => {
            push_element($$renderer3, "option", 63, 12);
            $$renderer3.push(`${escape_html(f.label)}`);
            pop_element();
          });
        }
        $$renderer2.push(`<!--]--></select>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div class="summary-row svelte-1cbbuyq">`);
      push_element($$renderer2, "div", 71, 2);
      $$renderer2.push(`<div class="summary-card svelte-1cbbuyq">`);
      push_element($$renderer2, "div", 72, 4);
      $$renderer2.push(`<div class="summary-num svelte-1cbbuyq">`);
      push_element($$renderer2, "div", 73, 6);
      $$renderer2.push(`${escape_html(data.totalEntries)}</div>`);
      pop_element();
      $$renderer2.push(` <div class="summary-lbl svelte-1cbbuyq">`);
      push_element($$renderer2, "div", 74, 6);
      $$renderer2.push(`総回答数</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="summary-card svelte-1cbbuyq">`);
      push_element($$renderer2, "div", 76, 4);
      $$renderer2.push(`<div class="summary-num svelte-1cbbuyq">`);
      push_element($$renderer2, "div", 77, 6);
      $$renderer2.push(`${escape_html(data.cohorts.length)}</div>`);
      pop_element();
      $$renderer2.push(` <div class="summary-lbl svelte-1cbbuyq">`);
      push_element($$renderer2, "div", 78, 6);
      $$renderer2.push(`コホート数</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.cohorts.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="empty-state svelte-1cbbuyq">`);
        push_element($$renderer2, "div", 83, 4);
        $$renderer2.push(`回答データがありません。</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="section svelte-1cbbuyq">`);
        push_element($$renderer2, "div", 87, 4);
        $$renderer2.push(`<h2 class="section-title svelte-1cbbuyq">`);
        push_element($$renderer2, "h2", 88, 6);
        $$renderer2.push(`回答件数推移</h2>`);
        pop_element();
        $$renderer2.push(` <div class="bar-chart svelte-1cbbuyq">`);
        push_element($$renderer2, "div", 89, 6);
        $$renderer2.push(`<!--[-->`);
        const each_array_3 = ensure_array_like(data.cohorts);
        for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
          let c = each_array_3[$$index_3];
          const h = Math.max(4, Math.round(c.count / MAX_BAR * 120));
          $$renderer2.push(`<div class="bar-col svelte-1cbbuyq">`);
          push_element($$renderer2, "div", 92, 10);
          $$renderer2.push(`<div class="bar-num svelte-1cbbuyq">`);
          push_element($$renderer2, "div", 93, 12);
          $$renderer2.push(`${escape_html(c.count)}</div>`);
          pop_element();
          $$renderer2.push(` <div class="bar svelte-1cbbuyq"${attr("title", `${stringify(c.label)}: ${stringify(c.count)}件`)}${attr_style("", { height: `${stringify(h)}px` })}>`);
          push_element($$renderer2, "div", 94, 12);
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <div class="bar-lbl svelte-1cbbuyq">`);
          push_element($$renderer2, "div", 95, 12);
          $$renderer2.push(`${escape_html(c.label.slice(-5))}</div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <div class="section svelte-1cbbuyq">`);
        push_element($$renderer2, "div", 102, 4);
        $$renderer2.push(`<h2 class="section-title svelte-1cbbuyq">`);
        push_element($$renderer2, "h2", 103, 6);
        $$renderer2.push(`コホート一覧</h2>`);
        pop_element();
        $$renderer2.push(` <div class="table-wrap svelte-1cbbuyq">`);
        push_element($$renderer2, "div", 104, 6);
        $$renderer2.push(`<table class="table svelte-1cbbuyq">`);
        push_element($$renderer2, "table", 105, 8);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 106, 10);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 107, 12);
        $$renderer2.push(`<th class="svelte-1cbbuyq">`);
        push_element($$renderer2, "th", 108, 14);
        $$renderer2.push(`期間</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-1cbbuyq">`);
        push_element($$renderer2, "th", 109, 14);
        $$renderer2.push(`件数</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-1cbbuyq">`);
        push_element($$renderer2, "th", 110, 14);
        $$renderer2.push(`承認済</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-1cbbuyq">`);
        push_element($$renderer2, "th", 111, 14);
        $$renderer2.push(`却下</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-1cbbuyq">`);
        push_element($$renderer2, "th", 112, 14);
        $$renderer2.push(`承認率</th>`);
        pop_element();
        if (data.metricField) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<th class="svelte-1cbbuyq">`);
          push_element($$renderer2, "th", 114, 16);
          $$renderer2.push(`平均 (${escape_html(data.metricFields.find((f) => f.name === data.metricField)?.label ?? data.metricField)})</th>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
        if (data.allGroupValues.length > 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<!--[-->`);
          const each_array_4 = ensure_array_like(data.allGroupValues.slice(0, 6));
          for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
            let gv = each_array_4[$$index_4];
            $$renderer2.push(`<th class="gv-th svelte-1cbbuyq">`);
            push_element($$renderer2, "th", 118, 18);
            $$renderer2.push(`${escape_html(gv)}</th>`);
            pop_element();
          }
          $$renderer2.push(`<!--]-->`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 123, 10);
        $$renderer2.push(`<!--[-->`);
        const each_array_5 = ensure_array_like(data.cohorts);
        for (let $$index_6 = 0, $$length = each_array_5.length; $$index_6 < $$length; $$index_6++) {
          let c = each_array_5[$$index_6];
          $$renderer2.push(`<tr class="svelte-1cbbuyq">`);
          push_element($$renderer2, "tr", 125, 14);
          $$renderer2.push(`<td class="period-cell svelte-1cbbuyq">`);
          push_element($$renderer2, "td", 126, 16);
          $$renderer2.push(`${escape_html(c.label)}</td>`);
          pop_element();
          $$renderer2.push(`<td class="num svelte-1cbbuyq">`);
          push_element($$renderer2, "td", 127, 16);
          $$renderer2.push(`${escape_html(c.count)}</td>`);
          pop_element();
          $$renderer2.push(`<td class="num approved svelte-1cbbuyq">`);
          push_element($$renderer2, "td", 128, 16);
          $$renderer2.push(`${escape_html(c.approved)}</td>`);
          pop_element();
          $$renderer2.push(`<td class="num rejected svelte-1cbbuyq">`);
          push_element($$renderer2, "td", 129, 16);
          $$renderer2.push(`${escape_html(c.rejected)}</td>`);
          pop_element();
          $$renderer2.push(`<td class="num svelte-1cbbuyq">`);
          push_element($$renderer2, "td", 130, 16);
          $$renderer2.push(`<span class="rate-bar-wrap svelte-1cbbuyq">`);
          push_element($$renderer2, "span", 131, 18);
          $$renderer2.push(`<span class="rate-bar svelte-1cbbuyq"${attr_style("", { width: `${stringify(c.approvalRate)}%` })}>`);
          push_element($$renderer2, "span", 132, 20);
          $$renderer2.push(`</span>`);
          pop_element();
          $$renderer2.push(` <span class="rate-num svelte-1cbbuyq">`);
          push_element($$renderer2, "span", 133, 20);
          $$renderer2.push(`${escape_html(c.approvalRate)}%</span>`);
          pop_element();
          $$renderer2.push(`</span>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          if (data.metricField) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<td class="num svelte-1cbbuyq">`);
            push_element($$renderer2, "td", 137, 18);
            $$renderer2.push(`${escape_html(c.metricAvg ?? "-")}</td>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]-->`);
          if (data.allGroupValues.length > 0) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<!--[-->`);
            const each_array_6 = ensure_array_like(data.allGroupValues.slice(0, 6));
            for (let $$index_5 = 0, $$length2 = each_array_6.length; $$index_5 < $$length2; $$index_5++) {
              let gv = each_array_6[$$index_5];
              $$renderer2.push(`<td class="num svelte-1cbbuyq">`);
              push_element($$renderer2, "td", 141, 20);
              $$renderer2.push(`${escape_html(c.groupCounts[gv] ?? 0)}</td>`);
              pop_element();
            }
            $$renderer2.push(`<!--]-->`);
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></tr>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></tbody>`);
        pop_element();
        $$renderer2.push(`</table>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` `);
        if (data.allGroupValues.length > 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="section svelte-1cbbuyq">`);
          push_element($$renderer2, "div", 153, 6);
          $$renderer2.push(`<h2 class="section-title svelte-1cbbuyq">`);
          push_element($$renderer2, "h2", 154, 8);
          $$renderer2.push(`属性別内訳</h2>`);
          pop_element();
          $$renderer2.push(` <div class="cohort-heatmap svelte-1cbbuyq">`);
          push_element($$renderer2, "div", 155, 8);
          $$renderer2.push(`<!--[-->`);
          const each_array_7 = ensure_array_like(data.cohorts.slice(-12));
          for (let $$index_8 = 0, $$length = each_array_7.length; $$index_8 < $$length; $$index_8++) {
            let c = each_array_7[$$index_8];
            $$renderer2.push(`<div class="heatmap-row svelte-1cbbuyq">`);
            push_element($$renderer2, "div", 157, 12);
            $$renderer2.push(`<span class="hm-period svelte-1cbbuyq">`);
            push_element($$renderer2, "span", 158, 14);
            $$renderer2.push(`${escape_html(c.label)}</span>`);
            pop_element();
            $$renderer2.push(` <div class="hm-bars svelte-1cbbuyq">`);
            push_element($$renderer2, "div", 159, 14);
            $$renderer2.push(`<!--[-->`);
            const each_array_8 = ensure_array_like(data.allGroupValues.slice(0, 8));
            for (let gi = 0, $$length2 = each_array_8.length; gi < $$length2; gi++) {
              let gv = each_array_8[gi];
              const cnt = c.groupCounts[gv] ?? 0;
              const pct = c.count > 0 ? Math.round(cnt / c.count * 100) : 0;
              $$renderer2.push(`<div class="hm-seg svelte-1cbbuyq"${attr("title", `${stringify(gv)}: ${stringify(cnt)}件 (${stringify(pct)}%)`)}${attr_style("", {
                width: `${stringify(pct || 0)}%`,
                background: GROUP_COLORS[gi % GROUP_COLORS.length]
              })}>`);
              push_element($$renderer2, "div", 163, 18);
              $$renderer2.push(`</div>`);
              pop_element();
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
            $$renderer2.push(` <span class="hm-total svelte-1cbbuyq">`);
            push_element($$renderer2, "span", 168, 14);
            $$renderer2.push(`${escape_html(c.count)}件</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--> <div class="hm-legend svelte-1cbbuyq">`);
          push_element($$renderer2, "div", 172, 10);
          $$renderer2.push(`<!--[-->`);
          const each_array_9 = ensure_array_like(data.allGroupValues.slice(0, 8));
          for (let gi = 0, $$length = each_array_9.length; gi < $$length; gi++) {
            let gv = each_array_9[gi];
            $$renderer2.push(`<span class="legend-item svelte-1cbbuyq">`);
            push_element($$renderer2, "span", 174, 14);
            $$renderer2.push(`<span class="legend-dot svelte-1cbbuyq"${attr_style("", { background: GROUP_COLORS[gi % GROUP_COLORS.length] })}>`);
            push_element($$renderer2, "span", 175, 16);
            $$renderer2.push(`</span>`);
            pop_element();
            $$renderer2.push(` ${escape_html(gv)}</span>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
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
//# sourceMappingURL=_page.svelte-Cn5UG7zL.js.map
