import { at as ensure_array_like, an as escape_html, av as attr_class, aA as bind_props } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/settings/web-vitals/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      function getStatus(metric, avg) {
        const rec = data.recommendations.find((r) => r.metric === metric);
        if (!rec) return "info";
        return avg <= rec.threshold ? "success" : avg <= rec.threshold * 1.5 ? "warning" : "error";
      }
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 12, 0);
      $$renderer2.push(`<a href="/monitoring" style="color:var(--primary);text-decoration:none;font-size:0.875rem;">`);
      push_element($$renderer2, "a", 13, 2);
      $$renderer2.push(`← 監視管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="text-2xl font-bold mb-2">`);
      push_element($$renderer2, "h1", 14, 2);
      $$renderer2.push(`Web Vitalsモニタリング</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-gray-500 mb-6">`);
      push_element($$renderer2, "p", 15, 2);
      $$renderer2.push(`Core Web Vitalsのパフォーマンス指標を監視します。監査ログに記録されたメトリクスを表示します。</p>`);
      pop_element();
      $$renderer2.push(` <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">`);
      push_element($$renderer2, "div", 17, 2);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(data.recommendations);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let rec = each_array[$$index];
        const found = data.metrics.find((m) => m.metric === rec.metric);
        $$renderer2.push(`<div class="card bg-base-100 shadow">`);
        push_element($$renderer2, "div", 20, 6);
        $$renderer2.push(`<div class="card-body p-4">`);
        push_element($$renderer2, "div", 21, 8);
        $$renderer2.push(`<div class="flex justify-between items-start">`);
        push_element($$renderer2, "div", 22, 10);
        $$renderer2.push(`<div>`);
        push_element($$renderer2, "div", 23, 12);
        $$renderer2.push(`<h3 class="font-bold">`);
        push_element($$renderer2, "h3", 24, 14);
        $$renderer2.push(`${escape_html(rec.metric)}</h3>`);
        pop_element();
        $$renderer2.push(` <p class="text-xs text-gray-500">`);
        push_element($$renderer2, "p", 25, 14);
        $$renderer2.push(`${escape_html(rec.label)}</p>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` `);
        if (found) {
          $$renderer2.push("<!--[0-->");
          const status = getStatus(rec.metric, found.avg);
          $$renderer2.push(`<span${attr_class(`badge ${status === "success" ? "badge-success" : status === "warning" ? "badge-warning" : "badge-error"}`)}>`);
          push_element($$renderer2, "span", 29, 14);
          $$renderer2.push(`${escape_html(status === "success" ? "良好" : status === "warning" ? "要改善" : "不良")}</span>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<span class="badge badge-ghost">`);
          push_element($$renderer2, "span", 33, 14);
          $$renderer2.push(`データなし</span>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(` `);
        if (found) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="mt-2 text-sm">`);
          push_element($$renderer2, "div", 37, 12);
          $$renderer2.push(`<p>`);
          push_element($$renderer2, "p", 38, 14);
          $$renderer2.push(`平均: <strong>`);
          push_element($$renderer2, "strong", 38, 21);
          $$renderer2.push(`${escape_html(found.avg)}${escape_html(rec.unit)}</strong>`);
          pop_element();
          $$renderer2.push(`</p>`);
          pop_element();
          $$renderer2.push(` <p>`);
          push_element($$renderer2, "p", 39, 14);
          $$renderer2.push(`P95: <strong>`);
          push_element($$renderer2, "strong", 39, 22);
          $$renderer2.push(`${escape_html(found.p95)}${escape_html(rec.unit)}</strong>`);
          pop_element();
          $$renderer2.push(`</p>`);
          pop_element();
          $$renderer2.push(` <p class="text-gray-400">`);
          push_element($$renderer2, "p", 40, 14);
          $$renderer2.push(`サンプル数: ${escape_html(found.count)}</p>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <p class="text-xs text-gray-400 mt-1">`);
        push_element($$renderer2, "p", 43, 10);
        $$renderer2.push(`閾値: ${escape_html(rec.threshold)}${escape_html(rec.unit)}</p>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div class="alert alert-info text-sm">`);
      push_element($$renderer2, "div", 49, 2);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 50, 4);
      $$renderer2.push(`Web Vitalsデータを収集するには、フロントエンドから <code>`);
      push_element($$renderer2, "code", 50, 41);
      $$renderer2.push(`web-vitals</code>`);
      pop_element();
      $$renderer2.push(` ライブラリを使用して <code>`);
      push_element($$renderer2, "code", 50, 76);
      $$renderer2.push(`/api/audit-log</code>`);
      pop_element();
      $$renderer2.push(` に送信する実装が必要です。</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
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
//# sourceMappingURL=_page.svelte-D6_6Irn8.js.map
