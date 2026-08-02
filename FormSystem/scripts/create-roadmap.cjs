// @ts-nocheck
'use strict';
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, BorderStyle, WidthType, ShadingType,
  LevelFormat, PageNumber, Header, Footer, PageBreak
} = require('C:\\Users\\fesu\\AppData\\Roaming\\npm\\node_modules\\docx');
const fs = require('fs');
const path = require('path');

const border = { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' };
const borders = { top: border, bottom: border, left: border, right: border };
const noBorder = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder };

function cell(text, opts = {}) {
  const { bold = false, fill = 'FFFFFF', w = 2000, align = AlignmentType.LEFT, color = '000000' } = opts;
  return new TableCell({
    borders,
    width: { size: w, type: WidthType.DXA },
    shading: { fill, type: ShadingType.CLEAR },
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({
      alignment: align,
      children: [new TextRun({ text, bold, size: 20, font: 'Meiryo', color })]
    })]
  });
}

function headerCell(text, w = 2000) {
  return cell(text, { bold: true, fill: '2E4057', w, color: 'FFFFFF' });
}

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 120 },
    children: [new TextRun({ text, bold: true, size: 32, font: 'Meiryo', color: '2E4057' })]
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 80 },
    children: [new TextRun({ text, bold: true, size: 26, font: 'Meiryo', color: '4472C4' })]
  });
}

function para(text, opts = {}) {
  const { bold = false, size = 20, spacing = { before: 60, after: 60 } } = opts;
  return new Paragraph({
    spacing,
    children: [new TextRun({ text, bold, size, font: 'Meiryo' })]
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: 'bullets', level: 0 },
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text, size: 20, font: 'Meiryo' })]
  });
}

function priorityColor(p) {
  if (p === 'P1') return { fill: 'FFE0E0', color: 'C00000' };
  if (p === 'P2') return { fill: 'FFF2CC', color: 'BF8F00' };
  return { fill: 'E2EFDA', color: '375623' };
}

function featureTable(rows) {
  const COL = [3200, 4800, 1000, 1760];
  const total = COL.reduce((a, b) => a + b, 0); // 10760
  return new Table({
    width: { size: total, type: WidthType.DXA },
    columnWidths: COL,
    rows: [
      new TableRow({
        tableHeader: true,
        children: [
          headerCell('機能名', COL[0]),
          headerCell('概要', COL[1]),
          headerCell('優先度', COL[2]),
          headerCell('難易度', COL[3]),
        ]
      }),
      ...rows.map(([name, desc, prio, diff]) => {
        const pc = priorityColor(prio);
        const dc = diff === '高' ? { fill: 'FFE0E0', color: 'C00000' }
                 : diff === '中' ? { fill: 'FFF2CC', color: 'BF8F00' }
                 : { fill: 'E2EFDA', color: '375623' };
        return new TableRow({
          children: [
            cell(name, { w: COL[0] }),
            cell(desc, { w: COL[1] }),
            cell(prio, { bold: true, fill: pc.fill, w: COL[2], align: AlignmentType.CENTER, color: pc.color }),
            cell(diff, { bold: true, fill: dc.fill, w: COL[3], align: AlignmentType.CENTER, color: dc.color }),
          ]
        });
      })
    ]
  });
}

// ── データ定義 ──────────────────────────────────────────────────────────────

