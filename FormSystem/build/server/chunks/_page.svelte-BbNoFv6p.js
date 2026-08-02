import { au as attr, ay as stringify, an as escape_html, at as ensure_array_like, az as attr_style, am as derived } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/analytics/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      const form = derived(() => data.form), stats = derived(() => data.stats), fieldStats = derived(() => data.fieldStats);
      const BAR_W = 600;
      const BAR_H = 120;
      const BAR_PAD = { top: 10, right: 10, bottom: 24, left: 32 };
      const dailyCounts = derived(() => stats().dailyCounts);
      const maxCount = derived(() => dailyCounts().length > 0 ? Math.max(...dailyCounts().map((d) => d.count), 1) : 1);
      const chartW = derived(() => BAR_W - BAR_PAD.left - BAR_PAD.right);
      const chartH = derived(() => BAR_H - BAR_PAD.top - BAR_PAD.bottom);
      const allDates = derived(() => (() => {
        const dates = [];
        const now = /* @__PURE__ */ new Date();
        for (let i = 29; i >= 0; i--) {
          const d = new Date(now);
          d.setDate(d.getDate() - i);
          dates.push(d.toISOString().slice(0, 10));
        }
        return dates;
      })());
      const countByDate = derived(() => new Map(dailyCounts().map((d) => [d.date, d.count])));
      const barWidth = derived(() => chartW() / 30);
      const PIE_R = 70;
      const PIE_CX = 90;
      const PIE_CY = 90;
      const STATUS_COLORS = {
        new: "#6366f1",
        in_review: "#f59e0b",
        approved: "#22c55e",
        rejected: "#ef4444",
        returned: "#8b5cf6"
      };
      const STATUS_LABELS = {
        new: "新規",
        in_review: "確認中",
        approved: "承認済",
        rejected: "却下",
        returned: "差し戻し"
      };
      const pieSlices = derived(() => (() => {
        const entries = Object.entries(stats().statusCounts);
        const total = entries.reduce((s, [, c]) => s + c, 0);
        if (total === 0) return [];
        const slices = [];
        let angle = -Math.PI / 2;
        for (const [key, count] of entries) {
          const ratio = count / total;
          const startAngle = angle;
          const endAngle = angle + ratio * 2 * Math.PI;
          const x1 = PIE_CX + PIE_R * Math.cos(startAngle);
          const y1 = PIE_CY + PIE_R * Math.sin(startAngle);
          const x2 = PIE_CX + PIE_R * Math.cos(endAngle);
          const y2 = PIE_CY + PIE_R * Math.sin(endAngle);
          const largeArc = ratio > 0.5 ? 1 : 0;
          const pathD = ratio >= 0.9999 ? (
            // 全体が1スライスの場合は円として描画
            `M ${PIE_CX} ${PIE_CY - PIE_R} A ${PIE_R} ${PIE_R} 0 1 1 ${PIE_CX - 1e-3} ${PIE_CY - PIE_R} Z`
          ) : `M ${PIE_CX} ${PIE_CY} L ${x1} ${y1} A ${PIE_R} ${PIE_R} 0 ${largeArc} 1 ${x2} ${y2} Z`;
          slices.push({
            key,
            count,
            color: STATUS_COLORS[key] ?? "#94a3b8",
            label: STATUS_LABELS[key] ?? key,
            startAngle,
            endAngle,
            pathD
          });
          angle = endAngle;
        }
        return slices;
      })());
      $$renderer2.push(`<div class="page svelte-1ud59ok">`);
      push_element($$renderer2, "div", 113, 0);
      $$renderer2.push(`<header class="page-header svelte-1ud59ok">`);
      push_element($$renderer2, "header", 114, 2);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(form().id)}`)} class="back-link svelte-1ud59ok">`);
      push_element($$renderer2, "a", 115, 4);
      $$renderer2.push(`← フォームビルダーに戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="page-title svelte-1ud59ok">`);
      push_element($$renderer2, "h1", 116, 4);
      $$renderer2.push(`${escape_html(form().title)} — アナリティクス</h1>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="analysis-links svelte-1ud59ok">`);
      push_element($$renderer2, "div", 120, 2);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(form().id)}/analytics/advanced`)} class="analysis-link svelte-1ud59ok">`);
      push_element($$renderer2, "a", 121, 4);
      $$renderer2.push(`🔬 高度な分析（異常検知・時系列）</a>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", `/forms/${stringify(form().id)}/analytics/cross-tab`)} class="analysis-link svelte-1ud59ok">`);
      push_element($$renderer2, "a", 122, 4);
      $$renderer2.push(`📊 クロス集計</a>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", `/forms/${stringify(form().id)}/analytics/clustering`)} class="analysis-link svelte-1ud59ok">`);
      push_element($$renderer2, "a", 123, 4);
      $$renderer2.push(`🔵 クラスタリング <span class="analysis-new svelte-1ud59ok">`);
      push_element($$renderer2, "span", 123, 85);
      $$renderer2.push(`#406</span>`);
      pop_element();
      $$renderer2.push(`</a>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", `/forms/${stringify(form().id)}/analytics/cohort`)} class="analysis-link svelte-1ud59ok">`);
      push_element($$renderer2, "a", 124, 4);
      $$renderer2.push(`📅 コホート分析 <span class="analysis-new svelte-1ud59ok">`);
      push_element($$renderer2, "span", 124, 80);
      $$renderer2.push(`#410</span>`);
      pop_element();
      $$renderer2.push(`</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-grid svelte-1ud59ok">`);
      push_element($$renderer2, "div", 128, 2);
      $$renderer2.push(`<div class="stat-card svelte-1ud59ok">`);
      push_element($$renderer2, "div", 129, 4);
      $$renderer2.push(`<span class="stat-icon svelte-1ud59ok">`);
      push_element($$renderer2, "span", 130, 6);
      $$renderer2.push(`👁</span>`);
      pop_element();
      $$renderer2.push(` <div class="stat-body svelte-1ud59ok">`);
      push_element($$renderer2, "div", 131, 6);
      $$renderer2.push(`<span class="stat-value svelte-1ud59ok">`);
      push_element($$renderer2, "span", 132, 8);
      $$renderer2.push(`${escape_html(stats().viewCount.toLocaleString())}</span>`);
      pop_element();
      $$renderer2.push(` <span class="stat-label svelte-1ud59ok">`);
      push_element($$renderer2, "span", 133, 8);
      $$renderer2.push(`表示回数</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-card svelte-1ud59ok">`);
      push_element($$renderer2, "div", 136, 4);
      $$renderer2.push(`<span class="stat-icon svelte-1ud59ok">`);
      push_element($$renderer2, "span", 137, 6);
      $$renderer2.push(`📥</span>`);
      pop_element();
      $$renderer2.push(` <div class="stat-body svelte-1ud59ok">`);
      push_element($$renderer2, "div", 138, 6);
      $$renderer2.push(`<span class="stat-value svelte-1ud59ok">`);
      push_element($$renderer2, "span", 139, 8);
      $$renderer2.push(`${escape_html(stats().entryCount.toLocaleString())}</span>`);
      pop_element();
      $$renderer2.push(` <span class="stat-label svelte-1ud59ok">`);
      push_element($$renderer2, "span", 140, 8);
      $$renderer2.push(`回答数</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-card svelte-1ud59ok">`);
      push_element($$renderer2, "div", 143, 4);
      $$renderer2.push(`<span class="stat-icon svelte-1ud59ok">`);
      push_element($$renderer2, "span", 144, 6);
      $$renderer2.push(`📊</span>`);
      pop_element();
      $$renderer2.push(` <div class="stat-body svelte-1ud59ok">`);
      push_element($$renderer2, "div", 145, 6);
      $$renderer2.push(`<span class="stat-value svelte-1ud59ok">`);
      push_element($$renderer2, "span", 146, 8);
      $$renderer2.push(`${escape_html(stats().responseRate !== null ? `${stats().responseRate}%` : "—")}</span>`);
      pop_element();
      $$renderer2.push(` <span class="stat-label svelte-1ud59ok">`);
      push_element($$renderer2, "span", 149, 8);
      $$renderer2.push(`回答率</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="charts-row svelte-1ud59ok">`);
      push_element($$renderer2, "div", 154, 2);
      $$renderer2.push(`<section class="section chart-section svelte-1ud59ok">`);
      push_element($$renderer2, "section", 156, 4);
      $$renderer2.push(`<h2 class="section-title svelte-1ud59ok">`);
      push_element($$renderer2, "h2", 157, 6);
      $$renderer2.push(`日別回答数（直近30日）</h2>`);
      pop_element();
      $$renderer2.push(` <div class="chart-wrap svelte-1ud59ok">`);
      push_element($$renderer2, "div", 158, 6);
      if (dailyCounts().length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="empty svelte-1ud59ok">`);
        push_element($$renderer2, "p", 160, 10);
        $$renderer2.push(`回答データがありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<svg viewBox="0 0 600 120" width="100%" class="bar-chart svelte-1ud59ok" role="img" aria-label="日別回答数棒グラフ">`);
        push_element($$renderer2, "svg", 162, 10);
        $$renderer2.push(`<text${attr("x", BAR_PAD.left - 4)}${attr("y", BAR_PAD.top + 4)} text-anchor="end" class="axis-label">`);
        push_element($$renderer2, "text", 164, 12);
        $$renderer2.push(`${escape_html(maxCount())}</text>`);
        pop_element();
        $$renderer2.push(`<text${attr("x", BAR_PAD.left - 4)}${attr("y", BAR_PAD.top + chartH() / 2 + 4)} text-anchor="end" class="axis-label">`);
        push_element($$renderer2, "text", 165, 12);
        $$renderer2.push(`${escape_html(Math.round(maxCount() / 2))}</text>`);
        pop_element();
        $$renderer2.push(`<text${attr("x", BAR_PAD.left - 4)}${attr("y", BAR_PAD.top + chartH() + 4)} text-anchor="end" class="axis-label">`);
        push_element($$renderer2, "text", 166, 12);
        $$renderer2.push(`0</text>`);
        pop_element();
        $$renderer2.push(`<line${attr("x1", BAR_PAD.left)}${attr("y1", BAR_PAD.top)}${attr("x2", BAR_PAD.left + chartW())}${attr("y2", BAR_PAD.top)} stroke="#f1f5f9" stroke-width="1">`);
        push_element($$renderer2, "line", 169, 12);
        $$renderer2.push(`</line>`);
        pop_element();
        $$renderer2.push(`<line${attr("x1", BAR_PAD.left)}${attr("y1", BAR_PAD.top + chartH() / 2)}${attr("x2", BAR_PAD.left + chartW())}${attr("y2", BAR_PAD.top + chartH() / 2)} stroke="#f1f5f9" stroke-width="1">`);
        push_element($$renderer2, "line", 170, 12);
        $$renderer2.push(`</line>`);
        pop_element();
        $$renderer2.push(`<line${attr("x1", BAR_PAD.left)}${attr("y1", BAR_PAD.top + chartH())}${attr("x2", BAR_PAD.left + chartW())}${attr("y2", BAR_PAD.top + chartH())} stroke="#e2e8f0" stroke-width="1">`);
        push_element($$renderer2, "line", 171, 12);
        $$renderer2.push(`</line>`);
        pop_element();
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(allDates());
        for (let i = 0, $$length = each_array.length; i < $$length; i++) {
          let date = each_array[i];
          const count = countByDate().get(date) ?? 0;
          const barH = count > 0 ? count / maxCount() * chartH() : 0;
          const x = BAR_PAD.left + i * barWidth();
          const y = BAR_PAD.top + chartH() - barH;
          if (count > 0) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<rect${attr("x", x + 1)}${attr("y", y)}${attr("width", barWidth() - 2)}${attr("height", barH)} fill="#6366f1" rx="2" opacity="0.85">`);
            push_element($$renderer2, "rect", 180, 16);
            $$renderer2.push(`<title>`);
            push_element($$renderer2, "title", 189, 18);
            $$renderer2.push(`${escape_html(date)}: ${escape_html(count)}件</title>`);
            pop_element();
            $$renderer2.push(`</rect>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]-->`);
          if (date.slice(8, 10) === "01" || i === 0 || i === 29) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<text${attr("x", x + barWidth() / 2)}${attr("y", BAR_H - 4)} text-anchor="middle" class="axis-label">`);
            push_element($$renderer2, "text", 194, 16);
            $$renderer2.push(`${escape_html(date.slice(5))}</text>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]--></svg>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</section>`);
      pop_element();
      $$renderer2.push(` <section class="section chart-section pie-section svelte-1ud59ok">`);
      push_element($$renderer2, "section", 203, 4);
      $$renderer2.push(`<h2 class="section-title svelte-1ud59ok">`);
      push_element($$renderer2, "h2", 204, 6);
      $$renderer2.push(`ステータス別</h2>`);
      pop_element();
      $$renderer2.push(` <div class="chart-wrap pie-wrap svelte-1ud59ok">`);
      push_element($$renderer2, "div", 205, 6);
      if (pieSlices().length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="empty svelte-1ud59ok">`);
        push_element($$renderer2, "p", 207, 10);
        $$renderer2.push(`回答データがありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<svg viewBox="0 0 200 180" class="pie-chart svelte-1ud59ok" role="img" aria-label="ステータス別円グラフ">`);
        push_element($$renderer2, "svg", 209, 10);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(pieSlices());
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let slice = each_array_1[$$index_1];
          $$renderer2.push(`<path${attr("d", slice.pathD)}${attr("fill", slice.color)} opacity="0.9">`);
          push_element($$renderer2, "path", 211, 14);
          $$renderer2.push(`<title>`);
          push_element($$renderer2, "title", 212, 16);
          $$renderer2.push(`${escape_html(slice.label)}: ${escape_html(slice.count)}件</title>`);
          pop_element();
          $$renderer2.push(`</path>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></svg>`);
        pop_element();
        $$renderer2.push(` <div class="pie-legend svelte-1ud59ok">`);
        push_element($$renderer2, "div", 216, 10);
        $$renderer2.push(`<!--[-->`);
        const each_array_2 = ensure_array_like(pieSlices());
        for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
          let slice = each_array_2[$$index_2];
          $$renderer2.push(`<div class="legend-item svelte-1ud59ok">`);
          push_element($$renderer2, "div", 218, 14);
          $$renderer2.push(`<span class="legend-dot svelte-1ud59ok"${attr_style(`background:${stringify(slice.color)}`)}>`);
          push_element($$renderer2, "span", 219, 16);
          $$renderer2.push(`</span>`);
          pop_element();
          $$renderer2.push(` <span class="legend-label svelte-1ud59ok">`);
          push_element($$renderer2, "span", 220, 16);
          $$renderer2.push(`${escape_html(slice.label)}</span>`);
          pop_element();
          $$renderer2.push(` <span class="legend-count svelte-1ud59ok">`);
          push_element($$renderer2, "span", 221, 16);
          $$renderer2.push(`${escape_html(slice.count)}</span>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(`</section>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <section class="section svelte-1ud59ok">`);
      push_element($$renderer2, "section", 231, 2);
      $$renderer2.push(`<h2 class="section-title svelte-1ud59ok">`);
      push_element($$renderer2, "h2", 232, 4);
      $$renderer2.push(`フィールド別集計</h2>`);
      pop_element();
      $$renderer2.push(` `);
      if (fieldStats().length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="empty svelte-1ud59ok">`);
        push_element($$renderer2, "p", 234, 6);
        $$renderer2.push(`集計対象のフィールドがありません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="field-list svelte-1ud59ok">`);
        push_element($$renderer2, "div", 236, 6);
        $$renderer2.push(`<!--[-->`);
        const each_array_3 = ensure_array_like(fieldStats());
        for (let $$index_4 = 0, $$length = each_array_3.length; $$index_4 < $$length; $$index_4++) {
          let field = each_array_3[$$index_4];
          $$renderer2.push(`<div class="field-card svelte-1ud59ok">`);
          push_element($$renderer2, "div", 238, 10);
          $$renderer2.push(`<div class="field-header svelte-1ud59ok">`);
          push_element($$renderer2, "div", 239, 12);
          $$renderer2.push(`<span class="field-label svelte-1ud59ok">`);
          push_element($$renderer2, "span", 240, 14);
          $$renderer2.push(`${escape_html(field.fieldLabel)}</span>`);
          pop_element();
          $$renderer2.push(` <span class="field-type svelte-1ud59ok">`);
          push_element($$renderer2, "span", 241, 14);
          $$renderer2.push(`${escape_html(field.fieldType)}</span>`);
          pop_element();
          $$renderer2.push(` <span class="field-count svelte-1ud59ok">`);
          push_element($$renderer2, "span", 242, 14);
          $$renderer2.push(`${escape_html(field.totalCount)}件</span>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` `);
          if (field.distribution && Object.keys(field.distribution).length > 0) {
            $$renderer2.push("<!--[0-->");
            const distEntries = Object.entries(field.distribution).sort((a, b) => b[1] - a[1]);
            const maxVal = Math.max(...distEntries.map(([, v]) => v), 1);
            $$renderer2.push(`<div class="dist-bars svelte-1ud59ok">`);
            push_element($$renderer2, "div", 248, 14);
            $$renderer2.push(`<!--[-->`);
            const each_array_4 = ensure_array_like(distEntries);
            for (let $$index_3 = 0, $$length2 = each_array_4.length; $$index_3 < $$length2; $$index_3++) {
              let [label, count] = each_array_4[$$index_3];
              const pct = Math.round(count / maxVal * 100);
              $$renderer2.push(`<div class="dist-row svelte-1ud59ok">`);
              push_element($$renderer2, "div", 251, 18);
              $$renderer2.push(`<span class="dist-label svelte-1ud59ok">`);
              push_element($$renderer2, "span", 252, 20);
              $$renderer2.push(`${escape_html(label)}</span>`);
              pop_element();
              $$renderer2.push(` <div class="dist-bar-wrap svelte-1ud59ok">`);
              push_element($$renderer2, "div", 253, 20);
              $$renderer2.push(`<div class="dist-bar svelte-1ud59ok"${attr_style(`width:${stringify(pct)}%`)}>`);
              push_element($$renderer2, "div", 254, 22);
              $$renderer2.push(`</div>`);
              pop_element();
              $$renderer2.push(`</div>`);
              pop_element();
              $$renderer2.push(` <span class="dist-count svelte-1ud59ok">`);
              push_element($$renderer2, "span", 256, 20);
              $$renderer2.push(`${escape_html(count)}</span>`);
              pop_element();
              $$renderer2.push(`</div>`);
              pop_element();
            }
            $$renderer2.push(`<!--]--></div>`);
            pop_element();
          } else if (field.distribution) {
            $$renderer2.push("<!--[1-->");
            $$renderer2.push(`<p class="empty-small svelte-1ud59ok">`);
            push_element($$renderer2, "p", 261, 14);
            $$renderer2.push(`回答なし</p>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></section>`);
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
//# sourceMappingURL=_page.svelte-BbNoFv6p.js.map
