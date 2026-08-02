import{j as e}from"./index-Claw01t_.js";const r=[{name:"source_systems",role:"連携システムマスタ。CSV監視フォルダ/DB接続/API接続の設定を保持。",keyColumns:"id, connection_type, watch_folder"},{name:"mapping_masters",role:"連携データの送信元フィールド(from)→帳票フィールド(to)の対応と、監視対象(sourceSystemId)・出力先帳票(layoutId)を保持。",keyColumns:"id, definition(JSONB: mappings/sourceSystemId/layoutId)"},{name:"layout_masters",role:"帳票デザイナで作成したレイアウト（セル/明細/要素の配置）。",keyColumns:"id（＝帳票コード）, version, definition"},{name:"calc_masters",role:"よく使う計算式の再利用登録。",keyColumns:"id, definition"},{name:"convert_masters",role:"コード値→表示文字列の変換対応表。",keyColumns:"id, definition"},{name:"judge_masters",role:"ページごとの条件分岐（使用レイアウト/プリンタの切替等）。",keyColumns:"id, condition"},{name:"printer_masters",role:"プリンタ設定。",keyColumns:"id, definition"},{name:"terminal_masters",role:"出力端末の設定。",keyColumns:"id, definition"},{name:"output_jobs",role:"帳票出力ジョブの実行履歴・状態。",keyColumns:"job_id, layout_id, printer_id, terminal_id, state"}],i=`
<svg viewBox="0 0 900 420" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <defs>
    <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="var(--text-muted)" />
    </marker>
  </defs>

  <rect x="20"  y="20"  width="180" height="56" rx="6" fill="var(--card-bg)" stroke="var(--border-light)"/>
  <text x="110" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="var(--heading)">source_systems</text>
  <text x="110" y="62" text-anchor="middle" font-size="10" fill="var(--text-muted)">連携システムマスタ</text>

  <rect x="340" y="20"  width="220" height="56" rx="6" fill="var(--card-bg)" stroke="var(--border-light)"/>
  <text x="450" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="var(--heading)">mapping_masters</text>
  <text x="450" y="62" text-anchor="middle" font-size="10" fill="var(--text-muted)">マッピングマスタ</text>

  <rect x="700" y="20"  width="180" height="56" rx="6" fill="var(--card-bg)" stroke="var(--border-light)"/>
  <text x="790" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="var(--heading)">layout_masters</text>
  <text x="790" y="62" text-anchor="middle" font-size="10" fill="var(--text-muted)">帳票レイアウト</text>

  <rect x="340" y="150" width="220" height="70" rx="6" fill="var(--card-bg)" stroke="var(--border-light)"/>
  <text x="450" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="var(--heading)">その他マスタ</text>
  <text x="450" y="188" text-anchor="middle" font-size="10" fill="var(--text-muted)">calc / convert / judge</text>
  <text x="450" y="202" text-anchor="middle" font-size="10" fill="var(--text-muted)">printer / terminal</text>

  <rect x="340" y="300" width="220" height="60" rx="6" fill="var(--card-bg)" stroke="var(--border-light)"/>
  <text x="450" y="324" text-anchor="middle" font-size="13" font-weight="700" fill="var(--heading)">output_jobs</text>
  <text x="450" y="342" text-anchor="middle" font-size="10" fill="var(--text-muted)">出力ジョブ履歴</text>

  <line x1="200" y1="48" x2="336" y2="48" stroke="var(--text-muted)" stroke-dasharray="4 3" marker-end="url(#arrow)"/>
  <text x="268" y="40" text-anchor="middle" font-size="9" fill="var(--text-muted)">definition.sourceSystemId</text>

  <line x1="560" y1="48" x2="696" y2="48" stroke="var(--text-muted)" stroke-dasharray="4 3" marker-end="url(#arrow)"/>
  <text x="628" y="40" text-anchor="middle" font-size="9" fill="var(--text-muted)">definition.layoutId</text>

  <line x1="790" y1="76" x2="790" y2="330" stroke="var(--text-muted)" stroke-dasharray="4 3" />
  <line x1="790" y1="330" x2="564" y2="330" stroke="var(--text-muted)" stroke-dasharray="4 3" marker-end="url(#arrow)"/>
  <text x="700" y="322" text-anchor="middle" font-size="9" fill="var(--text-muted)">layout_id</text>

  <line x1="450" y1="220" x2="450" y2="296" stroke="var(--text-muted)" stroke-dasharray="4 3" marker-end="url(#arrow)"/>
  <text x="530" y="262" text-anchor="middle" font-size="9" fill="var(--text-muted)">printer_id / terminal_id</text>
</svg>
`;function a(){return e.jsx(e.Fragment,{children:e.jsxs("div",{className:"page",children:[e.jsx("h1",{children:"マスタ構造ER図"}),e.jsx("p",{style:{fontSize:12,color:"var(--text-muted)",marginBottom:16},children:"帳票出力システムのマスタ全体構成です。編集はWeb管理画面ではなく ReportSystem.Designer（デスクトップアプリ）で行います。本ページは参照専用です。"}),e.jsxs("div",{className:"card",children:[e.jsx("h3",{style:{marginTop:0,fontSize:15},children:"全体構成"}),e.jsx("div",{dangerouslySetInnerHTML:{__html:i}}),e.jsxs("p",{style:{fontSize:11,color:"var(--text-muted)"},children:["破線矢印は外部キー制約ではなく、各マスタが JSONB の ",e.jsx("code",{children:"definition"})," 内に保持する",e.jsx("strong",{children:"論理的な参照"}),"（IDを文字列として持つだけ）であることを表します。DB側で参照整合性を強制していないため、 参照先IDが削除された場合の不整合はアプリケーション側のバリデーションで検出します。"]})]}),e.jsx("div",{className:"card",style:{padding:0},children:e.jsx("div",{className:"tbl-wrap",children:e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{width:180},children:"テーブル名"}),e.jsx("th",{children:"役割"}),e.jsx("th",{style:{width:260},children:"主要カラム"})]})}),e.jsx("tbody",{children:r.map(t=>e.jsxs("tr",{children:[e.jsx("td",{children:e.jsx("code",{children:t.name})}),e.jsx("td",{children:t.role}),e.jsx("td",{style:{fontSize:11,color:"var(--text-muted)"},children:t.keyColumns})]},t.name))})]})})})]})})}export{a as default};