const sections_data = [
  {
    title: '1. フォームコントロール追加',
    rows: [
      ['正規表現バリデーション', 'フィールドごとに正規表現パターンを設定し、入力値を検証する', 'P1', '低'],
      ['数値範囲スライダー', 'min/max/step付きのスライダーコントロール。数値入力の代替UI', 'P2', '低'],
      ['評価（星・スコア）', '1〜5段階の星評価コントロール。アンケート等に利用', 'P2', '低'],
      ['ファイル添付', '許可拡張子・最大サイズ制限付きのファイルアップロードコントロール', 'P1', '中'],
      ['署名欄', 'キャンバスへの手書きサイン入力。PNG形式で保存', 'P3', '中'],
      ['住所自動補完', '郵便番号入力で都道府県・市区町村を自動補完（郵便番号APIを利用）', 'P2', '中'],
      ['カラーピッカー', '色選択コントロール。カラーコード（HEX/RGB）を値として保存', 'P3', '低'],
      ['QRコード読取', 'カメラ経由でQRコードをスキャンして値入力（スマホ対応）', 'P3', '高'],
      ['地図座標選択', '地図クリックでGPS座標（緯度・経度）を入力', 'P3', '高'],
      ['バーコードスキャン（読取）', 'バーコードをスキャンして在庫番号等をフィールドに入力', 'P3', '高'],
      ['バーコード作成', '入力値からQRコード・バーコードを生成して表示。設定で形式指定（QR/Code128/EAN等）', 'P2', '中'],
      ['入力進捗バー', '必須項目の入力完了率をプログレスバーで表示。完了を視覚化', 'P2', '低'],
      ['自動保存', '一定時間ごとにlocalStorageへ入力内容を自動バックアップ', 'P2', '低'],
    ]
  },
  {
    title: '2. 条件付き必須（condReq）強化',
    rows: [
      ['user_dept condReq', 'ユーザーの部署属性によって必須/任意を切り替える新モード', 'P2', '中'],
      ['field_not_empty condReq', '指定フィールドが未入力の場合に必須となる新モード', 'P1', '低'],
      ['field_regex condReq', '指定フィールドの値が正規表現にマッチした場合に必須となる新モード', 'P2', '低'],
      ['count_checked condReq', 'チェックボックスの選択数が条件を満たした場合に必須となる新モード', 'P2', '低'],
      ['mssql_exists 複数クエリ', 'AND/OR条件で複数クエリの結果を組み合わせる拡張', 'P3', '中'],
      ['condReq プレビュー', 'フォームビルダー上でcondReqの動作をその場でシミュレーション確認', 'P2', '中'],
      ['condReq 複合条件', '複数のcondReqをAND/ORで組み合わせる複合条件設定', 'P2', '中'],
      ['condReq カスタムエラーメッセージ', 'モードごとにカスタムエラーメッセージを設定可能にする', 'P1', '低'],
      ['condReq 実行ログ', 'サーバー側でcondReq評価結果をデバッグログとして記録', 'P2', '低'],
    ]
  },
  {
    title: '3. フォームビルダーUI改善',
    rows: [
      ['フォームプレビュー', 'ビルダー画面からワンクリックで入力画面をプレビュー表示', 'P1', '低'],
      ['フォーム管理の項目整理', 'フィールド一覧を種類ごとに折りたたみ可能なグループに整理。コントロール種別でカテゴリ分け', 'P1', '低'],
      ['一括インポート', 'CSV/JSONからフィールド定義を一括登録する機能', 'P2', '中'],
      ['フォームエクスポート', 'フォーム定義をJSONでエクスポートし、他環境へ移行可能にする', 'P2', '低'],
      ['モバイルプレビュー', 'スマートフォン表示のプレビューモード切替', 'P2', '低'],
      ['必須フィールド一覧', '現在の必須・条件付き必須フィールドをフォームビルダー内で一覧表示', 'P2', '低'],
      ['フォーム複製', '既存フォームを丸ごとコピーして新規フォームとして作成', 'P1', '低'],
      ['印刷機能', 'フォームや回答内容を印刷用レイアウトで出力（印刷プレビュー対応）', 'P2', '低'],
    ]
  },
  {
    title: '4. 回答管理',
    rows: [
      ['回答一覧画面', 'フォームごとの提出データをテーブル形式で管理者が確認できる画面', 'P1', '中'],
      ['CSV/Excelエクスポート', '回答データを一括ダウンロード（CSV・Excelフォーマット対応）', 'P1', '中'],
      ['回答件数バッジ', '管理画面のフォーム一覧に未確認件数をバッジ表示', 'P2', '低'],
      ['回答ステータス管理', '未確認・確認済み・対応済みなどのステータスを回答に付与', 'P2', '中'],
      ['回答へのコメント', '管理者が提出済み回答に対してコメントを追加できる機能', 'P3', '中'],
      ['回答の手動修正', '管理者が提出済み回答を後から修正できる機能', 'P2', '中'],
      ['フォーム公開期間設定', '開始日時・終了日時の設定で自動公開/非公開を切り替え', 'P1', '低'],
      ['回答上限設定', 'N件受付で自動クローズする上限設定', 'P2', '低'],
      ['送信済み内容の閲覧', '送信者が自分の回答を後から確認できる機能', 'P2', '中'],
      ['再編集リンク', '送信後に編集可能なURLを発行（有効期限付き）', 'P3', '中'],
      ['複数回送信制限', '同一ユーザーの重複送信を防止する設定', 'P2', '低'],
      ['回答の重複チェック', '同一値（メールアドレス等）の重複を検知・警告する機能', 'P2', '低'],
    ]
  },
  {
    title: '5. 通知・外部連携',
    rows: [
      ['フォームごとの通知先', 'フォーム単位でメール送信先を上書き設定できる機能', 'P1', '低'],
      ['提出後のWebhook', '外部システムへのHTTP通知。JSON形式で回答データを送信', 'P2', '中'],
      ['定期レポートメール', '週次・月次で集計結果をメール送信するスケジュール機能', 'P3', '中'],
      ['通知送信テスト', 'SMTP疎通確認のテストメール送信機能を管理画面に追加', 'P1', '低'],
    ]
  },
  {
    title: '6. 品質・テスト',
    rows: [
      ['フォーム定義バリデーター', '保存時に整合性チェック（孤立参照・循環依存・型不整合等）', 'P1', '中'],
      ['condReq 自動テスト', '各condReqモードのサーバー側ユニットテスト整備', 'P2', '中'],
      ['フォーム送信シミュレーター', '管理者が任意の値でテスト送信できるシミュレーター画面', 'P2', '中'],
      ['APIヘルスチェック', '/api/healthエンドポイントでDB接続・設定・ディスク容量を診断', 'P1', '低'],
      ['DB整合性チェック', '外部キー参照切れ・孤立データを定期検出する診断機能', 'P2', '中'],
      ['セッション一覧', '現在のアクティブセッションを管理者が確認・強制終了できる画面', 'P2', '中'],
      ['パフォーマンス計測', 'フォーム送信・DB操作の処理時間をログ記録・可視化', 'P3', '中'],
      ['依存パッケージ脆弱性スキャン', 'npm audit結果を管理画面に表示する機能', 'P2', '低'],
      ['コントロール互換性テスト', '全コントロールタイプの入力→保存→取得サイクルを自動検証', 'P2', '高'],
      ['ロールバックテスト', 'DBマイグレーション適用・巻き戻しの動作確認手順の整備', 'P3', '中'],
    ]
  },
  {
    title: '7. セキュリティ強化',
    rows: [
      ['IPアドレス制限', '管理画面へのアクセスを特定IPアドレスのみに制限する設定', 'P2', '低'],
      ['2要素認証（TOTP）', '管理者アカウントにGoogle Authenticator等のTOTP認証を追加', 'P2', '高'],
      ['パスワード有効期限', 'N日後にパスワード変更を強制するポリシー設定', 'P2', '低'],
      ['CSRF対策強化', 'カスタムヘッダー検証の追加によるCSRF対策の強化', 'P2', '低'],
      ['レート制限', '単一IPからのフォーム送信・ログイン試行の頻度を制限', 'P1', '低'],
      ['XSSサニタイズ強化', 'テキスト入力値の出力時エスケープ処理の網羅的確認と強化', 'P1', '低'],
      ['セッションタイムアウト設定', 'タイムアウト時間を管理画面から変更可能にする', 'P2', '低'],
      ['バックアップ暗号化', 'バックアップZIPにパスワード保護オプションを追加', 'P3', '中'],
    ]
  },
];

