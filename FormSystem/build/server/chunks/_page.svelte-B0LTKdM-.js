import { au as attr, ay as stringify, an as escape_html, at as ensure_array_like } from './index2-BKG4lILL.js';
import { p as push_element, a as pop_element } from './dev-DmLGXt1v.js';
import { F as FILENAME } from './constants-iYvHctYb.js';

_page[FILENAME] = "src/routes/(admin)/forms/[id]/code-samples/+page.svelte";
function _page($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      let { data } = $$props;
      const { formId, baseUrl, form } = data;
      let copied = "";
      const htmlEmbed = `<iframe
  src="${baseUrl}/form/${formId}"
  width="100%"
  height="600"
  frameborder="0"
  allow="camera; microphone"
  style="border:none; border-radius:8px; box-shadow:0 2px 8px rgba(0,0,0,0.08);"
  title="${form.title}"
></iframe>`;
      const jsEmbed = `<!-- フォームを <div id="fs-form-${formId}"></div> に埋め込む -->
<div id="fs-form-${formId}"></div>
<script src="${baseUrl}/api/sdk/embed.js"><\/script>
<script>
  FormSystem.embed({
    formId: ${formId},
    target: '#fs-form-${formId}',
    height: 600,
    theme: 'auto',
  });
<\/script>`;
      const reactEmbed = `import { FormEmbed } from '@formsystem/react'; // npm install @formsystem/react

function App() {
  return (
    <FormEmbed
      formId={${formId}}
      baseUrl="${baseUrl}"
      height={600}
      onSubmit={(data) => console.log('Submitted:', data)}
    />
  );
}`;
      const apiSample = `// フォームAPIで回答を取得する（APIキーが必要）
const response = await fetch('${baseUrl}/api/v1/forms/${formId}/entries', {
  headers: {
    'X-API-Key': 'YOUR_API_KEY',
    'Content-Type': 'application/json',
  },
});
const { entries, total } = await response.json();
console.log(\`Total: \${total}\`, entries);`;
      const linkShare = `${baseUrl}/form/${formId}`;
      const samples = [
        { key: "link", label: "共有リンク", lang: "text", code: linkShare },
        {
          key: "html",
          label: "iFrame 埋め込み",
          lang: "html",
          code: htmlEmbed
        },
        {
          key: "js",
          label: "JavaScript SDK",
          lang: "javascript",
          code: jsEmbed
        },
        {
          key: "react",
          label: "React コンポーネント",
          lang: "jsx",
          code: reactEmbed
        },
        {
          key: "api",
          label: "API アクセス",
          lang: "javascript",
          code: apiSample
        }
      ];
      $$renderer2.push(`<div class="page">`);
      push_element($$renderer2, "div", 76, 0);
      $$renderer2.push(`<a${attr("href", `/forms/${stringify(data.formId)}`)} class="back-link">`);
      push_element($$renderer2, "a", 77, 2);
      $$renderer2.push(`← フォームに戻る</a>`);
      pop_element();
      $$renderer2.push(` <div class="page-header">`);
      push_element($$renderer2, "div", 78, 2);
      $$renderer2.push(`<div>`);
      push_element($$renderer2, "div", 79, 4);
      $$renderer2.push(`<h1 class="page-title">`);
      push_element($$renderer2, "h1", 80, 6);
      $$renderer2.push(`コードサンプル</h1>`);
      pop_element();
      $$renderer2.push(` <p class="page-subtitle">`);
      push_element($$renderer2, "p", 81, 6);
      $$renderer2.push(`${escape_html(form.title)}</p>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div style="display:flex; gap:0.5rem;">`);
      push_element($$renderer2, "div", 83, 4);
      $$renderer2.push(`<a${attr("href", `/api/forms/${stringify(formId)}/openapi`)} target="_blank" class="btn btn-sm">`);
      push_element($$renderer2, "a", 84, 6);
      $$renderer2.push(`OpenAPI仕様書</a>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", `/api/forms/${stringify(formId)}/types`)} download="" class="btn btn-sm">`);
      push_element($$renderer2, "a", 85, 6);
      $$renderer2.push(`TypeScript型</a>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", `/api/forms/${stringify(formId)}/zod-schema`)} download="" class="btn btn-sm">`);
      push_element($$renderer2, "a", 86, 6);
      $$renderer2.push(`Zodスキーマ</a>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", `/api/forms/${stringify(formId)}/json-schema`)} download="" class="btn btn-sm">`);
      push_element($$renderer2, "a", 87, 6);
      $$renderer2.push(`JSON Schema</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(`</div>`);
      pop_element();
      $$renderer2.push(` <div style="display:flex; flex-direction:column; gap:1.25rem;">`);
      push_element($$renderer2, "div", 91, 2);
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(samples);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let s = each_array[$$index];
        $$renderer2.push(`<div class="card" style="overflow:hidden;">`);
        push_element($$renderer2, "div", 93, 6);
        $$renderer2.push(`<div style="display:flex; justify-content:space-between; align-items:center; padding:0.875rem 1.25rem; border-bottom:1px solid var(--border);">`);
        push_element($$renderer2, "div", 94, 8);
        $$renderer2.push(`<span style="font-size:0.9rem; font-weight:600;">`);
        push_element($$renderer2, "span", 95, 10);
        $$renderer2.push(`${escape_html(s.label)}</span>`);
        pop_element();
        $$renderer2.push(` <div style="display:flex; gap:0.5rem; align-items:center;">`);
        push_element($$renderer2, "div", 96, 10);
        $$renderer2.push(`<span style="font-size:0.72rem; color:var(--text-muted); background:var(--surface-2); padding:0.15rem 0.5rem; border-radius:4px;">`);
        push_element($$renderer2, "span", 97, 12);
        $$renderer2.push(`${escape_html(s.lang)}</span>`);
        pop_element();
        $$renderer2.push(` <button class="btn btn-sm btn-ghost">`);
        push_element($$renderer2, "button", 98, 12);
        $$renderer2.push(`${escape_html(copied === s.key ? "✓ コピー完了" : "コピー")}</button>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
        $$renderer2.push(` <pre style="margin:0; padding:1.25rem; font-size:0.78rem; line-height:1.6; overflow-x:auto; background:var(--surface-2); color:var(--text-primary); white-space:pre-wrap; word-break:break-all;">`);
        push_element($$renderer2, "pre", 103, 8);
        $$renderer2.push(`${escape_html(s.code)}</pre>`);
        pop_element();
        $$renderer2.push(`</div>`);
        pop_element();
      }
      $$renderer2.push(`<!--]--></div>`);
      pop_element();
      $$renderer2.push(` <div class="card" style="padding:1.25rem; margin-top:1.25rem;">`);
      push_element($$renderer2, "div", 108, 2);
      $$renderer2.push(`<p class="section-label">`);
      push_element($$renderer2, "p", 109, 4);
      $$renderer2.push(`開発者ツールリンク</p>`);
      pop_element();
      $$renderer2.push(` <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:0.5rem;">`);
      push_element($$renderer2, "div", 110, 4);
      $$renderer2.push(`<a${attr("href", `/api/forms/${stringify(formId)}/lint`)} target="_blank" class="btn btn-sm">`);
      push_element($$renderer2, "a", 111, 6);
      $$renderer2.push(`品質チェック (lint)</a>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", `/api/forms/${stringify(formId)}/mock-data?count=10`)} target="_blank" class="btn btn-sm">`);
      push_element($$renderer2, "a", 112, 6);
      $$renderer2.push(`モックデータ生成</a>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", `/api/forms/${stringify(formId)}/i18n?format=json`)} download="" class="btn btn-sm">`);
      push_element($$renderer2, "a", 113, 6);
      $$renderer2.push(`i18n JSON</a>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", `/api/forms/${stringify(formId)}/i18n?format=pot`)} download="" class="btn btn-sm">`);
      push_element($$renderer2, "a", 114, 6);
      $$renderer2.push(`i18n POT</a>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", `/api/forms/${stringify(formId)}/css-vars`)} target="_blank" class="btn btn-sm">`);
      push_element($$renderer2, "a", 115, 6);
      $$renderer2.push(`CSS変数エクスポート</a>`);
      pop_element();
      $$renderer2.push(` <a${attr("href", `/api/forms/${stringify(formId)}/calendar`)} download="" class="btn btn-sm">`);
      push_element($$renderer2, "a", 116, 6);
      $$renderer2.push(`カレンダー (.ics)</a>`);
      pop_element();
      $$renderer2.push(`</div>`);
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
//# sourceMappingURL=_page.svelte-B0LTKdM-.js.map
