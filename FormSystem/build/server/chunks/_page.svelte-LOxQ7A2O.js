import { an as escape_html, at as ensure_array_like, au as attr, av as attr_class, am as derived } from './index2-BKG4lILL.js';
import './client-DyZtByyx.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';
import './root-j2cc80_f.js';

_page[FILENAME] = "src/routes/(admin)/settings/oauth-providers/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data, form } = $$props;
      const PRESETS = [
        { value: "google", label: "Google" },
        { value: "github", label: "GitHub" },
        { value: "microsoft", label: "Microsoft" },
        { value: "custom", label: "カスタム" }
      ];
      let selectedPreset = "google";
      let showCustomUrls = derived(() => selectedPreset === "custom");
      $$renderer2.push(`<div class="page svelte-1lnh8fy">`);
      push_element($$renderer2, "div", 17, 0);
      $$renderer2.push(`<a href="/settings" class="back-link">`);
      push_element($$renderer2, "a", 18, 2);
      $$renderer2.push(`← 設定に戻る</a>`);
      pop_element();
      $$renderer2.push(` <div class="page-header svelte-1lnh8fy">`);
      push_element($$renderer2, "div", 19, 2);
      $$renderer2.push(`<h1 class="page-title svelte-1lnh8fy">`);
      push_element($$renderer2, "h1", 20, 4);
      $$renderer2.push(`OAuth2 プロバイダー設定</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle svelte-1lnh8fy">`);
      push_element($$renderer2, "p", 21, 4);
      $$renderer2.push(`Google / GitHub / Microsoft 等のソーシャルログインを認証フローに追加します。設定はログイン中のユーザーごとに保存されます。</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="alert-warn svelte-1lnh8fy">`);
      push_element($$renderer2, "div", 25, 2);
      $$renderer2.push(`<strong>`);
      push_element($$renderer2, "strong", 26, 4);
      $$renderer2.push(`※ ソーシャルログイン連携は未実装です。</strong>`);
      pop_element();
      $$renderer2.push(`<br/>`);
      push_element($$renderer2, "br", 26, 41);
      pop_element();
      $$renderer2.push(` ここでの設定は保存されますが、現在ログインには使用されません（authorize / token交換 / userInfo を行う実ログインフローが未実装のため）。</div>`);
      pop_element();
      $$renderer2.push(` `);
      if (form?.error) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert-error svelte-1lnh8fy">`);
        push_element($$renderer2, "div", 31, 4);
        $$renderer2.push(`${escape_html(form.error)}</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (form?.success) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<div class="alert-ok svelte-1lnh8fy">`);
        push_element($$renderer2, "div", 34, 4);
        $$renderer2.push(`保存しました</div>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <div class="card section svelte-1lnh8fy">`);
      push_element($$renderer2, "div", 38, 2);
      $$renderer2.push(`<h2 class="section-title svelte-1lnh8fy">`);
      push_element($$renderer2, "h2", 39, 4);
      $$renderer2.push(`プロバイダーを追加</h2>`);
      pop_element();
      $$renderer2.push(` <form method="POST" action="?/add" class="form-grid svelte-1lnh8fy">`);
      push_element($$renderer2, "form", 40, 4);
      $$renderer2.push(`<label class="field svelte-1lnh8fy">`);
      push_element($$renderer2, "label", 41, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 42, 8);
      $$renderer2.push(`プロバイダー</span>`);
      pop_element();
      $$renderer2.push(` `);
      $$renderer2.select(
        { name: "preset", value: selectedPreset, class: "" },
        ($$renderer3) => {
          $$renderer3.push(`<!--[-->`);
          const each_array = ensure_array_like(PRESETS);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let p = each_array[$$index];
            $$renderer3.option({ value: p.value }, ($$renderer4) => {
              push_element($$renderer4, "option", 44, 30);
              $$renderer4.push(`${escape_html(p.label)}`);
              pop_element();
            });
          }
          $$renderer3.push(`<!--]-->`);
        },
        "svelte-1lnh8fy"
      );
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` `);
      if (showCustomUrls()) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<label class="field svelte-1lnh8fy">`);
        push_element($$renderer2, "label", 48, 8);
        $$renderer2.push(`<span>`);
        push_element($$renderer2, "span", 49, 10);
        $$renderer2.push(`名前</span>`);
        pop_element();
        $$renderer2.push(` <input name="name" type="text" placeholder="My Provider" class="svelte-1lnh8fy"/>`);
        push_element($$renderer2, "input", 50, 10);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field span2 svelte-1lnh8fy">`);
        push_element($$renderer2, "label", 52, 8);
        $$renderer2.push(`<span>`);
        push_element($$renderer2, "span", 53, 10);
        $$renderer2.push(`Authorization URL</span>`);
        pop_element();
        $$renderer2.push(` <input name="authorizationUrl" type="url" placeholder="https://..." class="svelte-1lnh8fy"/>`);
        push_element($$renderer2, "input", 54, 10);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field span2 svelte-1lnh8fy">`);
        push_element($$renderer2, "label", 56, 8);
        $$renderer2.push(`<span>`);
        push_element($$renderer2, "span", 57, 10);
        $$renderer2.push(`Token URL</span>`);
        pop_element();
        $$renderer2.push(` <input name="tokenUrl" type="url" placeholder="https://..." class="svelte-1lnh8fy"/>`);
        push_element($$renderer2, "input", 58, 10);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
        $$renderer2.push(` <label class="field span2 svelte-1lnh8fy">`);
        push_element($$renderer2, "label", 60, 8);
        $$renderer2.push(`<span>`);
        push_element($$renderer2, "span", 61, 10);
        $$renderer2.push(`UserInfo URL</span>`);
        pop_element();
        $$renderer2.push(` <input name="userInfoUrl" type="url" placeholder="https://..." class="svelte-1lnh8fy"/>`);
        push_element($$renderer2, "input", 62, 10);
        pop_element();
        $$renderer2.push(`</label>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <label class="field svelte-1lnh8fy">`);
      push_element($$renderer2, "label", 65, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 66, 8);
      $$renderer2.push(`Client ID</span>`);
      pop_element();
      $$renderer2.push(` <input name="clientId" type="text" placeholder="your-client-id" required="" class="svelte-1lnh8fy"/>`);
      push_element($$renderer2, "input", 67, 8);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <label class="field svelte-1lnh8fy">`);
      push_element($$renderer2, "label", 69, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 70, 8);
      $$renderer2.push(`Client Secret</span>`);
      pop_element();
      $$renderer2.push(` <input name="clientSecret" type="password" placeholder="••••••••" required="" class="svelte-1lnh8fy"/>`);
      push_element($$renderer2, "input", 71, 8);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <label class="field span2 svelte-1lnh8fy">`);
      push_element($$renderer2, "label", 73, 6);
      $$renderer2.push(`<span>`);
      push_element($$renderer2, "span", 74, 8);
      $$renderer2.push(`スコープ（スペース区切り）</span>`);
      pop_element();
      $$renderer2.push(` <input name="scopes" type="text" placeholder="openid email profile" class="svelte-1lnh8fy"/>`);
      push_element($$renderer2, "input", 75, 8);
      pop_element();
      $$renderer2.push(`</label>`);
      pop_element();
      $$renderer2.push(` <div class="span2 svelte-1lnh8fy">`);
      push_element($$renderer2, "div", 77, 6);
      $$renderer2.push(`<button type="submit" class="btn-primary svelte-1lnh8fy">`);
      push_element($$renderer2, "button", 78, 8);
      $$renderer2.push(`追加</button>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</form>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div class="card section svelte-1lnh8fy">`);
      push_element($$renderer2, "div", 84, 2);
      $$renderer2.push(`<h2 class="section-title svelte-1lnh8fy">`);
      push_element($$renderer2, "h2", 85, 4);
      $$renderer2.push(`登録済みプロバイダー</h2>`);
      pop_element();
      $$renderer2.push(` `);
      if (!data.providers.length) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<p class="empty svelte-1lnh8fy">`);
        push_element($$renderer2, "p", 87, 6);
        $$renderer2.push(`プロバイダーが登録されていません</p>`);
        pop_element();
      } else {
        $$renderer2.push("<!--[-1-->");
        $$renderer2.push(`<table class="data-table">`);
        push_element($$renderer2, "table", 89, 6);
        $$renderer2.push(`<thead>`);
        push_element($$renderer2, "thead", 90, 8);
        $$renderer2.push(`<tr>`);
        push_element($$renderer2, "tr", 90, 15);
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 90, 19);
        $$renderer2.push(`プロバイダー</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 90, 34);
        $$renderer2.push(`Client ID</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 90, 52);
        $$renderer2.push(`スコープ</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 90, 65);
        $$renderer2.push(`状態</th>`);
        pop_element();
        $$renderer2.push(`<th>`);
        push_element($$renderer2, "th", 90, 76);
        $$renderer2.push(`</th>`);
        pop_element();
        $$renderer2.push(`</tr>`);
        pop_element();
        $$renderer2.push(`</thead>`);
        pop_element();
        $$renderer2.push(`<tbody>`);
        push_element($$renderer2, "tbody", 91, 8);
        $$renderer2.push(`<!--[-->`);
        const each_array_1 = ensure_array_like(data.providers);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let p = each_array_1[$$index_1];
          $$renderer2.push(`<tr>`);
          push_element($$renderer2, "tr", 93, 12);
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 94, 14);
          $$renderer2.push(`<strong>`);
          push_element($$renderer2, "strong", 94, 18);
          $$renderer2.push(`${escape_html(p.name)}</strong>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 95, 14);
          $$renderer2.push(`<code class="code-sm svelte-1lnh8fy">`);
          push_element($$renderer2, "code", 95, 18);
          $$renderer2.push(`${escape_html(p.clientId.slice(0, 20))}…</code>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 96, 14);
          $$renderer2.push(`<span class="scope-badge svelte-1lnh8fy">`);
          push_element($$renderer2, "span", 96, 18);
          $$renderer2.push(`${escape_html(p.scopes)}</span>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 97, 14);
          $$renderer2.push(`<form method="POST" action="?/toggle" style="display:inline">`);
          push_element($$renderer2, "form", 98, 16);
          $$renderer2.push(`<input type="hidden" name="id"${attr("value", p.id)}/>`);
          push_element($$renderer2, "input", 99, 18);
          pop_element();
          $$renderer2.push(` <button type="submit"${attr_class(`badge ${p.enabled ? "badge-green" : "badge-gray"}`)}>`);
          push_element($$renderer2, "button", 100, 18);
          $$renderer2.push(`${escape_html(p.enabled ? "有効" : "無効")}</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
          pop_element();
          $$renderer2.push(`</td>`);
          pop_element();
          $$renderer2.push(`<td>`);
          push_element($$renderer2, "td", 105, 14);
          $$renderer2.push(`<form method="POST" action="?/delete">`);
          push_element($$renderer2, "form", 106, 16);
          $$renderer2.push(`<input type="hidden" name="id"${attr("value", p.id)}/>`);
          push_element($$renderer2, "input", 107, 18);
          pop_element();
          $$renderer2.push(` <button type="submit" class="btn-del svelte-1lnh8fy">`);
          push_element($$renderer2, "button", 108, 18);
          $$renderer2.push(`削除</button>`);
          pop_element();
          $$renderer2.push(`</form>`);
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
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div class="info-box svelte-1lnh8fy">`);
      push_element($$renderer2, "div", 118, 2);
      $$renderer2.push(`<strong>`);
      push_element($$renderer2, "strong", 119, 4);
      $$renderer2.push(`コールバックURL設定:</strong>`);
      pop_element();
      $$renderer2.push(`<br/>`);
      push_element($$renderer2, "br", 119, 33);
      pop_element();
      $$renderer2.push(` 各プロバイダーのコンソールで以下のリダイレクトURIを登録してください:<br/>`);
      push_element($$renderer2, "br", 120, 40);
      pop_element();
      $$renderer2.push(` <code class="code-block svelte-1lnh8fy">`);
      push_element($$renderer2, "code", 121, 4);
      $$renderer2.push(`[your-domain]/auth/oauth/callback/[provider]</code>`);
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
//# sourceMappingURL=_page.svelte-LOxQ7A2O.js.map
