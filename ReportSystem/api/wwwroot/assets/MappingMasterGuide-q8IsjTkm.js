import{j as t}from"./index-Claw01t_.js";const r=`
<svg viewBox="0 0 900 200" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
  <defs>
    <marker id="arrow2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,0 L8,4 L0,8 Z" fill="var(--text-muted)" />
    </marker>
  </defs>
  <rect x="10"  y="60" width="150" height="60" rx="6" fill="var(--card-bg)" stroke="var(--border-light)"/>
  <text x="85" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--heading)">連携システムマスタ</text>
  <text x="85" y="102" text-anchor="middle" font-size="10" fill="var(--text-muted)">監視フォルダ/CSV検知</text>

  <rect x="200" y="60" width="150" height="60" rx="6" fill="var(--card-bg)" stroke="var(--border-light)"/>
  <text x="275" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--heading)">CSVファイル</text>
  <text x="275" y="102" text-anchor="middle" font-size="10" fill="var(--text-muted)">受信データ</text>

  <rect x="390" y="60" width="180" height="60" rx="6" fill="var(--card-bg)" stroke="var(--border-light)"/>
  <text x="480" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="var(--heading)">マッピングマスタ</text>
  <text x="480" y="97" text-anchor="middle" font-size="10" fill="var(--text-muted)">sourceSystemId/filePattern</text>
  <text x="480" y="110" text-anchor="middle" font-size="10" fill="var(--text-muted)">→layoutId解決、from/to変換</text>

  <rect x="610" y="60" width="150" height="60" rx="6" fill="var(--card-bg)" stroke="var(--border-light)"/>
  <text x="685" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--heading)">帳票レイアウト</text>
  <text x="685" y="102" text-anchor="middle" font-size="10" fill="var(--text-muted)">layoutId（帳票コード）</text>

  <rect x="800" y="60" width="90" height="60" rx="6" fill="var(--card-bg)" stroke="var(--border-light)"/>
  <text x="845" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="var(--heading)">帳票出力</text>

  <line x1="160" y1="90" x2="196" y2="90" stroke="var(--text-muted)" marker-end="url(#arrow2)"/>
  <line x1="350" y1="90" x2="386" y2="90" stroke="var(--text-muted)" marker-end="url(#arrow2)"/>
  <line x1="570" y1="90" x2="606" y2="90" stroke="var(--text-muted)" marker-end="url(#arrow2)"/>
  <line x1="760" y1="90" x2="796" y2="90" stroke="var(--text-muted)" marker-end="url(#arrow2)"/>
</svg>
`,i=[{title:"① マッピングマスタを新規作成",body:"IDと名称を入力します。IDはマッピングマスタ自身の識別子で、帳票コード（layoutId）とは別物です。"},{title:"② 帳票コード（layoutId）を必ず設定",body:"このマッピングがどの帳票レイアウト用かを「帳票コード」欄に入力します（必須項目）。一覧にも帳票コードが表示され、どのマッピングがどの帳票に対応するか一目で分かります。"},{title:"③ サンプルCSVを読込む",body:"「📂 サンプルCSVを読込...」で実データのヘッダーと値を取り込み、列位置を確認しながら設定できます。"},{title:"④ フィールドマッピングを設定（または自動生成）",body:"送信元フィールド（from）と送信先フィールド（to＝帳票側のBinding名）を1件ずつ設定します。「⚙ 帳票コードから自動生成」を使うと、帳票の要素順とCSV列位置（先頭2列のキー情報を除く）から自動で対応付けできます。"},{title:"⑤ プレビューで確認",body:"「▶ プレビュー...」でサンプルデータを使った変換結果を確認してから保存します。"}];function d(){return t.jsx(t.Fragment,{children:t.jsxs("div",{className:"page",children:[t.jsx("h1",{children:"マッピングマスタ利用ガイド"}),t.jsx("p",{style:{fontSize:12,color:"var(--text-muted)",marginBottom:16},children:"外部システムから受け取ったCSVを、帳票のフィールドへ変換して流し込むまでの一連の流れを説明します。"}),t.jsxs("div",{className:"card",children:[t.jsx("h3",{style:{marginTop:0,fontSize:15},children:"全体の流れ"}),t.jsx("div",{dangerouslySetInnerHTML:{__html:r}})]}),t.jsxs("div",{className:"card",children:[t.jsx("h3",{style:{marginTop:0,fontSize:15},children:"用語の整理"}),t.jsxs("ul",{style:{fontSize:12,lineHeight:1.8},children:[t.jsxs("li",{children:[t.jsx("strong",{children:"マッピングマスタID"}),": マッピングマスタ自身を識別するID。"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"帳票コード（layoutId）"}),": 紐付け先の帳票レイアウトのID。マッピングマスタIDとは別の値で、必須設定です。"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"from（送信元フィールド）"}),": CSVのヘッダー名（列名文字列）。位置（インデックス）ではありません。ヘッダーの無いCSVの場合は、連携システムマスタ側の設定に応じて割当て済み名前、または自動生成される ",t.jsx("code",{children:"col1, col2, ..."})," を指定します。"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"to（送信先フィールド）"}),": 帳票のBinding名（エイリアス）。取込時にこの名前で値を複製し、レイアウト側からはfrom/toどちらの名前でも参照できます。"]}),t.jsxs("li",{children:[t.jsx("strong",{children:"Separator（明細/Repeater列）"}),": 明細行を1つのCSVカラムに区切り文字で結合して格納する場合の区切り文字。"]})]})]}),t.jsxs("div",{className:"card",children:[t.jsx("h3",{style:{marginTop:0,fontSize:15},children:"設定手順"}),i.map(e=>t.jsxs("div",{style:{marginBottom:12},children:[t.jsx("div",{style:{fontWeight:600,fontSize:13},children:e.title}),t.jsx("div",{style:{fontSize:12,color:"var(--text-muted)",marginTop:2},children:e.body})]},e.title))]})]})})}export{d as default};
