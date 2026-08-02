import { at as ensure_array_like, an as escape_html, av as attr_class, au as attr } from './index2-BKG4lILL.js';
import { o as onDestroy } from './index-server-C4eXIGCv.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/monitor/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      let selectedFormId = "";
      let totalCount = data.totalEntries;
      let recentEntries = [];
      let connected = false;
      let lastUpdate = "";
      let newEntryFlash = false;
      let prevCount = data.totalEntries;
      let es = null;
      function connect() {
        if (es) {
          es.close();
          es = null;
        }
        connected = false;
        const url = "/api/entries/stream";
        es = new EventSource(url);
        es.onopen = () => {
          connected = true;
        };
        es.onmessage = (e) => {
          const d = JSON.parse(e.data);
          if (d.error) return;
          if (d.count > prevCount) {
            newEntryFlash = true;
            setTimeout(() => newEntryFlash = false, 800);
          }
          prevCount = d.count;
          totalCount = d.count;
          recentEntries = [...d.recent ?? [], ...recentEntries].slice(0, 20);
          lastUpdate = new Date(d.ts).toLocaleTimeString("ja-JP");
        };
        es.onerror = () => {
          connected = false;
        };
      }
      onDestroy(() => {
        if (es) es.close();
      });
      function formTitle(id) {
        return data.forms.find((f) => f.id === id)?.title ?? `フォーム #${id}`;
      }
      $$renderer2.push(`<div class="page svelte-6i52zc">`);
      push_element($$renderer2, "div", 52, 0);
      $$renderer2.push(`<a href="/monitoring" class="back-link svelte-6i52zc">`);
      push_element($$renderer2, "a", 53, 2);
      $$renderer2.push(`← 監視管理に戻る</a>`);
      pop_element();
      $$renderer2.push(` <div class="tool-links svelte-6i52zc" style="margin-bottom:1rem;">`);
      push_element($$renderer2, "div", 54, 2);
      $$renderer2.push(`<a href="/security-alerts" class="tool-link svelte-6i52zc">`);
      push_element($$renderer2, "a", 55, 4);
      $$renderer2.push(`🚨 セキュリティアラート</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="page-header svelte-6i52zc">`);
      push_element($$renderer2, "div", 57, 2);
      $$renderer2.push(`<div class="svelte-6i52zc">`);
      push_element($$renderer2, "div", 58, 4);
      $$renderer2.push(`<h1 class="page-title svelte-6i52zc">`);
      push_element($$renderer2, "h1", 59, 6);
      $$renderer2.push(`📡 リアルタイム監視</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle svelte-6i52zc">`);
      push_element($$renderer2, "p", 60, 6);
      $$renderer2.push(`回答の受信をライブで監視します</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="header-controls svelte-6i52zc">`);
      push_element($$renderer2, "div", 62, 4);
      $$renderer2.select(
        { class: "input", value: selectedFormId, onchange: connect },
        ($$renderer3) => {
          $$renderer3.option(
            { value: "", class: "" },
            ($$renderer4) => {
              push_element($$renderer4, "option", 64, 8);
              $$renderer4.push(`全フォーム`);
              pop_element();
            },
            "svelte-6i52zc"
          );
          $$renderer3.push(`<!--[-->`);
          const each_array = ensure_array_like(data.forms);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let f = each_array[$$index];
            $$renderer3.option(
              { value: String(f.id), class: "" },
              ($$renderer4) => {
                push_element($$renderer4, "option", 66, 10);
                $$renderer4.push(`${escape_html(f.title)}`);
                pop_element();
              },
              "svelte-6i52zc"
            );
          }
          $$renderer3.push(`<!--]-->`);
        },
        "svelte-6i52zc"
      );
      $$renderer2.push(` <div${attr_class("status-dot svelte-6i52zc", void 0, { "ok": connected })}${attr("title", connected ? "接続中" : "切断")}>`);
      push_element($$renderer2, "div", 69, 6);
      $$renderer2.push(`<span class="dot svelte-6i52zc">`);
      push_element($$renderer2, "span", 70, 8);
      $$renderer2.push(`</span>`);
      pop_element();
      $$renderer2.push(` ${escape_html(connected ? "LIVE" : "切断")}</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="stats-row svelte-6i52zc">`);
      push_element($$renderer2, "div", 77, 2);
      $$renderer2.push(`<div${attr_class("stat-card svelte-6i52zc", void 0, { "flash": newEntryFlash })}>`);
      push_element($$renderer2, "div", 78, 4);
      $$renderer2.push(`<div class="stat-label svelte-6i52zc">`);
      push_element($$renderer2, "div", 79, 6);
      $$renderer2.push(`回答数 ${escape_html("(全体)")}</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-value svelte-6i52zc">`);
      push_element($$renderer2, "div", 80, 6);
      $$renderer2.push(`${escape_html(totalCount.toLocaleString())}</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-sub svelte-6i52zc">`);
      push_element($$renderer2, "div", 81, 6);
      $$renderer2.push(`最終更新: ${escape_html(lastUpdate || "—")}</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-card svelte-6i52zc">`);
      push_element($$renderer2, "div", 83, 4);
      $$renderer2.push(`<div class="stat-label svelte-6i52zc">`);
      push_element($$renderer2, "div", 84, 6);
      $$renderer2.push(`最新受信件数</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-value svelte-6i52zc">`);
      push_element($$renderer2, "div", 85, 6);
      $$renderer2.push(`${escape_html(recentEntries.length)}</div>`);
      pop_element();
      $$renderer2.push(` <div class="stat-sub svelte-6i52zc">`);
      push_element($$renderer2, "div", 86, 6);
      $$renderer2.push(`直近20件を表示</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card feed-card svelte-6i52zc">`);
      push_element($$renderer2, "div", 91, 2);
      $$renderer2.push(`<div class="feed-header svelte-6i52zc">`);
      push_element($$renderer2, "div", 92, 4);
      $$renderer2.push(`<h2 class="feed-title svelte-6i52zc">`);
      push_element($$renderer2, "h2", 93, 6);
      $$renderer2.push(`ライブフィード</h2>`);
      pop_element();
      $$renderer2.push(` <button class="btn btn-sm svelte-6i52zc">`);
      push_element($$renderer2, "button", 94, 6);
      $$renderer2.push(`クリア</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (recentEntries.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="feed-empty svelte-6i52zc">`);
        push_element($$renderer2, "div", 97, 6);
        $$renderer2.push(`<div class="pulse-ring svelte-6i52zc">`);
        push_element($$renderer2, "div", 98, 8);
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <p class="svelte-6i52zc">`);
        push_element($$renderer2, "p", 99, 8);
        $$renderer2.push(`待機中… 新しい回答が届くとここに表示されます</p>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="feed-list svelte-6i52zc">`);
        push_element($$renderer2, "div", 102, 6);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(recentEntries);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let entry = each_array_1[$$index_1];
          $$renderer2.push(`<div class="feed-item svelte-6i52zc">`);
          push_element($$renderer2, "div", 104, 10);
          $$renderer2.push(`<div class="feed-id svelte-6i52zc">`);
          push_element($$renderer2, "div", 105, 12);
          $$renderer2.push(`#${escape_html(entry.id)}</div>`);
          pop_element();
          $$renderer2.push(` <div class="feed-form svelte-6i52zc">`);
          push_element($$renderer2, "div", 106, 12);
          $$renderer2.push(`${escape_html(formTitle(entry.formId))}</div>`);
          pop_element();
          $$renderer2.push(` <div class="feed-time svelte-6i52zc">`);
          push_element($$renderer2, "div", 107, 12);
          $$renderer2.push(`${escape_html(new Date(entry.createdAt).toLocaleString("ja-JP"))}</div>`);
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
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-Do5KGoyR.js.map