// ── 優先度サマリー ─────────────────────────────────────────────────────────
function countPriority() {
  const counts = { P1: 0, P2: 0, P3: 0 };
  sections_data.forEach(s => s.rows.forEach(r => counts[r[2]]++));
  return counts;
}

// ── ドキュメント生成 ────────────────────────────────────────────────────────
const { P1, P2, P3 } = countPriority();
const total = P1 + P2 + P3;

const children = [
  // 表紙
  new Paragraph({ spacing: { before: 1440 }, children: [] }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 720, after: 120 },
    children: [new TextRun({ text: 'WEBフォームシステム', bold: true, size: 48, font: 'Meiryo', color: '2E4057' })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 720 },
    children: [new TextRun({ text: '機能拡張 引継ぎ資料・実装計画', bold: true, size: 36, font: 'Meiryo', color: '4472C4' })]
  }),
  new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: '作成日：2026年6月8日', size: 22, font: 'Meiryo', color: '666666' })] }),
  new Paragraph({ children: [new PageBreak()] }),

  // 概要
  h1('1. 概要'),
  para('本資料は、WEBフォームシステムに対して計画された機能拡張の一覧と実装計画をまとめた引継ぎ資料です。'),
  para('各機能は優先度（P1〜P3）および難易度（低・中・高）で評価されています。'),
  new Paragraph({ spacing: { before: 120, after: 60 }, children: [] }),

  // サマリーテーブル
  new Table({
    width: { size: 5400, type: WidthType.DXA },
    columnWidths: [2700, 2700],
    rows: [
      new TableRow({ children: [headerCell('項目', 2700), headerCell('件数', 2700)] }),
      new TableRow({ children: [cell('機能合計', { w: 2700 }), cell(`${total} 件`, { w: 2700, align: AlignmentType.CENTER })] }),
      new TableRow({ children: [cell('P1（高優先度）', { w: 2700, fill: 'FFE8E8' }), cell(`${P1} 件`, { w: 2700, align: AlignmentType.CENTER, fill: 'FFE8E8', color: 'C00000' })] }),
      new TableRow({ children: [cell('P2（中優先度）', { w: 2700, fill: 'FFFBE6' }), cell(`${P2} 件`, { w: 2700, align: AlignmentType.CENTER, fill: 'FFFBE6', color: 'BF8F00' })] }),
      new TableRow({ children: [cell('P3（低優先度）', { w: 2700, fill: 'EFFFEA' }), cell(`${P3} 件`, { w: 2700, align: AlignmentType.CENTER, fill: 'EFFFEA', color: '375623' })] }),
    ]
  }),
  new Paragraph({ spacing: { before: 120, after: 60 }, children: [] }),

  // 優先度凡例
  h2('優先度・難易度の定義'),
  para('【優先度】', { bold: true }),
  bullet('P1：実用性が高く比較的実装容易。早期対応を推奨'),
  bullet('P2：中程度の優先度。P1完了後に着手'),
  bullet('P3：特殊ニーズまたは複雑な実装。後回し可'),
  para('【難易度】', { bold: true }),
  bullet('低：既存コードの小規模な拡張で対応可能（〜1日）'),
  bullet('中：新規機能の実装が必要（1〜3日）'),
  bullet('高：外部ライブラリ・API連携・複雑なロジックが必要（3日〜）'),
  new Paragraph({ children: [new PageBreak()] }),

  // 各カテゴリ
  h1('2. カテゴリ別 機能一覧'),
];

