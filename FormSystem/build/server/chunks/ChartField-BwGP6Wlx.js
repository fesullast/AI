import { an as escape_html, at as ensure_array_like, au as attr, ay as stringify, am as derived } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

ChartField[FILENAME] = "src/lib/components/ChartField.svelte";
function ChartField($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { field, values = {} } = $$props;
      const DEFAULT_COLORS = [
        "#4f46e5",
        "#10b981",
        "#f59e0b",
        "#ef4444",
        "#8b5cf6",
        "#06b6d4",
        "#ec4899",
        "#84cc16",
        "#f97316",
        "#14b8a6"
      ];
      const YTICKS = [0, 0.25, 0.5, 0.75, 1];
      const labels = derived(() => field.dataMode === "fields" && field.valueFields?.length ? field.labelFields ?? field.valueFields : field.chartLabels ?? []);
      const toFinite = (x) => {
        const n = Number(x);
        return Number.isFinite(n) ? n : 0;
      };
      const vals = derived(() => field.dataMode === "fields" && field.valueFields?.length ? field.valueFields.map((fn) => toFinite(values[fn] ?? 0)) : (field.chartValues ?? []).map(toFinite));
      const colors = derived(() => labels().map((_, i) => field.chartColors?.[i] ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length]));
      const chartType = derived(() => field.chartType ?? "bar");
      const showVals = derived(() => field.showValues ?? true);
      const SVG_W = 560;
      const PT = 28;
      const PR = 16;
      const PB = 48;
      const PL = 52;
      const CHART_W = SVG_W - PL - PR;
      const svgH = derived(() => Number(field.height) || 280);
      const gridLines = derived(() => (() => {
        const ch = svgH() - PT - PB;
        const mv = Math.max(...vals(), 1);
        return YTICKS.map((t) => ({
          y: PT + ch * (1 - t),
          label: Math.round(mv * t),
          isBase: t === 0
        }));
      })());
      const barItems = derived(() => (() => {
        const n = vals().length;
        if (n === 0) return [];
        const ch = svgH() - PT - PB;
        const sl = CHART_W / n;
        const bw = sl * 0.68;
        const mv = Math.max(...vals(), 1);
        return vals().map((v, i) => ({
          x: PL + i * sl + (sl - bw) / 2,
          y: PT + ch * (1 - v / mv),
          h: ch * (v / mv),
          midX: PL + (i + 0.5) * sl,
          bw,
          v,
          label: labels()[i] ?? "",
          color: colors()[i] ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length]
        }));
      })());
      const lineItems = derived(() => (() => {
        const n = vals().length;
        if (n === 0) return [];
        const ch = svgH() - PT - PB;
        const sl = CHART_W / n;
        const mv = Math.max(...vals(), 1);
        return vals().map((v, i) => ({
          cx: PL + (i + 0.5) * sl,
          cy: PT + ch * (1 - v / mv),
          v,
          label: labels()[i] ?? "",
          color: colors()[i] ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length]
        }));
      })());
      const linePolyline = derived(() => lineItems().map((p) => `${p.cx},${p.cy}`).join(" "));
      const PIE_CX = 145;
      const PIE_CY = 140;
      const PIE_R = 118;
      const DONUT_RI = 52;
      const slices = derived(() => (() => {
        if (vals().length === 0) return [];
        const total = vals().reduce((a, b) => a + b, 0) || 1;
        const ri = chartType() === "donut" ? DONUT_RI : 0;
        let angle = -Math.PI / 2;
        return vals().map((v, i) => {
          const sweep = v / total * 2 * Math.PI;
          const end = angle + sweep;
          const large = sweep > Math.PI ? 1 : 0;
          const c1 = Math.cos(angle), s1 = Math.sin(angle);
          const c2 = Math.cos(end), s2 = Math.sin(end);
          let d;
          if (ri > 0) {
            d = `M${PIE_CX + ri * c1},${PIE_CY + ri * s1} A${ri},${ri} 0 ${large},1 ${PIE_CX + ri * c2},${PIE_CY + ri * s2} L${PIE_CX + PIE_R * c2},${PIE_CY + PIE_R * s2} A${PIE_R},${PIE_R} 0 ${large},0 ${PIE_CX + PIE_R * c1},${PIE_CY + PIE_R * s1} Z`;
          } else {
            d = `M${PIE_CX},${PIE_CY} L${PIE_CX + PIE_R * c1},${PIE_CY + PIE_R * s1} A${PIE_R},${PIE_R} 0 ${large},1 ${PIE_CX + PIE_R * c2},${PIE_CY + PIE_R * s2} Z`;
          }
          angle = end;
          return {
            d,
            color: colors()[i] ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length],
            pct: Math.round(v / total * 100)
          };
        });
      })());
      if (labels().length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="empty svelte-13ds27c">`);
        push_element($$renderer2, "div", 128, 2);
        $$renderer2.push(`グラフデータ未設定</div>`);
        pop_element();
      } else if (chartType() === "pie" || chartType() === "donut") {
        $$renderer2.push("<!--[1-->");
        if (field.chartTitle) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p class="title svelte-13ds27c">`);
          push_element($$renderer2, "p", 132, 24);
          $$renderer2.push(`${escape_html(field.chartTitle)}</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--><svg viewBox="0 0 480 280" width="100%" class="chart-svg svelte-13ds27c">`);
        push_element($$renderer2, "svg", 133, 2);
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(slices());
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let sl = each_array[$$index];
          $$renderer2.push(`<path${attr("d", sl.d)}${attr("fill", sl.color)} stroke="#fff" stroke-width="1.5">`);
          push_element($$renderer2, "path", 135, 6);
          $$renderer2.push(`</path>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
        if (chartType() === "donut" && field.chartTitle) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<text${attr("x", PIE_CX)}${attr("y", PIE_CY + 5)} text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">`);
          push_element($$renderer2, "text", 138, 6);
          $$renderer2.push(`${escape_html(field.chartTitle)}</text>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--><!--[-->`);
        const each_array_1 = ensure_array_like(labels());
        for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
          let lbl = each_array_1[i];
          $$renderer2.push(`<rect x="292"${attr("y", 16 + i * 26)} width="13" height="13" rx="2"${attr("fill", colors()[i] ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length])}>`);
          push_element($$renderer2, "rect", 141, 6);
          $$renderer2.push(`</rect>`);
          pop_element();
          $$renderer2.push(`<text x="311"${attr("y", 27 + i * 26)} font-size="12" fill="#374151">`);
          push_element($$renderer2, "text", 142, 6);
          $$renderer2.push(`${escape_html(lbl)}</text>`);
          pop_element();
          if (showVals()) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<text x="468"${attr("y", 27 + i * 26)} font-size="11" fill="#64748b" text-anchor="end">`);
            push_element($$renderer2, "text", 144, 8);
            $$renderer2.push(`${escape_html(slices()[i]?.pct ?? 0)}%</text>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]--></svg>`);
        pop_element();
      } else if (chartType() === "line") {
        $$renderer2.push("<!--[2-->");
        if (field.chartTitle) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p class="title svelte-13ds27c">`);
          push_element($$renderer2, "p", 151, 24);
          $$renderer2.push(`${escape_html(field.chartTitle)}</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--><svg${attr("viewBox", `0 0 560 ${stringify(svgH())}`)} width="100%" class="chart-svg svelte-13ds27c">`);
        push_element($$renderer2, "svg", 152, 2);
        $$renderer2.push(`<!--[-->`);
        const each_array_2 = ensure_array_like(gridLines());
        for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
          let gl = each_array_2[$$index_2];
          $$renderer2.push(`<line${attr("x1", PL)}${attr("y1", gl.y)}${attr("x2", SVG_W - PR)}${attr("y2", gl.y)}${attr("stroke", gl.isBase ? "#94a3b8" : "#e2e8f0")}${attr("stroke-width", gl.isBase ? 1.5 : 1)}>`);
          push_element($$renderer2, "line", 154, 6);
          $$renderer2.push(`</line>`);
          pop_element();
          $$renderer2.push(`<text${attr("x", PL - 5)}${attr("y", gl.y + 4)} font-size="10" fill="#94a3b8" text-anchor="end">`);
          push_element($$renderer2, "text", 156, 6);
          $$renderer2.push(`${escape_html(gl.label)}</text>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--><line${attr("x1", PL)}${attr("y1", PT)}${attr("x2", PL)}${attr("y2", svgH() - PB)} stroke="#cbd5e1" stroke-width="1.5">`);
        push_element($$renderer2, "line", 158, 4);
        $$renderer2.push(`</line>`);
        pop_element();
        if (lineItems().length > 1) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<polyline${attr("points", linePolyline())} fill="none"${attr("stroke", colors()[0] ?? DEFAULT_COLORS[0])} stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">`);
          push_element($$renderer2, "polyline", 160, 6);
          $$renderer2.push(`</polyline>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--><!--[-->`);
        const each_array_3 = ensure_array_like(lineItems());
        for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
          let p = each_array_3[$$index_3];
          $$renderer2.push(`<circle${attr("cx", p.cx)}${attr("cy", p.cy)} r="5"${attr("fill", p.color)} stroke="#fff" stroke-width="1.5">`);
          push_element($$renderer2, "circle", 165, 6);
          $$renderer2.push(`</circle>`);
          pop_element();
          if (showVals()) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<text${attr("x", p.cx)}${attr("y", p.cy - 10)} font-size="10" fill="#475569" text-anchor="middle">`);
            push_element($$renderer2, "text", 167, 8);
            $$renderer2.push(`${escape_html(p.v)}</text>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--><text${attr("x", p.cx)}${attr("y", svgH() - PB + 16)} font-size="10" fill="#64748b" text-anchor="middle">`);
          push_element($$renderer2, "text", 169, 6);
          $$renderer2.push(`${escape_html(p.label)}</text>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></svg>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        if (field.chartTitle) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p class="title svelte-13ds27c">`);
          push_element($$renderer2, "p", 175, 24);
          $$renderer2.push(`${escape_html(field.chartTitle)}</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--><svg${attr("viewBox", `0 0 560 ${stringify(svgH())}`)} width="100%" class="chart-svg svelte-13ds27c">`);
        push_element($$renderer2, "svg", 176, 2);
        $$renderer2.push(`<!--[-->`);
        const each_array_4 = ensure_array_like(gridLines());
        for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
          let gl = each_array_4[$$index_4];
          $$renderer2.push(`<line${attr("x1", PL)}${attr("y1", gl.y)}${attr("x2", SVG_W - PR)}${attr("y2", gl.y)}${attr("stroke", gl.isBase ? "#94a3b8" : "#e2e8f0")}${attr("stroke-width", gl.isBase ? 1.5 : 1)}>`);
          push_element($$renderer2, "line", 178, 6);
          $$renderer2.push(`</line>`);
          pop_element();
          $$renderer2.push(`<text${attr("x", PL - 5)}${attr("y", gl.y + 4)} font-size="10" fill="#94a3b8" text-anchor="end">`);
          push_element($$renderer2, "text", 180, 6);
          $$renderer2.push(`${escape_html(gl.label)}</text>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--><line${attr("x1", PL)}${attr("y1", PT)}${attr("x2", PL)}${attr("y2", svgH() - PB)} stroke="#cbd5e1" stroke-width="1.5">`);
        push_element($$renderer2, "line", 182, 4);
        $$renderer2.push(`</line>`);
        pop_element();
        $$renderer2.push(`<!--[-->`);
        const each_array_5 = ensure_array_like(barItems());
        for (let $$index_5 = 0, $$length = each_array_5.length; $$index_5 < $$length; $$index_5++) {
          let bar = each_array_5[$$index_5];
          $$renderer2.push(`<rect${attr("x", bar.x)}${attr("y", bar.y)}${attr("width", bar.bw)}${attr("height", bar.h)} rx="3"${attr("fill", bar.color)}>`);
          push_element($$renderer2, "rect", 184, 6);
          $$renderer2.push(`</rect>`);
          pop_element();
          if (showVals()) {
            $$renderer2.push("<!--[0-->");
            $$renderer2.push(`<text${attr("x", bar.midX)}${attr("y", bar.y - 5)} font-size="10" fill="#475569" text-anchor="middle">`);
            push_element($$renderer2, "text", 186, 8);
            $$renderer2.push(`${escape_html(bar.v)}</text>`);
            pop_element();
          } else {
            $$renderer2.push("<!--[-1-->");
          }
          $$renderer2.push(`<!--]--><text${attr("x", bar.midX)}${attr("y", svgH() - PB + 16)} font-size="10" fill="#64748b" text-anchor="middle">`);
          push_element($$renderer2, "text", 188, 6);
          $$renderer2.push(`${escape_html(bar.label)}</text>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></svg>`);
        pop_element();
      }
      $$renderer2.push(`<!--]-->`);
    },
    ChartField
  );
}
ChartField.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { ChartField as default };
//# sourceMappingURL=ChartField-BwGP6Wlx.js.map
