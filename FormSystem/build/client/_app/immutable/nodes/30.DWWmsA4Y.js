import{c as oa,l as ia}from"../chunks/W_XgFQ8f.js";import{v as na,p as la,t as da,a as ma,b as U,c as R,d as ca,C as pa,e as r,r as t,s as e,h as l,g as i,k as va,x as fa,F as k,i as q,j as Y}from"../chunks/C8a7iX3V.js";import{a as D}from"../chunks/Cp_H5Llk.js";import{e as ba,i as ga}from"../chunks/BDS83lFY.js";import{s}from"../chunks/Do_hOOgR.js";d[k]="src/routes/(admin)/forms/[id]/code-samples/+page.svelte";var ha=D(q('<div class="card" style="overflow:hidden;"><div style="display:flex; justify-content:space-between; align-items:center; padding:0.875rem 1.25rem; border-bottom:1px solid var(--border);"><span style="font-size:0.9rem; font-weight:600;"> </span> <div style="display:flex; gap:0.5rem; align-items:center;"><span style="font-size:0.72rem; color:var(--text-muted); background:var(--surface-2); padding:0.15rem 0.5rem; border-radius:4px;"> </span> <button class="btn btn-sm btn-ghost"> </button></div></div> <pre style="margin:0; padding:1.25rem; font-size:0.78rem; line-height:1.6; overflow-x:auto; background:var(--surface-2); color:var(--text-primary); white-space:pre-wrap; word-break:break-all;"> </pre></div>'),d[k],[[93,6,[[94,8,[[95,10],[96,10,[[97,12],[98,12]]]]],[103,8]]]]),_a=D(q('<div class="page"><a class="back-link">← フォームに戻る</a> <div class="page-header"><div><h1 class="page-title">コードサンプル</h1> <p class="page-subtitle"> </p></div> <div style="display:flex; gap:0.5rem;"><a target="_blank" class="btn btn-sm">OpenAPI仕様書</a> <a download="" class="btn btn-sm">TypeScript型</a> <a download="" class="btn btn-sm">Zodスキーマ</a> <a download="" class="btn btn-sm">JSON Schema</a></div></div> <div style="display:flex; flex-direction:column; gap:1.25rem;"></div> <div class="card" style="padding:1.25rem; margin-top:1.25rem;"><p class="section-label">開発者ツールリンク</p> <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:0.5rem;"><a target="_blank" class="btn btn-sm">品質チェック (lint)</a> <a target="_blank" class="btn btn-sm">モックデータ生成</a> <a download="" class="btn btn-sm">i18n JSON</a> <a download="" class="btn btn-sm">i18n POT</a> <a target="_blank" class="btn btn-sm">CSS変数エクスポート</a> <a download="" class="btn btn-sm">カレンダー (.ics)</a></div></div></div>'),d[k],[[76,0,[[77,2],[78,2,[[79,4,[[80,6],[81,6]]],[83,4,[[84,6],[85,6],[86,6],[87,6]]]]],[91,2],[108,2,[[109,4],[110,4,[[111,6],[112,6],[113,6],[114,6],[115,6],[116,6]]]]]]]]);function d(L,m){oa(new.target),la(m,!0,d);const{formId:a,baseUrl:n,form:$}=m.data;let c=da(pa(""),"copied");function M(g,o){navigator.clipboard.writeText(g).then(()=>{Y(c,o,!0),setTimeout(()=>{Y(c,"")},2e3)})}const X=`<iframe
  src="${n}/form/${a}"
  width="100%"
  height="600"
  frameborder="0"
  allow="camera; microphone"
  style="border:none; border-radius:8px; box-shadow:0 2px 8px rgba(0,0,0,0.08);"
  title="${$.title}"
></iframe>`,Z=`<!-- フォームを <div id="fs-form-${a}"></div> に埋め込む -->
<div id="fs-form-${a}"></div>
<script src="${n}/api/sdk/embed.js"><\/script>
<script>
  FormSystem.embed({
    formId: ${a},
    target: '#fs-form-${a}',
    height: 600,
    theme: 'auto',
  });
<\/script>`,B=`import { FormEmbed } from '@formsystem/react'; // npm install @formsystem/react

function App() {
  return (
    <FormEmbed
      formId={${a}}
      baseUrl="${n}"
      height={600}
      onSubmit={(data) => console.log('Submitted:', data)}
    />
  );
}`,G=`// フォームAPIで回答を取得する（APIキーが必要）
const response = await fetch('${n}/api/v1/forms/${a}/entries', {
  headers: {
    'X-API-Key': 'YOUR_API_KEY',
    'Content-Type': 'application/json',
  },
});
const { entries, total } = await response.json();
console.log(\`Total: \${total}\`, entries);`,H=[{key:"link",label:"共有リンク",lang:"text",code:`${n}/form/${a}`},{key:"html",label:"iFrame 埋め込み",lang:"html",code:X},{key:"js",label:"JavaScript SDK",lang:"javascript",code:Z},{key:"react",label:"React コンポーネント",lang:"jsx",code:B},{key:"api",label:"API アクセス",lang:"javascript",code:G}];var Q={...ia()},p=_a(),w=r(p),v=e(w,2),f=r(v),S=e(r(f),2),V=r(S,!0);t(S),t(f);var j=e(f,2),I=r(j),A=e(I,2),E=e(A,2),W=e(E,2);t(j),t(v);var b=e(v,2);ma(()=>ba(b,21,()=>H,ga,(g,o)=>{var h=ha(),_=r(h),u=r(_),ea=r(u,!0);t(u);var K=e(u,2),y=r(K),ta=r(y,!0);t(y);var x=e(y,2),ra=r(x,!0);t(x),t(K),t(_);var N=e(_,2),sa=r(N,!0);t(N),t(h),U(()=>{l(ea,i(o).label),l(ta,i(o).lang),l(ra,va(i(c),i(o).key)?"✓ コピー完了":"コピー"),l(sa,i(o).code)}),fa("click",x,function(){return M(i(o).code,i(o).key)}),R(g,h)}),"each",d,92,4),t(b);var P=e(b,2),F=e(r(P),2),T=r(F),O=e(T,2),z=e(O,2),C=e(z,2),J=e(C,2),aa=e(J,2);return t(F),t(P),t(p),U(()=>{s(w,"href",`/forms/${m.data.formId??""}`),l(V,$.title),s(I,"href",`/api/forms/${a??""}/openapi`),s(A,"href",`/api/forms/${a??""}/types`),s(E,"href",`/api/forms/${a??""}/zod-schema`),s(W,"href",`/api/forms/${a??""}/json-schema`),s(T,"href",`/api/forms/${a??""}/lint`),s(O,"href",`/api/forms/${a??""}/mock-data?count=10`),s(z,"href",`/api/forms/${a??""}/i18n?format=json`),s(C,"href",`/api/forms/${a??""}/i18n?format=pot`),s(J,"href",`/api/forms/${a??""}/css-vars`),s(aa,"href",`/api/forms/${a??""}/calendar`)}),R(L,p),ca(Q)}na(["click"]);export{d as component};