sections_data.forEach((sec, i) => {
  children.push(h2(sec.title));
  children.push(featureTable(sec.rows));
  children.push(new Paragraph({ spacing: { before: 200, after: 60 }, children: [] }));
  if (i === 2) children.push(new Paragraph({ children: [new PageBreak()] }));
});

// 実装ロードマップ
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(h1('3. 推奨実装順序'));
children.push(para('以下の順序で実装することを推奨します。', { spacing: { before: 60, after: 120 } }));

const phases = [
  ['フェーズ 1', 'P1 機能の実装（基盤整備）', [
    'フォーム管理の項目整理（折りたたみUI）',
    'フォームプレビュー',
    'フォーム複製',
    'condReq カスタムエラーメッセージ',
    'field_not_empty condReq',
    'フォームごとの通知先',
    '通知送信テスト',
    'フォーム公開期間設定',
    '回答一覧画面',
    'CSV/Excelエクスポート',
    'フォーム定義バリデーター',
    'APIヘルスチェックエンドポイント',
    'レート制限',
    'XSSサニタイズ強化',
    '正規表現バリデーション',
    'ファイル添付コントロール',
  ]],
  ['フェーズ 2', 'P2 機能の実装（機能拡充）', [
    '入力進捗バー・自動保存',
    'バーコード作成（設定で形式指定）',
    '住所自動補完',
    'condReq 複合条件・プレビュー',
    'フォームエクスポート/インポート',
    'モバイルプレビュー',
    '回答ステータス管理',
    '回答上限・重複チェック',
    '印刷機能',
    'Webhook連携',
    'セッション一覧・DB整合性チェック',
    'IPアドレス制限・セッションタイムアウト設定',
  ]],
  ['フェーズ 3', 'P3 機能の実装（高度機能）', [
    'QRコード読取・バーコードスキャン',
    '署名欄・地図座標選択',
    '再編集リンク',
    '定期レポートメール',
    '2要素認証（TOTP）',
    'バックアップ暗号化',
    'パフォーマンス計測',
    'コントロール互換性自動テスト',
  ]],
];

