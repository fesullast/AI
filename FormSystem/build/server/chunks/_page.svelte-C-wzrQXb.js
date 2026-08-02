import { an as escape_html, at as ensure_array_like, au as attr, ay as stringify, av as attr_class } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/settings/automated-sending/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      let origin = "";
      $$renderer2.push(`<div class="page svelte-16qqdfp">`);
      push_element($$renderer2, "div", 10, 0);
      $$renderer2.push(`<a href="/settings" class="back-link">`);
      push_element($$renderer2, "a", 11, 2);
      $$renderer2.push(`← 設定に戻る</a>`);
      pop_element();
      $$renderer2.push(` <div class="page-header svelte-16qqdfp">`);
      push_element($$renderer2, "div", 12, 2);
      $$renderer2.push(`<h1 class="page-title svelte-16qqdfp">`);
      push_element($$renderer2, "h1", 13, 4);
      $$renderer2.push(`自動化・送信設定</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle svelte-16qqdfp">`);
      push_element($$renderer2, "p", 14, 4);
      $$renderer2.push(`定期送付 / トレンドアラート / 未回答リマインダー</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert-error svelte-16qqdfp">`);
        push_element($$renderer2, "div", 18, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (form?.success && form.action === "scheduled") {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert-ok svelte-16qqdfp">`);
        push_element($$renderer2, "div", 21, 4);
        $$renderer2.push(`定期送付メールを送信しました</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (form?.success && form.action === "reminder") {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert-ok svelte-16qqdfp">`);
        push_element($$renderer2, "div", 24, 4);
        $$renderer2.push(`リマインダーを ${escape_html(form.sent)}件 送信しました</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <section class="card section svelte-16qqdfp">`);
      push_element($$renderer2, "section", 28, 2);
      $$renderer2.push(`<h2 class="section-title svelte-16qqdfp">`);
      push_element($$renderer2, "h2", 29, 4);
      $$renderer2.push(`📅 定期フォーム送付 <span class="badge-id svelte-16qqdfp">`);
      push_element($$renderer2, "span", 29, 42);
      $$renderer2.push(`#581</span>`);
      pop_element();
      $$renderer2.push(`</h2>`);
      pop_element();
      $$renderer2.push(` <p class="section-desc svelte-16qqdfp">`);
      push_element($$renderer2, "p", 30, 4);
      $$renderer2.push(`指定した宛先へフォームリンクを即時送付します。Cron等と組み合わせて定期実行できます。</p>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/sendScheduled" class="form-grid svelte-16qqdfp">`);
      push_element($$renderer2, "form", 31, 4);
      $$renderer2.push(`<label class="field svelte-16qqdfp">`);
      push_element($$renderer2, "label", 32, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 33, 8);
      $$renderer2.push(`対象フォーム</span>`);
      pop_element();
      $$renderer2.push(` <select name="formId" required="" class="svelte-16qqdfp">`);
      push_element($$renderer2, "select", 34, 8);
      $$renderer2.option({ value: "" }, ($$renderer3) => {
        push_element($$renderer3, "option", 35, 10);
        $$renderer3.push(`選択してください`);
        pop_element();
      });
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(data.forms);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let f = each_array[$$index];
        $$renderer2.option({ value: f.id }, ($$renderer3) => {
          push_element($$renderer3, "option", 36, 33);
          $$renderer3.push(`${escape_html(f.title)}`);
          pop_element();
        });
      }
      $$renderer2.push(`<!--]--></select>`);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <label class="field svelte-16qqdfp">`);
      push_element($$renderer2, "label", 39, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 40, 8);
      $$renderer2.push(`送信先メール（カンマ区切り）</span>`);
      pop_element();
      $$renderer2.push(` <input name="emails" type="text" placeholder="a@example.com, b@example.com" required="" class="svelte-16qqdfp"/>`);
      push_element($$renderer2, "input", 41, 8);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <label class="field svelte-16qqdfp">`);
      push_element($$renderer2, "label", 43, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 44, 8);
      $$renderer2.push(`件名</span>`);
      pop_element();
      $$renderer2.push(` <input name="subject" type="text" value="フォームへの回答のお願い" class="svelte-16qqdfp"/>`);
      push_element($$renderer2, "input", 45, 8);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <label class="field span2 svelte-16qqdfp">`);
      push_element($$renderer2, "label", 47, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 48, 8);
      $$renderer2.push(`本文メッセージ</span>`);
      pop_element();
      $$renderer2.push(` <textarea name="message" rows="3" placeholder="フォームへの回答をお願いします。" class="svelte-16qqdfp">`);
      push_element($$renderer2, "textarea", 49, 8);
      $$renderer2.push(`</textarea>`);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <label class="field span2 svelte-16qqdfp">`);
      push_element($$renderer2, "label", 51, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 52, 8);
      $$renderer2.push(`フォームURL（自動生成される場合は空欄可）</span>`);
      pop_element();
      $$renderer2.push(` <input name="formUrl" type="url"${attr("placeholder", `${stringify(origin)}/form/1`)} class="svelte-16qqdfp"/>`);
      push_element($$renderer2, "input", 53, 8);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <div class="span2 svelte-16qqdfp">`);
      push_element($$renderer2, "div", 55, 6);
      $$renderer2.push(`<button type="submit" class="btn-primary svelte-16qqdfp">`);
      push_element($$renderer2, "button", 56, 8);
      $$renderer2.push(`送信する</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</section>`);
      pop_element();
      $$renderer2.push(` <section class="card section svelte-16qqdfp">`);
      push_element($$renderer2, "section", 62, 2);
      $$renderer2.push(`<h2 class="section-title svelte-16qqdfp">`);
      push_element($$renderer2, "h2", 63, 4);
      $$renderer2.push(`📈 回答トレンドアラート <span class="badge-id svelte-16qqdfp">`);
      push_element($$renderer2, "span", 63, 44);
      $$renderer2.push(`#582</span>`);
      pop_element();
      $$renderer2.push(`</h2>`);
      pop_element();
      $$renderer2.push(` <p class="section-desc svelte-16qqdfp">`);
      push_element($$renderer2, "p", 64, 4);
      $$renderer2.push(`特定フォームの回答数が急増・急減した際にアラートを検知します。</p>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/checkTrend" class="form-grid svelte-16qqdfp">`);
      push_element($$renderer2, "form", 65, 4);
      $$renderer2.push(`<label class="field svelte-16qqdfp">`);
      push_element($$renderer2, "label", 66, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 67, 8);
      $$renderer2.push(`対象フォーム</span>`);
      pop_element();
      $$renderer2.push(` <select name="formId" required="" class="svelte-16qqdfp">`);
      push_element($$renderer2, "select", 68, 8);
      $$renderer2.option({ value: "" }, ($$renderer3) => {
        push_element($$renderer3, "option", 69, 10);
        $$renderer3.push(`選択してください`);
        pop_element();
      });
      $$renderer2.push(`<!--[-->`);
      const each_array_1 = ensure_array_like(data.forms);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let f = each_array_1[$$index_1];
        $$renderer2.option({ value: f.id }, ($$renderer3) => {
          push_element($$renderer3, "option", 70, 33);
          $$renderer3.push(`${escape_html(f.title)}`);
          pop_element();
        });
      }
      $$renderer2.push(`<!--]--></select>`);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <label class="field svelte-16qqdfp">`);
      push_element($$renderer2, "label", 73, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 74, 8);
      $$renderer2.push(`監視ウィンドウ（時間）</span>`);
      pop_element();
      $$renderer2.push(` <input name="windowHours" type="number" min="1" max="24" value="1" class="svelte-16qqdfp"/>`);
      push_element($$renderer2, "input", 75, 8);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <label class="field svelte-16qqdfp">`);
      push_element($$renderer2, "label", 77, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 78, 8);
      $$renderer2.push(`アラート閾値（通常の何倍）</span>`);
      pop_element();
      $$renderer2.push(` <input name="threshold" type="number" min="1" max="20" value="3" step="0.5" class="svelte-16qqdfp"/>`);
      push_element($$renderer2, "input", 79, 8);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <div class="span2 svelte-16qqdfp">`);
      push_element($$renderer2, "div", 81, 6);
      $$renderer2.push(`<button type="submit" class="btn-primary svelte-16qqdfp">`);
      push_element($$renderer2, "button", 82, 8);
      $$renderer2.push(`アラート確認</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.success && form?.trend) {
        $$renderer2.push("<!--[0-->");
        const t = form.trend;
        $$renderer2.push(`<div${attr_class(`trend-result ${t.alert ? "trend-alert" : "trend-ok"}`, "svelte-16qqdfp")}>`);
        push_element($$renderer2, "div", 87, 6);
        if (t.alert) {
          $$renderer2.push("<!--[0-->");
          $$renderer2.push(`<strong>`);
          push_element($$renderer2, "strong", 89, 10);
          $$renderer2.push(`⚠️ アラート検知:</strong>`);
          pop_element();
          $$renderer2.push(` ${escape_html(t.message)}`);
        } else {
          $$renderer2.push("<!--[-1-->");
          $$renderer2.push(`<strong>`);
          push_element($$renderer2, "strong", 91, 10);
          $$renderer2.push(`✅ 正常:</strong>`);
          pop_element();
          $$renderer2.push(` 現在 ${escape_html(t.currentCount)}件 / ベースライン ${escape_html(t.baselineCount)}件（異常なし）`);
        }
        $$renderer2.push(`<!--]--></div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></section>`);
      pop_element();
      $$renderer2.push(` <section class="card section svelte-16qqdfp">`);
      push_element($$renderer2, "section", 98, 2);
      $$renderer2.push(`<h2 class="section-title svelte-16qqdfp">`);
      push_element($$renderer2, "h2", 99, 4);
      $$renderer2.push(`🔔 未回答リマインダーメール <span class="badge-id svelte-16qqdfp">`);
      push_element($$renderer2, "span", 99, 46);
      $$renderer2.push(`#585</span>`);
      pop_element();
      $$renderer2.push(`</h2>`);
      pop_element();
      $$renderer2.push(` <p class="section-desc svelte-16qqdfp">`);
      push_element($$renderer2, "p", 100, 4);
      $$renderer2.push(`フォームを開いたまま未回答の宛先へリマインダーメールを送信します。</p>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/sendReminder" class="form-grid svelte-16qqdfp">`);
      push_element($$renderer2, "form", 101, 4);
      $$renderer2.push(`<label class="field svelte-16qqdfp">`);
      push_element($$renderer2, "label", 102, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 103, 8);
      $$renderer2.push(`対象フォーム</span>`);
      pop_element();
      $$renderer2.push(` <select name="formId" required="" class="svelte-16qqdfp">`);
      push_element($$renderer2, "select", 104, 8);
      $$renderer2.option({ value: "" }, ($$renderer3) => {
        push_element($$renderer3, "option", 105, 10);
        $$renderer3.push(`選択してください`);
        pop_element();
      });
      $$renderer2.push(`<!--[-->`);
      const each_array_2 = ensure_array_like(data.forms);
      for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
        let f = each_array_2[$$index_2];
        $$renderer2.option({ value: f.id }, ($$renderer3) => {
          push_element($$renderer3, "option", 106, 33);
          $$renderer3.push(`${escape_html(f.title)}`);
          pop_element();
        });
      }
      $$renderer2.push(`<!--]--></select>`);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <label class="field svelte-16qqdfp">`);
      push_element($$renderer2, "label", 109, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 110, 8);
      $$renderer2.push(`リマインダー送信先（カンマ区切り）</span>`);
      pop_element();
      $$renderer2.push(` <input name="emails" type="text" placeholder="user@example.com, ..." required="" class="svelte-16qqdfp"/>`);
      push_element($$renderer2, "input", 111, 8);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <label class="field span2 svelte-16qqdfp">`);
      push_element($$renderer2, "label", 113, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 114, 8);
      $$renderer2.push(`フォームURL</span>`);
      pop_element();
      $$renderer2.push(` <input name="formUrl" type="url"${attr("placeholder", `${stringify(origin)}/form/1`)} class="svelte-16qqdfp"/>`);
      push_element($$renderer2, "input", 115, 8);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <div class="span2 svelte-16qqdfp">`);
      push_element($$renderer2, "div", 117, 6);
      $$renderer2.push(`<button type="submit" class="btn-primary svelte-16qqdfp">`);
      push_element($$renderer2, "button", 118, 8);
      $$renderer2.push(`リマインダーを送信</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</section>`);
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
//# sourceMappingURL=_page.svelte-C-wzrQXb.js.map
