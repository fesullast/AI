import { aC as head, an as escape_html, av as attr_class, az as attr_style, ay as stringify, at as ensure_array_like, au as attr, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/compliance/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      const ITEMS = [
        { id: "privacy_policy", label: "プライバシーポリシーが掲載されている" },
        { id: "purpose", label: "個人情報の利用目的が明示されている" },
        { id: "minimum_data", label: "取得する個人情報の項目が最小限である" },
        { id: "third_party", label: "第三者提供に関する同意を取得している" },
        { id: "disclosure", label: "保有個人データの開示・訂正・削除に対応している" },
        { id: "retention", label: "個人情報の保管期限が設定されている" },
        { id: "security", label: "セキュリティ対策（暗号化など）が施されている" },
        { id: "incident_response", label: "漏えい時の対応手順が定められている" },
        { id: "manager", label: "担当者・責任者が定められている" },
        { id: "training", label: "従業者への教育が行われている" }
      ];
      let checked = new Set(data.checked);
      let notes = { ...data.notes };
      const score = derived(() => checked.size);
      const total = ITEMS.length;
      const pct = derived(() => Math.round(score() / total * 100));
      head("1jshgop", $$renderer2, ($$renderer3) => {
        $$renderer3.title(($$renderer4) => {
          $$renderer4.push(`<title>個人情報保護法対応チェックリスト</title>`);
        });
      });
      $$renderer2.push(`<div class="page svelte-1jshgop">`);
      push_element($$renderer2, "div", 38, 0);
      $$renderer2.push(`<a href="/dashboard" class="back-link">`);
      push_element($$renderer2, "a", 39, 2);
      $$renderer2.push(`← ダッシュボードに戻る</a>`);
      pop_element();
      $$renderer2.push(` <h1 class="title svelte-1jshgop">`);
      push_element($$renderer2, "h1", 40, 2);
      $$renderer2.push(`個人情報保護法対応チェックリスト</h1>`);
      pop_element();
      $$renderer2.push(` <div class="compliance-links svelte-1jshgop">`);
      push_element($$renderer2, "div", 42, 2);
      $$renderer2.push(`<a href="/compliance/pp-consent-log" class="compliance-link svelte-1jshgop">`);
      push_element($$renderer2, "a", 43, 4);
      $$renderer2.push(`📋 PP同意ログ</a>`);
      pop_element();
      $$renderer2.push(` <a href="/compliance/terms" class="compliance-link svelte-1jshgop">`);
      push_element($$renderer2, "a", 44, 4);
      $$renderer2.push(`📜 利用規約バージョン</a>`);
      pop_element();
      $$renderer2.push(` <a href="/compliance/report" class="compliance-link svelte-1jshgop">`);
      push_element($$renderer2, "a", 45, 4);
      $$renderer2.push(`📊 コンプライアンスレポート</a>`);
      pop_element();
      $$renderer2.push(` <a href="/compliance/audit-report" class="compliance-link svelte-1jshgop">`);
      push_element($$renderer2, "a", 46, 4);
      $$renderer2.push(`🔍 監査レポート</a>`);
      pop_element();
      $$renderer2.push(` <a href="/compliance/gdpr-delete" class="compliance-link svelte-1jshgop">`);
      push_element($$renderer2, "a", 47, 4);
      $$renderer2.push(`🗑️ GDPR削除</a>`);
      pop_element();
      $$renderer2.push(` <a href="/compliance/sla-dashboard" class="compliance-link svelte-1jshgop">`);
      push_element($$renderer2, "a", 48, 4);
      $$renderer2.push(`📈 SLAダッシュボード</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="score-card svelte-1jshgop">`);
      push_element($$renderer2, "div", 51, 2);
      $$renderer2.push(`<div class="score-num svelte-1jshgop">`);
      push_element($$renderer2, "div", 52, 4);
      $$renderer2.push(`${escape_html(score())}/${escape_html(total)}</div>`);
      pop_element();
      $$renderer2.push(` <div class="score-bar-wrap svelte-1jshgop">`);
      push_element($$renderer2, "div", 53, 4);
      $$renderer2.push(`<div${attr_class("score-bar svelte-1jshgop", void 0, {
        "green": pct() === 100,
        "yellow": pct() >= 50 && pct() < 100,
        "red": pct() < 50
      })}${attr_style("", { width: `${stringify(pct())}%` })}>`);
      push_element($$renderer2, "div", 54, 6);
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="score-label svelte-1jshgop">`);
      push_element($$renderer2, "div", 56, 4);
      $$renderer2.push(`対応率 ${escape_html(pct())}%</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/save">`);
      push_element($$renderer2, "form", 59, 2);
      $$renderer2.push(`<div class="checklist svelte-1jshgop">`);
      push_element($$renderer2, "div", 60, 4);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(ITEMS);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        $$renderer2.push(`<div${attr_class("item-wrap svelte-1jshgop", void 0, { "done": checked.has(item.id) })}>`);
        push_element($$renderer2, "div", 62, 8);
        $$renderer2.push(`<div class="item-row svelte-1jshgop">`);
        push_element($$renderer2, "div", 66, 10);
        $$renderer2.push(`<input type="checkbox" name="checked"${attr("value", item.id)}${attr("checked", checked.has(item.id), true)} class="chk-hidden svelte-1jshgop"/>`);
        push_element($$renderer2, "input", 67, 12);
        pop_element();
        $$renderer2.push(` <span class="checkmark svelte-1jshgop">`);
        push_element($$renderer2, "span", 69, 12);
        $$renderer2.push(`${escape_html(checked.has(item.id) ? "✅" : "⬜")}</span>`);
        pop_element();
        $$renderer2.push(` <span class="item-label svelte-1jshgop">`);
        push_element($$renderer2, "span", 70, 12);
        $$renderer2.push(`${escape_html(item.label)}</span>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <div class="note-wrap svelte-1jshgop">`);
        push_element($$renderer2, "div", 73, 10);
        $$renderer2.push(`<textarea${attr("name", `note_${stringify(item.id)}`)} maxlength="500" rows="2" placeholder="メモ・対応状況を記入（最大500字）" class="note-area svelte-1jshgop">`);
        push_element($$renderer2, "textarea", 74, 12);
        const $$body = escape_html(notes[item.id] ?? "");
        if ($$body) {
          $$renderer2.push(`${$$body}`);
        }
        $$renderer2.push(`</textarea>`);
        pop_element();
        $$renderer2.push(` <span class="char-count svelte-1jshgop">`);
        push_element($$renderer2, "span", 83, 12);
        $$renderer2.push(`${escape_html((notes[item.id] ?? "").length)}/500</span>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <button type="submit" class="btn-save svelte-1jshgop">`);
      push_element($$renderer2, "button", 88, 4);
      $$renderer2.push(`保存</button>`);
      pop_element();
      $$renderer2.push(`</form>`);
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
//# sourceMappingURL=_page.svelte-CNTrvOlr.js.map
