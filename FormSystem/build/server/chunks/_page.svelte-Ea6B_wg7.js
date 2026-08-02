import { au as attr, ay as stringify, at as ensure_array_like, av as attr_class, an as escape_html, az as attr_style } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/analytics/clustering/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      const CLUSTER_COLORS = [
        "#6366f1",
        "#f59e0b",
        "#10b981",
        "#ef4444",
        "#8b5cf6",
        "#06b6d4",
        "#f97316",
        "#84cc16"
      ];
      function buildUrl(overrides) {
        const p = new URLSearchParams({ k: String(data.k), fields: data.selectedFields.join(",") });
        for (const [k, v] of Object.entries(overrides)) p.set(k, String(v));
        return `?${p}`;
      }
      $$renderer2.push(`<div class="page svelte-7z1yu9">`);
      push_element($$renderer2, "div", 27, 0);
      $$renderer2.push(`<div class="header">`);
      push_element($$renderer2, "div", 28, 2);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.form.id)}/analytics`)} class="back svelte-7z1yu9">`);
      push_element($$renderer2, "a", 29, 4);
      $$renderer2.push(`← アナリティクスに戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="title svelte-7z1yu9">`);
      push_element($$renderer2, "h1", 30, 4);
      $$renderer2.push(`🔵 回答データのクラスタリング <span class="badge svelte-7z1yu9">`);
      push_element($$renderer2, "span", 30, 39);
      $$renderer2.push(`#406</span>`);
      pop_element();
      $$renderer2.push(`</h1>`);
      pop_element();
      $$renderer2.push(` <p class="subtitle svelte-7z1yu9">`);
      push_element($$renderer2, "p", 31, 4);
      $$renderer2.push(`k-means法で回答者を自動的にグループ分けします。数値フィールドを選択してください。</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="settings-panel svelte-7z1yu9">`);
      push_element($$renderer2, "div", 35, 2);
      $$renderer2.push(`<div class="setting-row svelte-7z1yu9">`);
      push_element($$renderer2, "div", 36, 4);
      $$renderer2.push(`<label class="setting-label svelte-7z1yu9">`);
      push_element($$renderer2, "label", 37, 6);
      $$renderer2.push(`クラスター数 (k)</label>`);
      pop_element();
      $$renderer2.push(` <div class="k-btns svelte-7z1yu9">`);
      push_element($$renderer2, "div", 38, 6);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like([2, 3, 4, 5, 6]);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let n = each_array[$$index];
        $$renderer2.push(`<a${attr("href", buildUrl({ k: n }))}${attr_class("k-btn svelte-7z1yu9", void 0, { "active": data.k === n })}>`);
        push_element($$renderer2, "a", 40, 10);
        $$renderer2.push(`${escape_html(n)}</a>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="setting-row svelte-7z1yu9">`);
      push_element($$renderer2, "div", 44, 4);
      $$renderer2.push(`<label class="setting-label svelte-7z1yu9">`);
      push_element($$renderer2, "label", 45, 6);
      $$renderer2.push(`使用フィールド</label>`);
      pop_element();
      $$renderer2.push(` <div class="field-checks svelte-7z1yu9">`);
      push_element($$renderer2, "div", 46, 6);
      $$renderer2.push(`<!--[-->`);
      const each_array_1 = ensure_array_like(data.numericFields);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let f = each_array_1[$$index_1];
        $$renderer2.push(`<button type="button"${attr_class("field-chip svelte-7z1yu9", void 0, { "active": data.selectedFields.includes(f.name) })}>`);
        push_element($$renderer2, "button", 48, 10);
        $$renderer2.push(`${escape_html(f.label)}</button>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> `);
      if (data.numericFields.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="empty-note svelte-7z1yu9">`);
        push_element($$renderer2, "span", 56, 10);
        $$renderer2.push(`数値フィールドがありません</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="summary-row svelte-7z1yu9">`);
      push_element($$renderer2, "div", 63, 2);
      $$renderer2.push(`<div class="summary-card svelte-7z1yu9">`);
      push_element($$renderer2, "div", 64, 4);
      $$renderer2.push(`<div class="summary-num svelte-7z1yu9">`);
      push_element($$renderer2, "div", 65, 6);
      $$renderer2.push(`${escape_html(data.totalEntries)}</div>`);
      pop_element();
      $$renderer2.push(` <div class="summary-lbl svelte-7z1yu9">`);
      push_element($$renderer2, "div", 66, 6);
      $$renderer2.push(`総回答数</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="summary-card svelte-7z1yu9">`);
      push_element($$renderer2, "div", 68, 4);
      $$renderer2.push(`<div class="summary-num svelte-7z1yu9">`);
      push_element($$renderer2, "div", 69, 6);
      $$renderer2.push(`${escape_html(data.usedEntries)}</div>`);
      pop_element();
      $$renderer2.push(` <div class="summary-lbl svelte-7z1yu9">`);
      push_element($$renderer2, "div", 70, 6);
      $$renderer2.push(`分析対象</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="summary-card svelte-7z1yu9">`);
      push_element($$renderer2, "div", 72, 4);
      $$renderer2.push(`<div class="summary-num svelte-7z1yu9">`);
      push_element($$renderer2, "div", 73, 6);
      $$renderer2.push(`${escape_html(data.k)}</div>`);
      pop_element();
      $$renderer2.push(` <div class="summary-lbl svelte-7z1yu9">`);
      push_element($$renderer2, "div", 74, 6);
      $$renderer2.push(`クラスター数</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.silhouette !== null) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="summary-card svelte-7z1yu9">`);
        push_element($$renderer2, "div", 77, 6);
        $$renderer2.push(`<div${attr_class("summary-num svelte-7z1yu9", void 0, {
          "good": data.silhouette > 0.5,
          "fair": data.silhouette > 0.25 && data.silhouette <= 0.5
        })}>`);
        push_element($$renderer2, "div", 78, 8);
        $$renderer2.push(`${escape_html(data.silhouette)}</div>`);
        pop_element();
        $$renderer2.push(` <div class="summary-lbl svelte-7z1yu9">`);
        push_element($$renderer2, "div", 81, 8);
        $$renderer2.push(`Silhouette スコア</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.centers.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="empty-state svelte-7z1yu9">`);
        push_element($$renderer2, "div", 87, 4);
        if (data.numericFields.length === 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p>`);
          push_element($$renderer2, "p", 89, 8);
          $$renderer2.push(`数値フィールド（number / slider / spinner）がないため分析できません。</p>`);
          pop_element();
        } else if (data.selectedFields.length === 0) {
          $$renderer2.push("<!--[1-->");
          $$renderer2.push(`<p>`);
          push_element($$renderer2, "p", 91, 8);
          $$renderer2.push(`フィールドを選択してください。</p>`);
          pop_element();
        } else if (data.usedEntries < data.k) {
          $$renderer2.push("<!--[2-->");
          $$renderer2.push(`<p>`);
          push_element($$renderer2, "p", 93, 8);
          $$renderer2.push(`有効な回答数（${escape_html(data.usedEntries)}件）がクラスター数（${escape_html(data.k)}）未満のため分析できません。</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<p>`);
          push_element($$renderer2, "p", 95, 8);
          $$renderer2.push(`データが不足しています。</p>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="section svelte-7z1yu9">`);
        push_element($$renderer2, "div", 100, 4);
        $$renderer2.push(`<h2 class="section-title svelte-7z1yu9">`);
        push_element($$renderer2, "h2", 101, 6);
        $$renderer2.push(`クラスター重心（平均値）</h2>`);
        pop_element();
        $$renderer2.push(` <div class="table-wrap svelte-7z1yu9">`);
        push_element($$renderer2, "div", 102, 6);
        $$renderer2.push(`<table class="table svelte-7z1yu9">`);
        push_element($$renderer2, "table", 103, 8);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 104, 10);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 105, 12);
        $$renderer2.push(`<th class="svelte-7z1yu9">`);
        push_element($$renderer2, "th", 106, 14);
        $$renderer2.push(`クラスター</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-7z1yu9">`);
        push_element($$renderer2, "th", 107, 14);
        $$renderer2.push(`件数</th>`);
        pop_element();
        $$renderer2.push(`<!--[-->`);
        const each_array_2 = ensure_array_like(data.selectedFields);
        for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
          let f = each_array_2[$$index_2];
          $$renderer2.push(`<th class="svelte-7z1yu9">`);
          push_element($$renderer2, "th", 109, 16);
          $$renderer2.push(`${escape_html(data.numericFields.find((nf) => nf.name === f)?.label ?? f)}</th>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 113, 10);
        $$renderer2.push(`<!--[-->`);
        const each_array_3 = ensure_array_like(data.centers);
        for (let $$index_4 = 0, $$length = each_array_3.length; $$index_4 < $$length; $$index_4++) {
          let c = each_array_3[$$index_4];
          $$renderer2.push(`<tr class="svelte-7z1yu9">`);
          push_element($$renderer2, "tr", 115, 14);
          $$renderer2.push(`<td class="svelte-7z1yu9">`);
          push_element($$renderer2, "td", 116, 16);
          $$renderer2.push(`<span class="cluster-dot svelte-7z1yu9"${attr_style("", { background: CLUSTER_COLORS[c.label % CLUSTER_COLORS.length] })}>`);
          push_element($$renderer2, "span", 117, 18);
          $$renderer2.push(`</span>`);
          pop_element();
          $$renderer2.push(` グループ ${escape_html(c.label + 1)}</td>`);
          pop_element();
          $$renderer2.push(`<td class="num svelte-7z1yu9">`);
          push_element($$renderer2, "td", 120, 16);
          $$renderer2.push(`${escape_html(c.count)}</td>`);
          pop_element();
          $$renderer2.push(`<!--[-->`);
          const each_array_4 = ensure_array_like(data.selectedFields);
          for (let $$index_3 = 0, $$length2 = each_array_4.length; $$index_3 < $$length2; $$index_3++) {
            let f = each_array_4[$$index_3];
            $$renderer2.push(`<td class="num svelte-7z1yu9">`);
            push_element($$renderer2, "td", 122, 18);
            $$renderer2.push(`${escape_html(c.means[f] ?? "-")}</td>`);
            pop_element();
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
        $$renderer2.push(` <div class="section svelte-7z1yu9">`);
        push_element($$renderer2, "div", 132, 4);
        $$renderer2.push(`<h2 class="section-title svelte-7z1yu9">`);
        push_element($$renderer2, "h2", 133, 6);
        $$renderer2.push(`クラスター分布</h2>`);
        pop_element();
        $$renderer2.push(` <div class="dist-list svelte-7z1yu9">`);
        push_element($$renderer2, "div", 134, 6);
        $$renderer2.push(`<!--[-->`);
        const each_array_5 = ensure_array_like(data.centers);
        for (let $$index_5 = 0, $$length = each_array_5.length; $$index_5 < $$length; $$index_5++) {
          let c = each_array_5[$$index_5];
          const pct = data.usedEntries > 0 ? Math.round(c.count / data.usedEntries * 100) : 0;
          $$renderer2.push(`<div class="dist-row svelte-7z1yu9">`);
          push_element($$renderer2, "div", 137, 10);
          $$renderer2.push(`<span class="dist-label svelte-7z1yu9">`);
          push_element($$renderer2, "span", 138, 12);
          $$renderer2.push(`グループ ${escape_html(c.label + 1)}</span>`);
          pop_element();
          $$renderer2.push(` <div class="dist-bar-wrap svelte-7z1yu9">`);
          push_element($$renderer2, "div", 139, 12);
          $$renderer2.push(`<div class="dist-bar svelte-7z1yu9"${attr_style("", {
            width: `${stringify(pct)}%`,
            background: CLUSTER_COLORS[c.label % CLUSTER_COLORS.length]
          })}>`);
          push_element($$renderer2, "div", 140, 14);
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <span class="dist-count svelte-7z1yu9">`);
          push_element($$renderer2, "span", 142, 12);
          $$renderer2.push(`${escape_html(c.count)}件 (${escape_html(pct)}%)</span>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <div class="section svelte-7z1yu9">`);
        push_element($$renderer2, "div", 149, 4);
        $$renderer2.push(`<h2 class="section-title svelte-7z1yu9">`);
        push_element($$renderer2, "h2", 150, 6);
        $$renderer2.push(`回答一覧（クラスター別）</h2>`);
        pop_element();
        $$renderer2.push(` <div class="table-wrap svelte-7z1yu9">`);
        push_element($$renderer2, "div", 151, 6);
        $$renderer2.push(`<table class="table svelte-7z1yu9">`);
        push_element($$renderer2, "table", 152, 8);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 153, 10);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 154, 12);
        $$renderer2.push(`<th class="svelte-7z1yu9">`);
        push_element($$renderer2, "th", 155, 14);
        $$renderer2.push(`受付ID</th>`);
        pop_element();
        $$renderer2.push(`<th class="svelte-7z1yu9">`);
        push_element($$renderer2, "th", 156, 14);
        $$renderer2.push(`クラスター</th>`);
        pop_element();
        $$renderer2.push(`<!--[-->`);
        const each_array_6 = ensure_array_like(data.selectedFields);
        for (let $$index_6 = 0, $$length = each_array_6.length; $$index_6 < $$length; $$index_6++) {
          let f = each_array_6[$$index_6];
          $$renderer2.push(`<th class="svelte-7z1yu9">`);
          push_element($$renderer2, "th", 158, 16);
          $$renderer2.push(`${escape_html(data.numericFields.find((nf) => nf.name === f)?.label ?? f)}</th>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 162, 10);
        $$renderer2.push(`<!--[-->`);
        const each_array_7 = ensure_array_like(data.clusters);
        for (let $$index_8 = 0, $$length = each_array_7.length; $$index_8 < $$length; $$index_8++) {
          let row = each_array_7[$$index_8];
          $$renderer2.push(`<tr class="svelte-7z1yu9">`);
          push_element($$renderer2, "tr", 164, 14);
          $$renderer2.push(`<td class="svelte-7z1yu9">`);
          push_element($$renderer2, "td", 165, 16);
          $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.form.id)}/entries/${stringify(row.entryId)}`)} class="entry-link svelte-7z1yu9">`);
          push_element($$renderer2, "a", 165, 20);
          $$renderer2.push(`#${escape_html(row.entryId)}</a>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<td class="svelte-7z1yu9">`);
          push_element($$renderer2, "td", 166, 16);
          $$renderer2.push(`<span class="cluster-badge svelte-7z1yu9"${attr_style("", {
            background: CLUSTER_COLORS[row.label % CLUSTER_COLORS.length]
          })}>`);
          push_element($$renderer2, "span", 167, 18);
          $$renderer2.push(`グループ ${escape_html(row.label + 1)}</span>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<!--[-->`);
          const each_array_8 = ensure_array_like(data.selectedFields);
          for (let $$index_7 = 0, $$length2 = each_array_8.length; $$index_7 < $$length2; $$index_7++) {
            let f = each_array_8[$$index_7];
            $$renderer2.push(`<td class="num svelte-7z1yu9">`);
            push_element($$renderer2, "td", 172, 18);
            $$renderer2.push(`${escape_html(row.values[f] ?? "-")}</td>`);
            pop_element();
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
//# sourceMappingURL=_page.svelte-Ea6B_wg7.js.map
