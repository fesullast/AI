import { au as attr, ay as stringify, an as escape_html, az as attr_style, at as ensure_array_like, av as attr_class, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { h as html } from './html-CYlEsJIe.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/entries/[entryId]/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      const STATUS_LABELS = {
        new: "新規",
        in_review: "確認中",
        approved: "承認済",
        rejected: "却下",
        returned: "差し戻し"
      };
      const STATUS_COLORS = {
        new: "#64748b",
        in_review: "#d97706",
        approved: "#16a34a",
        rejected: "#dc2626",
        returned: "#7c3aed"
      };
      const STATUS_BG = {
        new: "#f1f5f9",
        in_review: "#fef3c7",
        approved: "#dcfce7",
        rejected: "#fee2e2",
        returned: "#f5f3ff"
      };
      let currentStatus = data.entry.status ?? "new";
      let returnNote = data.entry.statusNote ?? "";
      let tagInput = data.entry.tags ?? "";
      let commentText = "";
      function renderComment(text) {
        return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/@(\w+)/g, '<strong style="color:var(--accent);">@$1</strong>');
      }
      let isLocked = data.entry.isLocked ?? false;
      let translating = false;
      function displayValue(fieldName) {
        const v = data.entry.dataJson[fieldName];
        if (v === void 0 || v === null || v === "") return "（未入力）";
        if (Array.isArray(v)) return v.length > 0 ? v.join("、") : "（未選択）";
        return String(v);
      }
      const actionButtons = derived(() => {
        switch (currentStatus) {
          case "new":
            return [
              { label: "確認開始", status: "in_review", style: "warning" },
              { label: "承認", status: "approved", style: "success" },
              { label: "却下", status: "rejected", style: "danger" }
            ];
          case "in_review":
            return [
              { label: "承認", status: "approved", style: "success" },
              { label: "却下", status: "rejected", style: "danger" },
              { label: "差し戻し", status: "returned", style: "purple" }
            ];
          case "returned":
            return [{ label: "再度確認", status: "in_review", style: "warning" }];
          default:
            return [];
        }
      });
      const isTerminal = derived(() => currentStatus === "approved" || currentStatus === "rejected");
      $$renderer2.push(`<div class="page svelte-w5l8iu">`);
      push_element($$renderer2, "div", 98, 0);
      $$renderer2.push(`<header class="page-header svelte-w5l8iu">`);
      push_element($$renderer2, "header", 99, 2);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.entry.formId)}/entries`)} class="back-link no-print svelte-w5l8iu">`);
      push_element($$renderer2, "a", 100, 4);
      $$renderer2.push(`← データ一覧に戻る</a>`);
      pop_element();
      $$renderer2.push(` <div class="header-row svelte-w5l8iu">`);
      push_element($$renderer2, "div", 101, 4);
      $$renderer2.push(`<h1 class="page-title svelte-w5l8iu">`);
      push_element($$renderer2, "h1", 102, 6);
      $$renderer2.push(`入力データ詳細 — 受付番号 ${escape_html(data.entry.id)} `);
      if (isLocked) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="lock-badge svelte-w5l8iu">`);
        push_element($$renderer2, "span", 104, 22);
        $$renderer2.push(`🔒 ロック中</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <form method="POST" action="?/toggleStar"${attr_style("", { display: "inline" })}>`);
      push_element($$renderer2, "form", 106, 8);
      $$renderer2.push(`<input type="hidden" name="starred"${attr("value", data.entry.isStarred ? "0" : "1")}/>`);
      push_element($$renderer2, "input", 107, 10);
      pop_element();
      $$renderer2.push(` <button type="submit" class="star-btn-detail svelte-w5l8iu"${attr("title", data.entry.isStarred ? "スターを外す" : "スターを付ける")}>`);
      push_element($$renderer2, "button", 108, 10);
      $$renderer2.push(`${escape_html(data.entry.isStarred ? "⭐" : "☆")}</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</h1>`);
      pop_element();
      $$renderer2.push(` <div class="header-actions no-print svelte-w5l8iu">`);
      push_element($$renderer2, "div", 113, 6);
      if (data.isAdmin) {
        $$renderer2.push("<!--[0-->");
        if (isLocked) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<form method="POST" action="?/unlockEntry">`);
          push_element($$renderer2, "form", 116, 12);
          $$renderer2.push(`<button type="submit" class="btn-lock unlock svelte-w5l8iu">`);
          push_element($$renderer2, "button", 117, 14);
          $$renderer2.push(`🔓 ロック解除</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<form method="POST" action="?/lockEntry">`);
          push_element($$renderer2, "form", 120, 12);
          $$renderer2.push(`<button type="submit" class="btn-lock svelte-w5l8iu">`);
          push_element($$renderer2, "button", 121, 14);
          $$renderer2.push(`🔒 ロック</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <a${attr("href", `/forms/${stringify(data.entry.formId)}/entries/${stringify(data.entry.id)}/receipt`)} class="btn-receipt svelte-w5l8iu">`);
      push_element($$renderer2, "a", 125, 8);
      $$renderer2.push(`受付票を表示</a>`);
      pop_element();
      $$renderer2.push(` <button class="btn-print svelte-w5l8iu">`);
      push_element($$renderer2, "button", 126, 8);
      $$renderer2.push(`🖨 印刷</button>`);
      pop_element();
      $$renderer2.push(` <button class="btn-translate svelte-w5l8iu"${attr("disabled", translating, true)}>`);
      push_element($$renderer2, "button", 127, 8);
      $$renderer2.push(`${escape_html("🌐 翻訳")}</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` <div class="status-panel no-print svelte-w5l8iu">`);
      push_element($$renderer2, "div", 135, 2);
      $$renderer2.push(`<div class="status-current svelte-w5l8iu"${attr_style("", {
        background: STATUS_BG[currentStatus],
        "border-color": STATUS_COLORS[currentStatus]
      })}>`);
      push_element($$renderer2, "div", 136, 4);
      $$renderer2.push(`<span class="status-label-text svelte-w5l8iu">`);
      push_element($$renderer2, "span", 137, 6);
      $$renderer2.push(`現在のステータス</span>`);
      pop_element();
      $$renderer2.push(` <span class="status-badge svelte-w5l8iu"${attr_style("", { color: STATUS_COLORS[currentStatus] })}>`);
      push_element($$renderer2, "span", 138, 6);
      $$renderer2.push(`${escape_html(STATUS_LABELS[currentStatus] ?? currentStatus)}</span>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.entry.statusNote) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span class="status-note svelte-w5l8iu">`);
        push_element($$renderer2, "span", 142, 8);
        $$renderer2.push(`メモ: ${escape_html(data.entry.statusNote)}</span>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.success) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="status-saved-msg svelte-w5l8iu">`);
        push_element($$renderer2, "div", 147, 6);
        $$renderer2.push(`✓ ステータスを更新しました（${escape_html(STATUS_LABELS[form.status] ?? form.status)}）</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (!isTerminal()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="action-area svelte-w5l8iu">`);
        push_element($$renderer2, "div", 151, 6);
        if (currentStatus === "in_review" || currentStatus === "returned") {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="return-note-row svelte-w5l8iu">`);
          push_element($$renderer2, "div", 153, 10);
          $$renderer2.push(`<label class="return-note-label svelte-w5l8iu" for="returnNote">`);
          push_element($$renderer2, "label", 154, 12);
          $$renderer2.push(`${escape_html(currentStatus === "returned" ? "差し戻しコメント（記録）" : "メモ（任意）")}</label>`);
          pop_element();
          $$renderer2.push(` <input id="returnNote" type="text"${attr("value", returnNote)}${attr("placeholder", currentStatus === "returned" ? "差し戻し理由を記入…" : "メモを入力…")} class="return-note-input svelte-w5l8iu"/>`);
          push_element($$renderer2, "input", 157, 12);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <div class="action-buttons svelte-w5l8iu">`);
        push_element($$renderer2, "div", 167, 8);
        $$renderer2.push(`<!--[-->`);
        const each_array = ensure_array_like(actionButtons());
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let btn = each_array[$$index];
          $$renderer2.push(`<form method="POST" action="?/updateStatus" class="action-form svelte-w5l8iu">`);
          push_element($$renderer2, "form", 169, 12);
          $$renderer2.push(`<input type="hidden" name="status"${attr("value", btn.status)}/>`);
          push_element($$renderer2, "input", 170, 14);
          pop_element();
          $$renderer2.push(` <input type="hidden" name="statusNote"${attr("value", returnNote)}/>`);
          push_element($$renderer2, "input", 171, 14);
          pop_element();
          $$renderer2.push(` <button type="submit"${attr_class(`btn-action btn-${stringify(btn.style)}`, "svelte-w5l8iu")}>`);
          push_element($$renderer2, "button", 172, 14);
          $$renderer2.push(`${escape_html(btn.label)}</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<div class="terminal-notice svelte-w5l8iu"${attr_style("", { color: STATUS_COLORS[currentStatus] })}>`);
        push_element($$renderer2, "div", 184, 6);
        $$renderer2.push(`このエントリは「${escape_html(STATUS_LABELS[currentStatus])}」で確定しています。</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div class="card svelte-w5l8iu">`);
      push_element($$renderer2, "div", 190, 2);
      $$renderer2.push(`<div class="meta-row svelte-w5l8iu">`);
      push_element($$renderer2, "div", 191, 4);
      $$renderer2.push(`<dl class="meta-dl svelte-w5l8iu">`);
      push_element($$renderer2, "dl", 192, 6);
      $$renderer2.push(`<dt class="svelte-w5l8iu">`);
      push_element($$renderer2, "dt", 193, 8);
      $$renderer2.push(`フォーム名</dt>`);
      pop_element();
      $$renderer2.push(` <dd class="svelte-w5l8iu">`);
      push_element($$renderer2, "dd", 194, 8);
      $$renderer2.push(`${escape_html(data.entry.form.title)}</dd>`);
      pop_element();
      $$renderer2.push(` <dt class="svelte-w5l8iu">`);
      push_element($$renderer2, "dt", 195, 8);
      $$renderer2.push(`登録日時</dt>`);
      pop_element();
      $$renderer2.push(` <dd class="svelte-w5l8iu">`);
      push_element($$renderer2, "dd", 196, 8);
      $$renderer2.push(`${escape_html(data.entry.submittedAt.slice(0, 16).replace("T", " "))}</dd>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.entry.submittedByUser) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<dt class="svelte-w5l8iu">`);
        push_element($$renderer2, "dt", 198, 10);
        $$renderer2.push(`送信ユーザー</dt>`);
        pop_element();
        $$renderer2.push(` <dd class="svelte-w5l8iu">`);
        push_element($$renderer2, "dd", 199, 10);
        $$renderer2.push(`${escape_html(data.entry.submittedByUser.username)}</dd>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></dl>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <hr class="divider svelte-w5l8iu"/>`);
      push_element($$renderer2, "hr", 204, 4);
      pop_element();
      $$renderer2.push(` <table class="detail-table svelte-w5l8iu">`);
      push_element($$renderer2, "table", 206, 4);
      $$renderer2.push(`<thead>`);
      push_element($$renderer2, "thead", 207, 6);
      $$renderer2.push(`<tr>`);
      push_element($$renderer2, "tr", 208, 8);
      $$renderer2.push(`<th class="svelte-w5l8iu">`);
      push_element($$renderer2, "th", 209, 10);
      $$renderer2.push(`項目名</th>`);
      pop_element();
      $$renderer2.push(`<th class="svelte-w5l8iu">`);
      push_element($$renderer2, "th", 210, 10);
      $$renderer2.push(`入力値</th>`);
      pop_element();
      $$renderer2.push(`</tr>`);
      pop_element();
      $$renderer2.push(`</thead>`);
      pop_element();
      $$renderer2.push(`<tbody>`);
      push_element($$renderer2, "tbody", 213, 6);
      $$renderer2.push(`<!--[-->`);
      const each_array_1 = ensure_array_like(data.fields);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let field = each_array_1[$$index_1];
        $$renderer2.push(`<tr class="svelte-w5l8iu">`);
        push_element($$renderer2, "tr", 215, 10);
        $$renderer2.push(`<td class="field-label svelte-w5l8iu">`);
        push_element($$renderer2, "td", 216, 12);
        $$renderer2.push(`${escape_html(field.label)} `);
        if (field.required) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<span class="required-mark svelte-w5l8iu">`);
          push_element($$renderer2, "span", 218, 34);
          $$renderer2.push(`*</span>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></td>`);
        pop_element();
        $$renderer2.push(`<td${attr_class("field-value svelte-w5l8iu", void 0, { "empty": !data.entry.dataJson[field.name] })}>`);
        push_element($$renderer2, "td", 220, 12);
        $$renderer2.push(`${escape_html(displayValue(field.name))} `);
        {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--></td>`);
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
      $$renderer2.push(` <div class="card side-card no-print svelte-w5l8iu">`);
      push_element($$renderer2, "div", 233, 2);
      $$renderer2.push(`<div class="side-section-title svelte-w5l8iu">`);
      push_element($$renderer2, "div", 234, 4);
      $$renderer2.push(`🏷 タグ</div>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/setTags" class="tag-form svelte-w5l8iu">`);
      push_element($$renderer2, "form", 235, 4);
      $$renderer2.push(`<input type="text" name="tags"${attr("value", tagInput)} placeholder="タグをカンマ区切りで入力" class="tag-input svelte-w5l8iu"/>`);
      push_element($$renderer2, "input", 236, 6);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn-save svelte-w5l8iu">`);
      push_element($$renderer2, "button", 237, 6);
      $$renderer2.push(`保存</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(` `);
      if (tagInput) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="tag-chips svelte-w5l8iu">`);
        push_element($$renderer2, "div", 240, 6);
        $$renderer2.push(`<!--[-->`);
        const each_array_2 = ensure_array_like(tagInput.split(",").map((t) => t.trim()).filter(Boolean));
        for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
          let tag = each_array_2[$$index_2];
          $$renderer2.push(`<span class="tag-chip svelte-w5l8iu">`);
          push_element($$renderer2, "span", 242, 10);
          $$renderer2.push(`${escape_html(tag)}</span>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div class="card side-card no-print svelte-w5l8iu">`);
      push_element($$renderer2, "div", 249, 2);
      $$renderer2.push(`<div class="side-section-title svelte-w5l8iu">`);
      push_element($$renderer2, "div", 250, 4);
      $$renderer2.push(`💬 コメント・メモ</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (data.comments?.length > 0) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<ul class="comment-list svelte-w5l8iu">`);
        push_element($$renderer2, "ul", 252, 6);
        $$renderer2.push(`<!--[-->`);
        const each_array_3 = ensure_array_like(data.comments);
        for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
          let c = each_array_3[$$index_3];
          $$renderer2.push(`<li class="comment-item svelte-w5l8iu">`);
          push_element($$renderer2, "li", 254, 10);
          $$renderer2.push(`<div class="comment-meta svelte-w5l8iu">`);
          push_element($$renderer2, "div", 255, 12);
          $$renderer2.push(`<strong>`);
          push_element($$renderer2, "strong", 256, 14);
          $$renderer2.push(`${escape_html(c.user?.username ?? "不明")}</strong>`);
          pop_element();
          $$renderer2.push(` <time>`);
          push_element($$renderer2, "time", 257, 14);
          $$renderer2.push(`${escape_html((c.createdAt ?? "").slice(0, 16).replace("T", " "))}</time>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(` <p class="comment-body svelte-w5l8iu">`);
          push_element($$renderer2, "p", 260, 12);
          $$renderer2.push(`${html(renderComment(c.comment))}</p>`);
          pop_element();
          $$renderer2.push(`</li>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></ul>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<p class="comment-empty svelte-w5l8iu">`);
        push_element($$renderer2, "p", 265, 6);
        $$renderer2.push(`コメントはまだありません</p>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--> <form method="POST" action="?/addComment" class="comment-form svelte-w5l8iu">`);
      push_element($$renderer2, "form", 267, 4);
      $$renderer2.push(`<textarea name="comment" placeholder="コメントを入力… (@ユーザー名 でメンション)" class="comment-input svelte-w5l8iu" rows="3" required="">`);
      push_element($$renderer2, "textarea", 268, 6);
      const $$body = escape_html(commentText);
      if ($$body) {
        $$renderer2.push(`${$$body}`);
      }
      $$renderer2.push(`</textarea>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn-save svelte-w5l8iu"${attr("disabled", !commentText.trim(), true)}>`);
      push_element($$renderer2, "button", 269, 6);
      $$renderer2.push(`送信</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card section-card no-print svelte-w5l8iu">`);
      push_element($$renderer2, "div", 274, 2);
      $$renderer2.push(`<h3 class="section-title">`);
      push_element($$renderer2, "h3", 275, 4);
      $$renderer2.push(`📤 回答の転送</h3>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/forward" class="forward-form svelte-w5l8iu">`);
      push_element($$renderer2, "form", 276, 4);
      $$renderer2.push(`<div class="forward-row svelte-w5l8iu">`);
      push_element($$renderer2, "div", 277, 6);
      $$renderer2.push(`<input type="email" name="toEmail" placeholder="転送先メールアドレス" class="forward-email svelte-w5l8iu" required=""/>`);
      push_element($$renderer2, "input", 278, 8);
      pop_element();
      $$renderer2.push(` <input type="text" name="note" placeholder="メモ（任意）" class="forward-note svelte-w5l8iu"/>`);
      push_element($$renderer2, "input", 279, 8);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn-forward svelte-w5l8iu">`);
      push_element($$renderer2, "button", 280, 8);
      $$renderer2.push(`転送する</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.action === "forward" && form?.success) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="forward-ok svelte-w5l8iu">`);
        push_element($$renderer2, "p", 284, 6);
        $$renderer2.push(`✅ 転送しました</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="forward-err svelte-w5l8iu">`);
        push_element($$renderer2, "p", 287, 6);
        $$renderer2.push(`${escape_html(form.error)}</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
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
//# sourceMappingURL=_page.svelte-CU5bkLg6.js.map
