import { an as escape_html, au as attr, ay as stringify, at as ensure_array_like, av as attr_class, az as attr_style, ax as unsubscribe_stores, aw as store_get, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as page } from './stores-NUB7vzEC.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/entries/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      var $$store_subs;
      let { data, form: actionResult } = $$props;
      let search = data.query.search;
      let filterStatus = data.query.status;
      let filterFrom = data.query.dateFrom;
      let filterTo = data.query.dateTo;
      let bulkStatus = "";
      let selectedIds = /* @__PURE__ */ new Set();
      let allChecked = derived(() => data.entries.items.length > 0 && data.entries.items.every((r) => selectedIds.has(r.id)));
      function buildUrl(patch) {
        const p = new URLSearchParams(store_get($$store_subs ??= {}, "$page", page).url.searchParams);
        for (const [k, v] of Object.entries(patch)) {
          if (v === "" || v === null) p.delete(k);
          else p.set(k, String(v));
        }
        return `?${p.toString()}`;
      }
      function sortHref(key) {
        const currentKey = data.query.sortKey;
        const currentOrder = data.query.sortOrder;
        const order = currentKey === key && currentOrder === "asc" ? "desc" : "asc";
        return buildUrl({ sort: key, order, page: 1 });
      }
      function sortIcon(key) {
        if (data.query.sortKey !== key) return "⇅";
        return data.query.sortOrder === "asc" ? "↑" : "↓";
      }
      const STATUS_LABELS = {
        new: "新規",
        in_review: "確認中",
        approved: "承認済",
        rejected: "却下",
        returned: "差し戻し"
      };
      const STATUS_COLORS = {
        new: "#94a3b8",
        in_review: "#d97706",
        approved: "#16a34a",
        rejected: "#dc2626",
        returned: "#7c3aed"
      };
      const totalPages = derived(() => Math.ceil(data.entries.total / data.entries.size));
      const fields = derived(() => [...data.form.definitionJson.fields].sort((a, b) => a.order - b.order).slice(0, 4));
      function cellValue(row, name) {
        const v = row.data[name];
        if (v === void 0 || v === null) return "";
        if (Array.isArray(v)) return v.join("、");
        return String(v);
      }
      $$renderer2.push(`<div class="page svelte-3rerf8">`);
      push_element($$renderer2, "div", 75, 0);
      $$renderer2.push(`<header class="page-header svelte-3rerf8">`);
      push_element($$renderer2, "header", 76, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 77, 4);
      $$renderer2.push(`<a href="/forms" class="back-link svelte-3rerf8">`);
      push_element($$renderer2, "a", 78, 6);
      $$renderer2.push(`← フォーム一覧</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="page-title svelte-3rerf8">`);
      push_element($$renderer2, "h1", 79, 6);
      $$renderer2.push(`${escape_html(data.form.title)} — データ一覧</h1>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", `/forms/${stringify(data.form.id)}/entries/export`)} class="btn btn-ghost svelte-3rerf8" download="">`);
      push_element($$renderer2, "a", 81, 4);
      $$renderer2.push(`CSV エクスポート</a>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="stats-bar svelte-3rerf8">`);
      push_element($$renderer2, "div", 85, 2);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(Object.entries(STATUS_LABELS));
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let [st, lbl] = each_array[$$index];
        const cnt = data.entries.statusCounts[st] ?? 0;
        $$renderer2.push(`<a${attr("href", buildUrl({ status: filterStatus === st ? "" : st, page: 1 }))}${attr_class("stat-chip svelte-3rerf8", void 0, { "stat-active": filterStatus === st })}${attr_style("", { "border-color": STATUS_COLORS[st] })}>`);
        push_element($$renderer2, "a", 88, 6);
        $$renderer2.push(`<span class="stat-label svelte-3rerf8">`);
        push_element($$renderer2, "span", 91, 8);
        $$renderer2.push(`${escape_html(lbl)}</span>`);
        pop_element();
        $$renderer2.push(` <span class="stat-count svelte-3rerf8">`);
        push_element($$renderer2, "span", 92, 8);
        $$renderer2.push(`${escape_html(cnt)}</span>`);
        pop_element();
        $$renderer2.push(`</a>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> <span class="stat-total svelte-3rerf8">`);
      push_element($$renderer2, "span", 95, 4);
      $$renderer2.push(`合計 ${escape_html(data.entries.total)} 件</span>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <form class="search-bar svelte-3rerf8">`);
      push_element($$renderer2, "form", 99, 2);
      $$renderer2.push(`<input type="search" placeholder="検索…"${attr("value", search)} class="search-input svelte-3rerf8"/>`);
      push_element($$renderer2, "input", 100, 4);
      pop_element();
      $$renderer2.push(` `);
      $$renderer2.select(
        { value: filterStatus, class: "filter-select" },
        ($$renderer3) => {
          $$renderer3.option({ value: "" }, ($$renderer4) => {
            push_element($$renderer4, "option", 102, 6);
            $$renderer4.push(`すべてのステータス`);
            pop_element();
          });
          $$renderer3.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(Object.entries(STATUS_LABELS));
          for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
            let [st, lbl] = each_array_1[$$index_1];
            $$renderer3.option({ value: st }, ($$renderer4) => {
              push_element($$renderer4, "option", 104, 8);
              $$renderer4.push(`${escape_html(lbl)}`);
              pop_element();
            });
          }
          $$renderer3.push(`<!--]-->`);
        },
        "svelte-3rerf8"
      );
      $$renderer2.push(` <input type="date"${attr("value", filterFrom)} class="filter-date svelte-3rerf8" title="開始日"/>`);
      push_element($$renderer2, "input", 107, 4);
      pop_element();
      $$renderer2.push(` <input type="date"${attr("value", filterTo)} class="filter-date svelte-3rerf8" title="終了日"/>`);
      push_element($$renderer2, "input", 108, 4);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn btn-primary svelte-3rerf8">`);
      push_element($$renderer2, "button", 109, 4);
      $$renderer2.push(`検索</button>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", buildUrl({ q: "", status: "", from: "", to: "", page: 1 }))} class="btn btn-ghost svelte-3rerf8">`);
      push_element($$renderer2, "a", 110, 4);
      $$renderer2.push(`クリア</a>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(` `);
      if (selectedIds.size > 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="bulk-bar svelte-3rerf8">`);
        push_element($$renderer2, "div", 115, 4);
        $$renderer2.push(`<span class="bulk-count svelte-3rerf8">`);
        push_element($$renderer2, "span", 116, 6);
        $$renderer2.push(`${escape_html(selectedIds.size)} 件選択中</span>`);
        pop_element();
        $$renderer2.push(` <form method="POST" action="?/bulkStatus">`);
        push_element($$renderer2, "form", 118, 6);
        $$renderer2.push(`<!--[-->`);
        const each_array_2 = ensure_array_like([...selectedIds]);
        for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
          let id = each_array_2[$$index_2];
          $$renderer2.push(`<input type="hidden" name="ids"${attr("value", id)}/>`);
          push_element($$renderer2, "input", 119, 38);
          pop_element();
        }
        $$renderer2.push(`<!--]--> `);
        $$renderer2.select(
          { name: "status", value: bulkStatus, class: "filter-select" },
          ($$renderer3) => {
            $$renderer3.push(`<!--[-->`);
            const each_array_3 = ensure_array_like(Object.entries(STATUS_LABELS));
            for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
              let [st, lbl] = each_array_3[$$index_3];
              $$renderer3.option({ value: st }, ($$renderer4) => {
                push_element($$renderer4, "option", 121, 60);
                $$renderer4.push(`${escape_html(lbl)}`);
                pop_element();
              });
            }
            $$renderer3.push(`<!--]-->`);
          },
          "svelte-3rerf8"
        );
        $$renderer2.push(` <button type="submit" class="btn btn-primary svelte-3rerf8">`);
        push_element($$renderer2, "button", 123, 8);
        $$renderer2.push(`ステータス変更</button>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
        $$renderer2.push(` <form method="POST" action="?/bulkDelete">`);
        push_element($$renderer2, "form", 126, 6);
        $$renderer2.push(`<!--[-->`);
        const each_array_4 = ensure_array_like([...selectedIds]);
        for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
          let id = each_array_4[$$index_4];
          $$renderer2.push(`<input type="hidden" name="ids"${attr("value", id)}/>`);
          push_element($$renderer2, "input", 130, 38);
          pop_element();
        }
        $$renderer2.push(`<!--]--> <button type="submit" class="btn btn-danger svelte-3rerf8">`);
        push_element($$renderer2, "button", 131, 8);
        $$renderer2.push(`🗑 削除</button>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
        $$renderer2.push(` <button type="button" class="btn btn-ghost svelte-3rerf8">`);
        push_element($$renderer2, "button", 133, 6);
        $$renderer2.push(`選択解除</button>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (actionResult?.success) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert-success svelte-3rerf8">`);
        push_element($$renderer2, "div", 138, 4);
        if (actionResult.deleted) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`${escape_html(actionResult.deleted)} 件を削除しました`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (actionResult.updated) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`${escape_html(actionResult.updated)} 件のステータスを更新しました`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="table-wrap svelte-3rerf8">`);
      push_element($$renderer2, "div", 145, 2);
      $$renderer2.push(`<table class="table svelte-3rerf8">`);
      push_element($$renderer2, "table", 146, 4);
      $$renderer2.push(`<thead>`);
      push_element($$renderer2, "thead", 147, 6);
      $$renderer2.push(`<tr>`);
      push_element($$renderer2, "tr", 148, 8);
      $$renderer2.push(`<th style="width:36px" class="svelte-3rerf8">`);
      push_element($$renderer2, "th", 149, 10);
      $$renderer2.push(`<input type="checkbox"${attr("checked", allChecked(), true)}/>`);
      push_element($$renderer2, "input", 150, 12);
      pop_element();
      $$renderer2.push(`</th>`);
      pop_element();
      $$renderer2.push(`<th class="svelte-3rerf8">`);
      push_element($$renderer2, "th", 153, 10);
      $$renderer2.push(`<a${attr("href", sortHref("id"))} class="sort-link svelte-3rerf8">`);
      push_element($$renderer2, "a", 153, 14);
      $$renderer2.push(`No ${escape_html(sortIcon("id"))}</a>`);
      pop_element();
      $$renderer2.push(`</th>`);
      pop_element();
      $$renderer2.push(`<!--[-->`);
      const each_array_5 = ensure_array_like(fields());
      for (let $$index_5 = 0, $$length = each_array_5.length; $$index_5 < $$length; $$index_5++) {
        let field = each_array_5[$$index_5];
        $$renderer2.push(`<th class="svelte-3rerf8">`);
        push_element($$renderer2, "th", 155, 12);
        $$renderer2.push(`${escape_html(field.label)}</th>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--><th class="svelte-3rerf8">`);
      push_element($$renderer2, "th", 157, 10);
      $$renderer2.push(`ステータス</th>`);
      pop_element();
      $$renderer2.push(`<th class="svelte-3rerf8">`);
      push_element($$renderer2, "th", 158, 10);
      $$renderer2.push(`<a${attr("href", sortHref("submittedAt"))} class="sort-link svelte-3rerf8">`);
      push_element($$renderer2, "a", 158, 14);
      $$renderer2.push(`登録日時 ${escape_html(sortIcon("submittedAt"))}</a>`);
      pop_element();
      $$renderer2.push(`</th>`);
      pop_element();
      $$renderer2.push(`<th class="svelte-3rerf8">`);
      push_element($$renderer2, "th", 159, 10);
      $$renderer2.push(`</th>`);
      pop_element();
      $$renderer2.push(`</tr>`);
      pop_element();
      $$renderer2.push(`</thead>`);
      pop_element();
      $$renderer2.push(`<tbody>`);
      push_element($$renderer2, "tbody", 162, 6);
      if (data.entries.items.length === 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<tr class="svelte-3rerf8">`);
        push_element($$renderer2, "tr", 164, 10);
        $$renderer2.push(`<td${attr("colspan", fields().length + 5)} class="empty svelte-3rerf8">`);
        push_element($$renderer2, "td", 164, 14);
        $$renderer2.push(`データがありません</td>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--><!--[-->`);
      const each_array_6 = ensure_array_like(data.entries.items);
      for (let $$index_7 = 0, $$length = each_array_6.length; $$index_7 < $$length; $$index_7++) {
        let row = each_array_6[$$index_7];
        $$renderer2.push(`<tr${attr_class("svelte-3rerf8", void 0, { "selected-row": selectedIds.has(row.id) })}>`);
        push_element($$renderer2, "tr", 167, 10);
        $$renderer2.push(`<td class="svelte-3rerf8">`);
        push_element($$renderer2, "td", 168, 12);
        $$renderer2.push(`<input type="checkbox"${attr("checked", selectedIds.has(row.id), true)}/>`);
        push_element($$renderer2, "input", 169, 14);
        pop_element();
        $$renderer2.push(`</td>`);
        pop_element();
        $$renderer2.push(`<td class="cell-id svelte-3rerf8">`);
        push_element($$renderer2, "td", 172, 12);
        $$renderer2.push(`${escape_html(row.id)}</td>`);
        pop_element();
        $$renderer2.push(`<!--[-->`);
        const each_array_7 = ensure_array_like(fields());
        for (let $$index_6 = 0, $$length2 = each_array_7.length; $$index_6 < $$length2; $$index_6++) {
          let field = each_array_7[$$index_6];
          $$renderer2.push(`<td class="cell-value svelte-3rerf8">`);
          push_element($$renderer2, "td", 174, 14);
          $$renderer2.push(`${escape_html(cellValue(row, field.name))}</td>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--><td class="svelte-3rerf8">`);
        push_element($$renderer2, "td", 176, 12);
        $$renderer2.push(`<span class="status-badge svelte-3rerf8"${attr_style("", {
          color: STATUS_COLORS[row.status] ?? "#64748b",
          "border-color": STATUS_COLORS[row.status] ?? "#94a3b8"
        })}>`);
        push_element($$renderer2, "span", 177, 14);
        $$renderer2.push(`${escape_html(STATUS_LABELS[row.status] ?? row.status)} `);
        if (row.isDraft) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<span class="draft-mark svelte-3rerf8">`);
          push_element($$renderer2, "span", 181, 42);
          $$renderer2.push(`下書き</span>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></span>`);
        pop_element();
        $$renderer2.push(`</td>`);
        pop_element();
        $$renderer2.push(`<td class="cell-date svelte-3rerf8">`);
        push_element($$renderer2, "td", 184, 12);
        $$renderer2.push(`${escape_html(row.submittedAt.slice(0, 16).replace("T", " "))}</td>`);
        pop_element();
        $$renderer2.push(`<td class="svelte-3rerf8">`);
        push_element($$renderer2, "td", 185, 12);
        $$renderer2.push(`<form method="POST" action="?/toggleStar"${attr_style("", { display: "inline" })}>`);
        push_element($$renderer2, "form", 187, 14);
        $$renderer2.push(`<input type="hidden" name="entryId"${attr("value", row.id)}/>`);
        push_element($$renderer2, "input", 188, 16);
        pop_element();
        $$renderer2.push(` <input type="hidden" name="starred"${attr("value", row.isStarred ? "0" : "1")}/>`);
        push_element($$renderer2, "input", 189, 16);
        pop_element();
        $$renderer2.push(` <button type="submit" class="star-btn svelte-3rerf8" title="スター" aria-label="スター">`);
        push_element($$renderer2, "button", 190, 16);
        $$renderer2.push(`${escape_html(row.isStarred ? "⭐" : "☆")}</button>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
        $$renderer2.push(` <a${attr("href", `/forms/${stringify(data.form.id)}/entries/${stringify(row.id)}`)} class="link-detail svelte-3rerf8">`);
        push_element($$renderer2, "a", 194, 14);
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
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="pagination svelte-3rerf8">`);
      push_element($$renderer2, "div", 203, 2);
      $$renderer2.push(`<span class="pager-info svelte-3rerf8">`);
      push_element($$renderer2, "span", 204, 4);
      $$renderer2.push(`全 ${escape_html(data.entries.total)} 件 / ${escape_html(data.entries.page)} ページ目</span>`);
      pop_element();
      $$renderer2.push(` <div class="pager-btns svelte-3rerf8">`);
      push_element($$renderer2, "div", 205, 4);
      if (data.entries.page > 1) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<a${attr("href", buildUrl({ page: data.entries.page - 1 }))} class="btn btn-pager svelte-3rerf8">`);
        push_element($$renderer2, "a", 207, 8);
        $$renderer2.push(`← 前</a>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (data.entries.page < totalPages()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<a${attr("href", buildUrl({ page: data.entries.page + 1 }))} class="btn btn-pager svelte-3rerf8">`);
        push_element($$renderer2, "a", 210, 8);
        $$renderer2.push(`次 →</a>`);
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
      if ($$store_subs) unsubscribe_stores($$store_subs);
    },
    _page
  );
}
_page.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { _page as default };
//# sourceMappingURL=_page.svelte-CErFkAyt.js.map
