import { at as ensure_array_like, an as escape_html, av as attr_class, au as attr } from './index2-BKG4lILL.js';
import { g as goto } from './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/notifications/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      const SYSTEM_TAGS = [
        {
          tag: "{{form_title}}",
          label: "フォームタイトル",
          desc: "フォームの名称。例: 「採用申込フォーム」"
        },
        {
          tag: "{{submitted_at}}",
          label: "送信日時",
          desc: "入力が送信された日時。例: 「2026-06-07 14:30:00」"
        }
      ];
      let copiedTag = null;
      $$renderer2.push(`<div class="page svelte-18uspmm">`);
      push_element($$renderer2, "div", 27, 0);
      $$renderer2.push(`<a href="/settings" class="back-link">`);
      push_element($$renderer2, "a", 28, 2);
      $$renderer2.push(`← システム設定に戻る</a>`);
      pop_element();
      $$renderer2.push(` <header class="page-header">`);
      push_element($$renderer2, "header", 29, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 30, 4);
      $$renderer2.push(`<h1 class="page-title">`);
      push_element($$renderer2, "h1", 31, 6);
      $$renderer2.push(`🔔 通知設定</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle svelte-18uspmm">`);
      push_element($$renderer2, "p", 32, 6);
      $$renderer2.push(`フォーム送信時に各チャンネルへ通知を送信します</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <label class="form-select-wrap svelte-18uspmm">`);
      push_element($$renderer2, "label", 34, 4);
      $$renderer2.push(`<span class="select-label svelte-18uspmm">`);
      push_element($$renderer2, "span", 35, 6);
      $$renderer2.push(`対象フォーム</span>`);
      pop_element();
      $$renderer2.push(` `);
      $$renderer2.select(
        {
          class: "select",
          value: data.selectedFormId,
          onchange: (e) => goto(`?formId=${e.target.value}`)
        },
        ($$renderer3) => {
          $$renderer3.push(`<!--[-->`);
          const each_array = ensure_array_like(data.forms);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let f = each_array[$$index];
            $$renderer3.option({ value: f.id }, ($$renderer4) => {
              push_element($$renderer4, "option", 39, 10);
              $$renderer4.push(`${escape_html(f.title)}`);
              pop_element();
            });
          }
          $$renderer3.push(`<!--]-->`);
        },
        "svelte-18uspmm"
      );
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(`</header>`);
      pop_element();
      $$renderer2.push(` `);
      if (!data.selectedFormId) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="empty-state">`);
        push_element($$renderer2, "div", 46, 4);
        $$renderer2.push(`<p>`);
        push_element($$renderer2, "p", 46, 29);
        $$renderer2.push(`フォームを選択してください</p>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        if (form?.success) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="alert alert-success">`);
          push_element($$renderer2, "div", 50, 6);
          $$renderer2.push(`保存しました ✓</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <details class="tag-ref svelte-18uspmm" open="">`);
        push_element($$renderer2, "details", 54, 4);
        $$renderer2.push(`<summary class="tag-ref-summary svelte-18uspmm">`);
        push_element($$renderer2, "summary", 55, 6);
        $$renderer2.push(`<span class="summary-title svelte-18uspmm">`);
        push_element($$renderer2, "span", 56, 8);
        $$renderer2.push(`📎 利用可能なテンプレートタグ</span>`);
        pop_element();
        $$renderer2.push(` <span class="summary-hint svelte-18uspmm">`);
        push_element($$renderer2, "span", 57, 8);
        $$renderer2.push(`クリックでコピー</span>`);
        pop_element();
        $$renderer2.push(`</summary>`);
        pop_element();
        $$renderer2.push(` <div class="tag-ref-body svelte-18uspmm">`);
        push_element($$renderer2, "div", 59, 6);
        $$renderer2.push(`<div class="tag-section svelte-18uspmm">`);
        push_element($$renderer2, "div", 62, 8);
        $$renderer2.push(`<p class="tag-section-label svelte-18uspmm">`);
        push_element($$renderer2, "p", 63, 10);
        $$renderer2.push(`システム共通</p>`);
        pop_element();
        $$renderer2.push(` <div class="tag-table svelte-18uspmm">`);
        push_element($$renderer2, "div", 64, 10);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(SYSTEM_TAGS);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let t = each_array_1[$$index_1];
          $$renderer2.push(`<div class="tag-row svelte-18uspmm">`);
          push_element($$renderer2, "div", 66, 14);
          $$renderer2.push(`<button${attr_class("tag-copy-btn svelte-18uspmm", void 0, { "copied": copiedTag === t.tag })} title="クリックでコピー">`);
          push_element($$renderer2, "button", 67, 16);
          $$renderer2.push(`<code class="svelte-18uspmm">`);
          push_element($$renderer2, "code", 69, 18);
          $$renderer2.push(`${escape_html(t.tag)}</code>`);
          pop_element();
          $$renderer2.push(` <span class="copy-indicator svelte-18uspmm">`);
          push_element($$renderer2, "span", 70, 18);
          $$renderer2.push(`${escape_html(copiedTag === t.tag ? "✓" : "📋")}</span>`);
          pop_element();
          $$renderer2.push(`</button>`);
          pop_element();
          $$renderer2.push(` <div class="tag-info svelte-18uspmm">`);
          push_element($$renderer2, "div", 72, 16);
          $$renderer2.push(`<span class="tag-label svelte-18uspmm">`);
          push_element($$renderer2, "span", 73, 18);
          $$renderer2.push(`${escape_html(t.label)}</span>`);
          pop_element();
          $$renderer2.push(` <span class="tag-desc svelte-18uspmm">`);
          push_element($$renderer2, "span", 74, 18);
          $$renderer2.push(`${escape_html(t.desc)}</span>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` `);
        if (data.fieldTagDefs.length > 0) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<div class="tag-section svelte-18uspmm">`);
          push_element($$renderer2, "div", 83, 10);
          $$renderer2.push(`<p class="tag-section-label svelte-18uspmm">`);
          push_element($$renderer2, "p", 84, 12);
          $$renderer2.push(`フォームフィールド値</p>`);
          pop_element();
          $$renderer2.push(` <div class="tag-table svelte-18uspmm">`);
          push_element($$renderer2, "div", 85, 12);
          $$renderer2.push(`<!--[-->`);
          const each_array_2 = ensure_array_like(data.fieldTagDefs);
          for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
            let t = each_array_2[$$index_2];
            $$renderer2.push(`<div class="tag-row svelte-18uspmm">`);
            push_element($$renderer2, "div", 87, 16);
            $$renderer2.push(`<button${attr_class("tag-copy-btn fld svelte-18uspmm", void 0, { "copied": copiedTag === t.tag })} title="クリックでコピー">`);
            push_element($$renderer2, "button", 88, 18);
            $$renderer2.push(`<code class="svelte-18uspmm">`);
            push_element($$renderer2, "code", 90, 20);
            $$renderer2.push(`${escape_html(t.tag)}</code>`);
            pop_element();
            $$renderer2.push(` <span class="copy-indicator svelte-18uspmm">`);
            push_element($$renderer2, "span", 91, 20);
            $$renderer2.push(`${escape_html(copiedTag === t.tag ? "✓" : "📋")}</span>`);
            pop_element();
            $$renderer2.push(`</button>`);
            pop_element();
            $$renderer2.push(` <div class="tag-info svelte-18uspmm">`);
            push_element($$renderer2, "div", 93, 18);
            $$renderer2.push(`<span class="tag-label svelte-18uspmm">`);
            push_element($$renderer2, "span", 94, 20);
            $$renderer2.push(`${escape_html(t.label)}</span>`);
            pop_element();
            $$renderer2.push(` <span class="tag-desc svelte-18uspmm">`);
            push_element($$renderer2, "span", 95, 20);
            $$renderer2.push(`フィールド「${escape_html(t.label)}」に入力された値。フィールド名: <code class="inline-code svelte-18uspmm">`);
            push_element($$renderer2, "code", 95, 75);
            $$renderer2.push(`${escape_html(t.name)}</code>`);
            pop_element();
            $$renderer2.push(`</span>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
            $$renderer2.push(`</div>`);
            pop_element();
          }
          $$renderer2.push(`<!--]--></div>`);
          pop_element();
          $$renderer2.push(`</div>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<p class="tag-empty svelte-18uspmm">`);
          push_element($$renderer2, "p", 102, 10);
          $$renderer2.push(`このフォームには入力フィールドがありません</p>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</details>`);
        pop_element();
        $$renderer2.push(` <div class="columns svelte-18uspmm">`);
        push_element($$renderer2, "div", 109, 4);
        $$renderer2.push(`<section class="channel-card svelte-18uspmm">`);
        push_element($$renderer2, "section", 112, 6);
        $$renderer2.push(`<h2 class="channel-title svelte-18uspmm">`);
        push_element($$renderer2, "h2", 113, 8);
        $$renderer2.push(`📧 メール通知</h2>`);
        pop_element();
        $$renderer2.push(` `);
        if (form?.error && form?._action === "saveEmail") {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p class="ch-error svelte-18uspmm">`);
          push_element($$renderer2, "p", 115, 10);
          $$renderer2.push(`${escape_html(form.error)}</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <form method="POST" action="?/saveEmail">`);
        push_element($$renderer2, "form", 117, 8);
        $$renderer2.push(`<input type="hidden" name="formId"${attr("value", data.selectedFormId)}/>`);
        push_element($$renderer2, "input", 118, 10);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 119, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 120, 12);
        $$renderer2.push(`有効</span>`);
        pop_element();
        $$renderer2.push(` <input type="checkbox" name="isEnabled" value="true"${attr("checked", data.emailTmpl?.isEnabled ?? false, true)} class="svelte-18uspmm"/>`);
        push_element($$renderer2, "input", 121, 12);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 123, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 124, 12);
        $$renderer2.push(`宛先（改行区切りで複数指定可）</span>`);
        pop_element();
        $$renderer2.push(` <textarea name="to"${attr("rows", 3)} placeholder="user@example.com admin@example.com" class="svelte-18uspmm">`);
        push_element($$renderer2, "textarea", 125, 12);
        const $$body = escape_html(data.emailTmpl?.extraJson?.to?.join("\n") ?? "");
        if ($$body) {
          $$renderer2.push(`${$$body}`);
        }
        $$renderer2.push(`</textarea>`);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 128, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 129, 12);
        $$renderer2.push(`CC（改行区切り、省略可）</span>`);
        pop_element();
        $$renderer2.push(` <textarea name="cc"${attr("rows", 2)} placeholder="cc@example.com" class="svelte-18uspmm">`);
        push_element($$renderer2, "textarea", 130, 12);
        const $$body_1 = escape_html(data.emailTmpl?.extraJson?.cc?.join("\n") ?? "");
        if ($$body_1) {
          $$renderer2.push(`${$$body_1}`);
        }
        $$renderer2.push(`</textarea>`);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 133, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 134, 12);
        $$renderer2.push(`件名テンプレート</span>`);
        pop_element();
        $$renderer2.push(` <input type="text" name="subjectTemplate"${attr("value", data.emailTmpl?.subjectTemplate ?? "新規入力: {{form_title}}")} class="svelte-18uspmm"/>`);
        push_element($$renderer2, "input", 135, 12);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 138, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 139, 12);
        $$renderer2.push(`本文テンプレート</span>`);
        pop_element();
        $$renderer2.push(` <textarea id="email-body" name="bodyTemplate"${attr("rows", 7)} class="svelte-18uspmm">`);
        push_element($$renderer2, "textarea", 140, 12);
        const $$body_2 = escape_html(data.emailTmpl?.bodyTemplate ?? "{{form_title}} に新規入力がありました。\n登録日時: {{submitted_at}}");
        if ($$body_2) {
          $$renderer2.push(`${$$body_2}`);
        }
        $$renderer2.push(`</textarea>`);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <div class="field svelte-18uspmm">`);
        push_element($$renderer2, "div", 143, 10);
        $$renderer2.push(`<span class="field-label svelte-18uspmm">`);
        push_element($$renderer2, "span", 144, 12);
        $$renderer2.push(`通知対象ロール（未選択 = 全ロールに通知）</span>`);
        pop_element();
        $$renderer2.push(` <div class="role-check-row svelte-18uspmm">`);
        push_element($$renderer2, "div", 145, 12);
        $$renderer2.push(`<!--[-->`);
        const each_array_3 = ensure_array_like(data.availableRoles);
        for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
          let role = each_array_3[$$index_3];
          $$renderer2.push(`<label class="role-check svelte-18uspmm">`);
          push_element($$renderer2, "label", 147, 16);
          $$renderer2.push(`<input type="checkbox" name="notifyRoles"${attr("value", role)}${attr("checked", (data.emailTmpl?.notifyRoles ?? []).includes(role), true)} class="svelte-18uspmm"/>`);
          push_element($$renderer2, "input", 148, 18);
          pop_element();
          $$renderer2.push(` ${escape_html(role)}</label>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <div class="ch-actions svelte-18uspmm">`);
        push_element($$renderer2, "div", 155, 10);
        $$renderer2.push(`<button type="submit" class="btn btn-primary btn-sm svelte-18uspmm">`);
        push_element($$renderer2, "button", 156, 12);
        $$renderer2.push(`保存</button>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
        $$renderer2.push(` <form method="POST" action="?/testEmail">`);
        push_element($$renderer2, "form", 159, 8);
        $$renderer2.push(`<input type="hidden" name="bodyTemplate"${attr("value", data.emailTmpl?.bodyTemplate ?? "")}/>`);
        push_element($$renderer2, "input", 160, 10);
        pop_element();
        $$renderer2.push(` <input type="hidden" name="subjectTemplate"${attr("value", data.emailTmpl?.subjectTemplate ?? "")}/>`);
        push_element($$renderer2, "input", 161, 10);
        pop_element();
        $$renderer2.push(` <input type="hidden" name="to"${attr("value", data.emailTmpl?.extraJson?.to?.join(",") ?? "")}/>`);
        push_element($$renderer2, "input", 162, 10);
        pop_element();
        $$renderer2.push(` <button type="submit" class="btn btn-ghost btn-sm svelte-18uspmm">`);
        push_element($$renderer2, "button", 163, 10);
        $$renderer2.push(`テスト送信</button>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
        $$renderer2.push(`</section>`);
        pop_element();
        $$renderer2.push(` <section class="channel-card svelte-18uspmm">`);
        push_element($$renderer2, "section", 168, 6);
        $$renderer2.push(`<h2 class="channel-title svelte-18uspmm">`);
        push_element($$renderer2, "h2", 169, 8);
        $$renderer2.push(`💬 Slack 通知</h2>`);
        pop_element();
        $$renderer2.push(` `);
        if (form?.error && form?._action === "saveSlack") {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p class="ch-error svelte-18uspmm">`);
          push_element($$renderer2, "p", 171, 10);
          $$renderer2.push(`${escape_html(form.error)}</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <form method="POST" action="?/saveSlack">`);
        push_element($$renderer2, "form", 173, 8);
        $$renderer2.push(`<input type="hidden" name="formId"${attr("value", data.selectedFormId)}/>`);
        push_element($$renderer2, "input", 174, 10);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 175, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 175, 31);
        $$renderer2.push(`有効</span>`);
        pop_element();
        $$renderer2.push(` <input type="checkbox" name="isEnabled" value="true"${attr("checked", data.slackTmpl?.isEnabled ?? false, true)} class="svelte-18uspmm"/>`);
        push_element($$renderer2, "input", 176, 12);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 178, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 178, 31);
        $$renderer2.push(`Webhook URL</span>`);
        pop_element();
        $$renderer2.push(` <input type="url" name="webhookUrl"${attr("value", data.slackTmpl?.extraJson?.webhookUrl ?? "")} placeholder="https://hooks.slack.com/services/..." class="svelte-18uspmm"/>`);
        push_element($$renderer2, "input", 179, 12);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 183, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 184, 12);
        $$renderer2.push(`本文テンプレート</span>`);
        pop_element();
        $$renderer2.push(` <textarea id="slack-body" name="bodyTemplate"${attr("rows", 5)} class="svelte-18uspmm">`);
        push_element($$renderer2, "textarea", 185, 12);
        const $$body_3 = escape_html(data.slackTmpl?.bodyTemplate ?? "{{form_title}} に新規入力 ({{submitted_at}})");
        if ($$body_3) {
          $$renderer2.push(`${$$body_3}`);
        }
        $$renderer2.push(`</textarea>`);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <div class="field svelte-18uspmm">`);
        push_element($$renderer2, "div", 188, 10);
        $$renderer2.push(`<span class="field-label svelte-18uspmm">`);
        push_element($$renderer2, "span", 189, 12);
        $$renderer2.push(`通知対象ロール（未選択 = 全ロールに通知）</span>`);
        pop_element();
        $$renderer2.push(` <div class="role-check-row svelte-18uspmm">`);
        push_element($$renderer2, "div", 190, 12);
        $$renderer2.push(`<!--[-->`);
        const each_array_4 = ensure_array_like(data.availableRoles);
        for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
          let role = each_array_4[$$index_4];
          $$renderer2.push(`<label class="role-check svelte-18uspmm">`);
          push_element($$renderer2, "label", 192, 16);
          $$renderer2.push(`<input type="checkbox" name="notifyRoles"${attr("value", role)}${attr("checked", (data.slackTmpl?.notifyRoles ?? []).includes(role), true)} class="svelte-18uspmm"/>`);
          push_element($$renderer2, "input", 193, 18);
          pop_element();
          $$renderer2.push(` ${escape_html(role)}</label>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <div class="ch-actions svelte-18uspmm">`);
        push_element($$renderer2, "div", 200, 10);
        $$renderer2.push(`<button type="submit" class="btn btn-primary btn-sm svelte-18uspmm">`);
        push_element($$renderer2, "button", 200, 34);
        $$renderer2.push(`保存</button>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
        $$renderer2.push(` <form method="POST" action="?/testSlack">`);
        push_element($$renderer2, "form", 202, 8);
        $$renderer2.push(`<input type="hidden" name="bodyTemplate"${attr("value", data.slackTmpl?.bodyTemplate ?? "")}/>`);
        push_element($$renderer2, "input", 203, 10);
        pop_element();
        $$renderer2.push(` <input type="hidden" name="webhookUrl"${attr("value", data.slackTmpl?.extraJson?.webhookUrl ?? "")}/>`);
        push_element($$renderer2, "input", 204, 10);
        pop_element();
        $$renderer2.push(` <button type="submit" class="btn btn-ghost btn-sm svelte-18uspmm">`);
        push_element($$renderer2, "button", 205, 10);
        $$renderer2.push(`テスト送信</button>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
        $$renderer2.push(`</section>`);
        pop_element();
        $$renderer2.push(` <section class="channel-card svelte-18uspmm">`);
        push_element($$renderer2, "section", 210, 6);
        $$renderer2.push(`<h2 class="channel-title svelte-18uspmm">`);
        push_element($$renderer2, "h2", 211, 8);
        $$renderer2.push(`🟩 LINE 通知</h2>`);
        pop_element();
        $$renderer2.push(` <p class="channel-note svelte-18uspmm">`);
        push_element($$renderer2, "p", 212, 8);
        $$renderer2.push(`LINE Messaging API のチャネルアクセストークンが必要です</p>`);
        pop_element();
        $$renderer2.push(` `);
        if (form?.error && form?._action === "saveLine") {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p class="ch-error svelte-18uspmm">`);
          push_element($$renderer2, "p", 214, 10);
          $$renderer2.push(`${escape_html(form.error)}</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <form method="POST" action="?/saveLine">`);
        push_element($$renderer2, "form", 216, 8);
        $$renderer2.push(`<input type="hidden" name="formId"${attr("value", data.selectedFormId)}/>`);
        push_element($$renderer2, "input", 217, 10);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 218, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 218, 31);
        $$renderer2.push(`有効</span>`);
        pop_element();
        $$renderer2.push(` <input type="checkbox" name="isEnabled" value="true"${attr("checked", data.lineTmpl?.isEnabled ?? false, true)} class="svelte-18uspmm"/>`);
        push_element($$renderer2, "input", 219, 12);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 221, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 221, 31);
        $$renderer2.push(`チャネルアクセストークン</span>`);
        pop_element();
        $$renderer2.push(` <input type="text" name="channelAccessToken"${attr("value", data.lineTmpl?.extraJson?.channelAccessToken ?? "")} placeholder="LINE Messaging API アクセストークン" class="svelte-18uspmm"/>`);
        push_element($$renderer2, "input", 222, 12);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 226, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 226, 31);
        $$renderer2.push(`送信先ユーザーID（省略可）</span>`);
        pop_element();
        $$renderer2.push(` <input type="text" name="userId"${attr("value", data.lineTmpl?.extraJson?.userId ?? "")} placeholder="Uxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" class="svelte-18uspmm"/>`);
        push_element($$renderer2, "input", 227, 12);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 231, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 231, 31);
        $$renderer2.push(`グループID（省略可）</span>`);
        pop_element();
        $$renderer2.push(` <input type="text" name="groupId"${attr("value", data.lineTmpl?.extraJson?.groupId ?? "")} placeholder="Cxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" class="svelte-18uspmm"/>`);
        push_element($$renderer2, "input", 232, 12);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 236, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 237, 12);
        $$renderer2.push(`メッセージテンプレート</span>`);
        pop_element();
        $$renderer2.push(` <textarea id="line-body" name="bodyTemplate"${attr("rows", 5)} class="svelte-18uspmm">`);
        push_element($$renderer2, "textarea", 238, 12);
        const $$body_4 = escape_html(data.lineTmpl?.bodyTemplate ?? "{{form_title}} に新規入力がありました ({{submitted_at}})");
        if ($$body_4) {
          $$renderer2.push(`${$$body_4}`);
        }
        $$renderer2.push(`</textarea>`);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <div class="field svelte-18uspmm">`);
        push_element($$renderer2, "div", 241, 10);
        $$renderer2.push(`<span class="field-label svelte-18uspmm">`);
        push_element($$renderer2, "span", 242, 12);
        $$renderer2.push(`通知対象ロール（未選択 = 全ロールに通知）</span>`);
        pop_element();
        $$renderer2.push(` <div class="role-check-row svelte-18uspmm">`);
        push_element($$renderer2, "div", 243, 12);
        $$renderer2.push(`<!--[-->`);
        const each_array_5 = ensure_array_like(data.availableRoles);
        for (let $$index_5 = 0, $$length = each_array_5.length; $$index_5 < $$length; $$index_5++) {
          let role = each_array_5[$$index_5];
          $$renderer2.push(`<label class="role-check svelte-18uspmm">`);
          push_element($$renderer2, "label", 245, 16);
          $$renderer2.push(`<input type="checkbox" name="notifyRoles"${attr("value", role)}${attr("checked", (data.lineTmpl?.notifyRoles ?? []).includes(role), true)} class="svelte-18uspmm"/>`);
          push_element($$renderer2, "input", 246, 18);
          pop_element();
          $$renderer2.push(` ${escape_html(role)}</label>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <div class="ch-actions svelte-18uspmm">`);
        push_element($$renderer2, "div", 253, 10);
        $$renderer2.push(`<button type="submit" class="btn btn-primary btn-sm svelte-18uspmm">`);
        push_element($$renderer2, "button", 253, 34);
        $$renderer2.push(`保存</button>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
        $$renderer2.push(`</section>`);
        pop_element();
        $$renderer2.push(` <section class="channel-card svelte-18uspmm">`);
        push_element($$renderer2, "section", 258, 6);
        $$renderer2.push(`<h2 class="channel-title svelte-18uspmm">`);
        push_element($$renderer2, "h2", 259, 8);
        $$renderer2.push(`🏢 LINE WORKS 通知</h2>`);
        pop_element();
        $$renderer2.push(` <p class="channel-note svelte-18uspmm">`);
        push_element($$renderer2, "p", 260, 8);
        $$renderer2.push(`LINE WORKS Bot API のアクセストークンが必要です</p>`);
        pop_element();
        $$renderer2.push(` `);
        if (form?.error && form?._action === "saveLineWorks") {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p class="ch-error svelte-18uspmm">`);
          push_element($$renderer2, "p", 262, 10);
          $$renderer2.push(`${escape_html(form.error)}</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <form method="POST" action="?/saveLineWorks">`);
        push_element($$renderer2, "form", 264, 8);
        $$renderer2.push(`<input type="hidden" name="formId"${attr("value", data.selectedFormId)}/>`);
        push_element($$renderer2, "input", 265, 10);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 266, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 266, 31);
        $$renderer2.push(`有効</span>`);
        pop_element();
        $$renderer2.push(` <input type="checkbox" name="isEnabled" value="true"${attr("checked", data.lineworksTmpl?.isEnabled ?? false, true)} class="svelte-18uspmm"/>`);
        push_element($$renderer2, "input", 267, 12);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 269, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 269, 31);
        $$renderer2.push(`Bot ID</span>`);
        pop_element();
        $$renderer2.push(` <input type="text" name="botId"${attr("value", data.lineworksTmpl?.extraJson?.botId ?? "")} placeholder="Bot ID" class="svelte-18uspmm"/>`);
        push_element($$renderer2, "input", 270, 12);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 272, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 272, 31);
        $$renderer2.push(`チャンネルID</span>`);
        pop_element();
        $$renderer2.push(` <input type="text" name="channelId"${attr("value", data.lineworksTmpl?.extraJson?.channelId ?? "")} placeholder="Channel ID" class="svelte-18uspmm"/>`);
        push_element($$renderer2, "input", 273, 12);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 275, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 275, 31);
        $$renderer2.push(`アクセストークン</span>`);
        pop_element();
        $$renderer2.push(` <input type="text" name="accessToken"${attr("value", data.lineworksTmpl?.extraJson?.accessToken ?? "")} placeholder="Access Token" class="svelte-18uspmm"/>`);
        push_element($$renderer2, "input", 276, 12);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 278, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 279, 12);
        $$renderer2.push(`メッセージテンプレート</span>`);
        pop_element();
        $$renderer2.push(` <textarea id="lw-body" name="bodyTemplate"${attr("rows", 5)} class="svelte-18uspmm">`);
        push_element($$renderer2, "textarea", 280, 12);
        const $$body_5 = escape_html(data.lineworksTmpl?.bodyTemplate ?? "{{form_title}} に新規入力がありました ({{submitted_at}})");
        if ($$body_5) {
          $$renderer2.push(`${$$body_5}`);
        }
        $$renderer2.push(`</textarea>`);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <div class="field svelte-18uspmm">`);
        push_element($$renderer2, "div", 283, 10);
        $$renderer2.push(`<span class="field-label svelte-18uspmm">`);
        push_element($$renderer2, "span", 284, 12);
        $$renderer2.push(`通知対象ロール（未選択 = 全ロールに通知）</span>`);
        pop_element();
        $$renderer2.push(` <div class="role-check-row svelte-18uspmm">`);
        push_element($$renderer2, "div", 285, 12);
        $$renderer2.push(`<!--[-->`);
        const each_array_6 = ensure_array_like(data.availableRoles);
        for (let $$index_6 = 0, $$length = each_array_6.length; $$index_6 < $$length; $$index_6++) {
          let role = each_array_6[$$index_6];
          $$renderer2.push(`<label class="role-check svelte-18uspmm">`);
          push_element($$renderer2, "label", 287, 16);
          $$renderer2.push(`<input type="checkbox" name="notifyRoles"${attr("value", role)}${attr("checked", (data.lineworksTmpl?.notifyRoles ?? []).includes(role), true)} class="svelte-18uspmm"/>`);
          push_element($$renderer2, "input", 288, 18);
          pop_element();
          $$renderer2.push(` ${escape_html(role)}</label>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <div class="ch-actions svelte-18uspmm">`);
        push_element($$renderer2, "div", 295, 10);
        $$renderer2.push(`<button type="submit" class="btn btn-primary btn-sm svelte-18uspmm">`);
        push_element($$renderer2, "button", 295, 34);
        $$renderer2.push(`保存</button>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
        $$renderer2.push(`</section>`);
        pop_element();
        $$renderer2.push(` <section class="channel-card svelte-18uspmm">`);
        push_element($$renderer2, "section", 300, 6);
        $$renderer2.push(`<h2 class="channel-title svelte-18uspmm">`);
        push_element($$renderer2, "h2", 301, 8);
        $$renderer2.push(`🟣 Microsoft Teams 通知</h2>`);
        pop_element();
        $$renderer2.push(` <p class="channel-note svelte-18uspmm">`);
        push_element($$renderer2, "p", 302, 8);
        $$renderer2.push(`Incoming Webhook URL が必要です（Teamsチャンネルの設定から取得）</p>`);
        pop_element();
        $$renderer2.push(` `);
        if (form?.error && form?._action === "saveTeams") {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<p class="ch-error svelte-18uspmm">`);
          push_element($$renderer2, "p", 304, 10);
          $$renderer2.push(`${escape_html(form.error)}</p>`);
          pop_element();
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> <form method="POST" action="?/saveTeams">`);
        push_element($$renderer2, "form", 306, 8);
        $$renderer2.push(`<input type="hidden" name="formId"${attr("value", data.selectedFormId)}/>`);
        push_element($$renderer2, "input", 307, 10);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 308, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 308, 31);
        $$renderer2.push(`有効</span>`);
        pop_element();
        $$renderer2.push(` <input type="checkbox" name="isEnabled" value="true"${attr("checked", data.teamsTmpl?.isEnabled ?? false, true)} class="svelte-18uspmm"/>`);
        push_element($$renderer2, "input", 309, 12);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 311, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 311, 31);
        $$renderer2.push(`Incoming Webhook URL</span>`);
        pop_element();
        $$renderer2.push(` <input type="text" name="webhookUrl"${attr("value", data.teamsTmpl?.extraJson?.webhookUrl ?? "")} placeholder="https://xxx.webhook.office.com/..." class="svelte-18uspmm"/>`);
        push_element($$renderer2, "input", 312, 12);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field svelte-18uspmm">`);
        push_element($$renderer2, "label", 314, 10);
        $$renderer2.push(`<span class="svelte-18uspmm">`);
        push_element($$renderer2, "span", 315, 12);
        $$renderer2.push(`メッセージテンプレート</span>`);
        pop_element();
        $$renderer2.push(` <textarea name="bodyTemplate"${attr("rows", 5)} class="svelte-18uspmm">`);
        push_element($$renderer2, "textarea", 316, 12);
        const $$body_6 = escape_html(data.teamsTmpl?.bodyTemplate ?? "{{form_title}} に新規入力がありました ({{submitted_at}})");
        if ($$body_6) {
          $$renderer2.push(`${$$body_6}`);
        }
        $$renderer2.push(`</textarea>`);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <div class="field svelte-18uspmm">`);
        push_element($$renderer2, "div", 319, 10);
        $$renderer2.push(`<span class="field-label svelte-18uspmm">`);
        push_element($$renderer2, "span", 320, 12);
        $$renderer2.push(`通知対象ロール（未選択 = 全ロールに通知）</span>`);
        pop_element();
        $$renderer2.push(` <div class="role-check-row svelte-18uspmm">`);
        push_element($$renderer2, "div", 321, 12);
        $$renderer2.push(`<!--[-->`);
        const each_array_7 = ensure_array_like(data.availableRoles);
        for (let $$index_7 = 0, $$length = each_array_7.length; $$index_7 < $$length; $$index_7++) {
          let role = each_array_7[$$index_7];
          $$renderer2.push(`<label class="role-check svelte-18uspmm">`);
          push_element($$renderer2, "label", 323, 16);
          $$renderer2.push(`<input type="checkbox" name="notifyRoles"${attr("value", role)}${attr("checked", (data.teamsTmpl?.notifyRoles ?? []).includes(role), true)} class="svelte-18uspmm"/>`);
          push_element($$renderer2, "input", 324, 18);
          pop_element();
          $$renderer2.push(` ${escape_html(role)}</label>`);
          pop_element();
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <div class="ch-actions svelte-18uspmm">`);
        push_element($$renderer2, "div", 331, 10);
        $$renderer2.push(`<button type="submit" class="btn btn-primary btn-sm svelte-18uspmm">`);
        push_element($$renderer2, "button", 331, 34);
        $$renderer2.push(`保存</button>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
        $$renderer2.push(` <form method="POST" action="?/testTeams" class="test-form">`);
        push_element($$renderer2, "form", 333, 8);
        $$renderer2.push(`<input type="hidden" name="bodyTemplate"${attr("value", data.teamsTmpl?.bodyTemplate ?? "テスト送信")}/>`);
        push_element($$renderer2, "input", 334, 10);
        pop_element();
        $$renderer2.push(` <input type="hidden" name="webhookUrl"${attr("value", data.teamsTmpl?.extraJson?.webhookUrl ?? "")}/>`);
        push_element($$renderer2, "input", 335, 10);
        pop_element();
        $$renderer2.push(` <button type="submit" class="btn btn-outline btn-sm svelte-18uspmm">`);
        push_element($$renderer2, "button", 336, 10);
        $$renderer2.push(`テスト送信</button>`);
        pop_element();
        $$renderer2.push(`</form>`);
        pop_element();
        $$renderer2.push(`</section>`);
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
//# sourceMappingURL=_page.svelte-BpwAn0D6.js.map
