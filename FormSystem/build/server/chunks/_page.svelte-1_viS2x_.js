import { au as attr, aA as bind_props } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/settings/log-aggregation/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let data = $$props["data"];
      let elasticsearchUrl = data.elasticsearchUrl;
      let logstashHost = data.logstashHost;
      let kibanaUrl = data.kibanaUrl;
      let enabled = data.logEnabled;
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 11, 0);
      $$renderer2.push(`<a href="/monitoring" style="color:var(--primary);text-decoration:none;font-size:0.875rem;">`);
      push_element($$renderer2, "a", 12, 2);
      $$renderer2.push(`← 監視管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="text-2xl font-bold mb-2">`);
      push_element($$renderer2, "h1", 13, 2);
      $$renderer2.push(`ログ集約設定</h1>`);
      pop_element();
      $$renderer2.push(` <p class="text-gray-500 mb-6">`);
      push_element($$renderer2, "p", 14, 2);
      $$renderer2.push(`ELK Stack (Elasticsearch/Logstash/Kibana) との連携設定です。</p>`);
      pop_element();
      $$renderer2.push(` <div class="card bg-base-100 shadow">`);
      push_element($$renderer2, "div", 16, 2);
      $$renderer2.push(`<div class="card-body">`);
      push_element($$renderer2, "div", 17, 4);
      $$renderer2.push(`<form method="POST" action="?/save" class="space-y-4">`);
      push_element($$renderer2, "form", 18, 6);
      $$renderer2.push(`<div class="form-control">`);
      push_element($$renderer2, "div", 19, 8);
      $$renderer2.push(`<label class="label">`);
      push_element($$renderer2, "label", 20, 10);
      $$renderer2.push(`<span class="label-text font-medium">`);
      push_element($$renderer2, "span", 20, 31);
      $$renderer2.push(`ログ集約有効化</span>`);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <input type="checkbox" name="enabled" class="toggle toggle-primary"${attr("checked", enabled, true)}/>`);
      push_element($$renderer2, "input", 21, 10);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="form-control">`);
      push_element($$renderer2, "div", 24, 8);
      $$renderer2.push(`<label class="label">`);
      push_element($$renderer2, "label", 25, 10);
      $$renderer2.push(`<span class="label-text">`);
      push_element($$renderer2, "span", 25, 31);
      $$renderer2.push(`Elasticsearch URL</span>`);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <input name="elasticsearchUrl"${attr("value", elasticsearchUrl)} placeholder="http://localhost:9200" class="input input-bordered font-mono text-sm"/>`);
      push_element($$renderer2, "input", 26, 10);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="form-control">`);
      push_element($$renderer2, "div", 31, 8);
      $$renderer2.push(`<label class="label">`);
      push_element($$renderer2, "label", 32, 10);
      $$renderer2.push(`<span class="label-text">`);
      push_element($$renderer2, "span", 32, 31);
      $$renderer2.push(`Logstash ホスト</span>`);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <input name="logstashHost"${attr("value", logstashHost)} placeholder="localhost:5044" class="input input-bordered font-mono text-sm"/>`);
      push_element($$renderer2, "input", 33, 10);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="form-control">`);
      push_element($$renderer2, "div", 38, 8);
      $$renderer2.push(`<label class="label">`);
      push_element($$renderer2, "label", 39, 10);
      $$renderer2.push(`<span class="label-text">`);
      push_element($$renderer2, "span", 39, 31);
      $$renderer2.push(`Kibana URL</span>`);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <input name="kibanaUrl"${attr("value", kibanaUrl)} placeholder="http://localhost:5601" class="input input-bordered font-mono text-sm"/>`);
      push_element($$renderer2, "input", 40, 10);
      pop_element();
      $$renderer2.push(` `);
      if (kibanaUrl) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<label class="label">`);
        push_element($$renderer2, "label", 44, 12);
        $$renderer2.push(`<a${attr("href", kibanaUrl)} target="_blank" class="label-text-alt link link-primary">`);
        push_element($$renderer2, "a", 45, 14);
        $$renderer2.push(`Kibanaを開く</a>`);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn btn-primary">`);
      push_element($$renderer2, "button", 50, 8);
      $$renderer2.push(`保存</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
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
//# sourceMappingURL=_page.svelte-1_viS2x_.js.map
