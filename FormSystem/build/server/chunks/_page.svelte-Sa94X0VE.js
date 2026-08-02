import { au as attr, ay as stringify, an as escape_html, av as attr_class, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/review-request/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      const rr = derived(() => data.reviewRequest);
      const statusLabel = { pending: "レビュー中", approved: "承認済み", rejected: "却下" };
      const statusColor = {
        pending: "badge-yellow",
        approved: "badge-green",
        rejected: "badge-red"
      };
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 16, 0);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.form.id)}`)} class="back-link">`);
      push_element($$renderer2, "a", 17, 2);
      $$renderer2.push(`← フォームに戻る</a>`);
      pop_element();
      $$renderer2.push(` <div class="page-header">`);
      push_element($$renderer2, "div", 18, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 19, 4);
      $$renderer2.push(`<h1 class="page-title">`);
      push_element($$renderer2, "h1", 20, 6);
      $$renderer2.push(`レビュー依頼</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle">`);
      push_element($$renderer2, "p", 21, 6);
      $$renderer2.push(`${escape_html(data.form.title)}</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert alert-error" style="margin-bottom:1rem;">`);
        push_element($$renderer2, "div", 26, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (form?.success) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert alert-success" style="margin-bottom:1rem;">`);
        push_element($$renderer2, "div", 29, 4);
        $$renderer2.push(`操作が完了しました</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (rr()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="card" style="padding:1.5rem; margin-bottom:1.5rem;">`);
        push_element($$renderer2, "div", 34, 4);
        $$renderer2.push(`<div style="display:flex; align-items:center; gap:0.75rem; margin-bottom:1rem;">`);
        push_element($$renderer2, "div", 35, 6);
        $$renderer2.push(`<h2 style="margin:0; font-size:1rem; font-weight:600;">`);
        push_element($$renderer2, "h2", 36, 8);
        $$renderer2.push(`現在のレビュー状況</h2>`);
        pop_element();
        $$renderer2.push(` <span${attr_class(`badge ${stringify(statusColor[rr().status] ?? "badge-gray")}`)}>`);
        push_element($$renderer2, "span", 37, 8);
        $$renderer2.push(`${escape_html(statusLabel[rr().status] ?? rr().status)}</span>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <dl style="display:grid; grid-template-columns:auto 1fr; gap:0.5rem 1rem; font-size:0.875rem;">`);
        push_element($$renderer2, "dl", 39, 6);
        $$renderer2.push(`<dt style="color:var(--text-muted); font-weight:500;">`);
        push_element($$renderer2, "dt", 40, 8);
        $$renderer2.push(`依頼者</dt>`);
        pop_element();
        $$renderer2.push(` <dd style="margin:0;">`);
        push_element($$renderer2, "dd", 41, 8);
        $$renderer2.push(`${escape_html(rr().requestedBy ?? "—")}</dd>`);
        pop_element();
        $$renderer2.push(` <dt style="color:var(--text-muted); font-weight:500;">`);
        push_element($$renderer2, "dt", 42, 8);
        $$renderer2.push(`依頼日時</dt>`);
        pop_element();
        $$renderer2.push(` <dd style="margin:0;">`);
        push_element($$renderer2, "dd", 43, 8);
        $$renderer2.push(`${escape_html(new Date(rr().requestedAt).toLocaleString("ja-JP"))}</dd>`);
        pop_element();
        $$renderer2.push(` <dt style="color:var(--text-muted); font-weight:500;">`);
        push_element($$renderer2, "dt", 44, 8);
        $$renderer2.push(`レビュアー</dt>`);
        pop_element();
        $$renderer2.push(` <dd style="margin:0;">`);
        push_element($$renderer2, "dd", 45, 8);
        $$renderer2.push(`${escape_html(rr().reviewerEmails?.join(", ") ?? "—")}</dd>`);
        pop_element();
        $$renderer2.push(` `);
        if (rr().message) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<dt style="color:var(--text-muted); font-weight:500;">`);
          push_element($$renderer2, "dt", 47, 10);
          $$renderer2.push(`メッセージ</dt>`);
          pop_element();
          $$renderer2.push(` <dd style="margin:0;">`);
          push_element($$renderer2, "dd", 48, 10);
          $$renderer2.push(`${escape_html(rr().message)}</dd>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></dl>`);
        pop_element();
        $$renderer2.push(` `);
        if (rr().status === "pending") {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div style="display:flex; gap:0.5rem; margin-top:1rem;">`);
          push_element($$renderer2, "div", 53, 8);
          $$renderer2.push(`<form method="POST" action="?/updateStatus">`);
          push_element($$renderer2, "form", 54, 10);
          $$renderer2.push(`<input type="hidden" name="status" value="approved"/>`);
          push_element($$renderer2, "input", 55, 12);
          pop_element();
          $$renderer2.push(` <button type="submit" class="btn btn-primary btn-sm">`);
          push_element($$renderer2, "button", 56, 12);
          $$renderer2.push(`承認</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(` <form method="POST" action="?/updateStatus">`);
          push_element($$renderer2, "form", 58, 10);
          $$renderer2.push(`<input type="hidden" name="status" value="rejected"/>`);
          push_element($$renderer2, "input", 59, 12);
          pop_element();
          $$renderer2.push(` <button type="submit" class="btn btn-danger btn-sm">`);
          push_element($$renderer2, "button", 60, 12);
          $$renderer2.push(`却下</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="card" style="padding:1.5rem;">`);
      push_element($$renderer2, "div", 68, 2);
      $$renderer2.push(`<h2 style="margin:0 0 1rem; font-size:1rem; font-weight:600;">`);
      push_element($$renderer2, "h2", 69, 4);
      $$renderer2.push(`${escape_html(rr() ? "再レビューを依頼する" : "新規レビュー依頼")}</h2>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/request" style="display:flex; flex-direction:column; gap:0.875rem;">`);
      push_element($$renderer2, "form", 72, 4);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 73, 6);
      $$renderer2.push(`<label style="display:block; font-size:0.8rem; font-weight:500; color:var(--text-secondary); margin-bottom:0.3rem;">`);
      push_element($$renderer2, "label", 74, 8);
      $$renderer2.push(`レビュアーのメールアドレス <span style="color:var(--danger);">`);
      push_element($$renderer2, "span", 75, 24);
      $$renderer2.push(`*</span>`);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <textarea name="reviewerEmails" rows="3" placeholder="reviewer1@example.com reviewer2@example.com" class="input" style="width:100%; resize:vertical;">`);
      push_element($$renderer2, "textarea", 77, 8);
      const $$body = escape_html(rr()?.reviewerEmails?.join("\n") ?? "");
      if ($$body) {
        $$renderer2.push(`${$$body}`);
      }
      $$renderer2.push(`</textarea>`);
      pop_element();
      $$renderer2.push(` <p style="font-size:0.75rem; color:var(--text-muted); margin-top:0.25rem;">`);
      push_element($$renderer2, "p", 85, 8);
      $$renderer2.push(`複数の場合は改行、カンマ、セミコロンで区切って入力</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div>`);
      push_element($$renderer2, "div", 87, 6);
      $$renderer2.push(`<label style="display:block; font-size:0.8rem; font-weight:500; color:var(--text-secondary); margin-bottom:0.3rem;">`);
      push_element($$renderer2, "label", 88, 8);
      $$renderer2.push(`メッセージ（任意）</label>`);
      pop_element();
      $$renderer2.push(` <textarea name="message" rows="4" placeholder="レビューをお願いします。特に〇〇の部分を重点的に確認してください。" class="input" style="width:100%; resize:vertical;">`);
      push_element($$renderer2, "textarea", 91, 8);
      $$renderer2.push(`</textarea>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div>`);
      push_element($$renderer2, "div", 99, 6);
      $$renderer2.push(`<button type="submit" class="btn btn-primary">`);
      push_element($$renderer2, "button", 100, 8);
      $$renderer2.push(`レビュー依頼を送信</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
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
//# sourceMappingURL=_page.svelte-Sa94X0VE.js.map