const phaseColors = ['1F4E79', '2E7D32', '6A1B9A'];
phases.forEach(([phase, title, items], idx) => {
  children.push(new Paragraph({
    spacing: { before: 240, after: 80 },
    children: [
      new TextRun({ text: `${phase}：`, bold: true, size: 24, font: 'Meiryo', color: phaseColors[idx] }),
      new TextRun({ text: title, bold: true, size: 24, font: 'Meiryo', color: phaseColors[idx] }),
    ]
  }));
  items.forEach(item => children.push(bullet(item)));
});

children.push(new Paragraph({ spacing: { before: 240 }, children: [new TextRun({ text: '※ 各フェーズ内の順序は開発状況に応じて調整可能です。', size: 18, font: 'Meiryo', color: '888888' })] }));

// ドキュメント作成
const doc = new Document({
  numbering: {
    config: [{
      reference: 'bullets',
      levels: [{
        level: 0,
        format: LevelFormat.BULLET,
        text: '・',
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 440, hanging: 220 } } }
      }]
    }]
  },
  styles: {
    default: { document: { run: { font: 'Meiryo', size: 20 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 32, bold: true, font: 'Meiryo' },
        paragraph: { spacing: { before: 360, after: 120 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 26, bold: true, font: 'Meiryo' },
        paragraph: { spacing: { before: 240, after: 80 }, outlineLevel: 1 } },
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: '4472C4', space: 1 } },
          children: [new TextRun({ text: 'WEBフォームシステム 機能拡張 引継ぎ資料', size: 18, font: 'Meiryo', color: '666666' })]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          border: { top: { style: BorderStyle.SINGLE, size: 4, color: 'CCCCCC', space: 1 } },
          children: [
            new TextRun({ text: '- ', size: 18, font: 'Meiryo', color: '888888' }),
            new TextRun({ children: [PageNumber.CURRENT], size: 18, font: 'Meiryo', color: '888888' }),
            new TextRun({ text: ' -', size: 18, font: 'Meiryo', color: '888888' }),
          ]
        })]
      })
    },
    children
  }]
});

const outPath = path.join('F:\\FormSystem\\機能拡張引継ぎ資料.docx');
Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(outPath, buf);
  console.log('完了:', outPath, Math.round(buf.length / 1024) + 'KB');
}).catch(e => { console.error(e); process.exit(1); });
