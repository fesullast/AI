/**
 * 操作説明書生成スクリプト
 * エンドユーザ向け / 管理者向け の2冊を生成して 操作説明書/ に保存する
 */
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, ExternalHyperlink,
  HeadingLevel, BorderStyle, WidthType, ShadingType, VerticalAlign,
  PageNumber, PageBreak, TableOfContents,
} = require('docx');
const fs = require('fs');
const path = require('path');

// ─── ユーティリティ ────────────────────────────────────────────────

const BORDER = { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' };
const BORDERS = { top: BORDER, bottom: BORDER, left: BORDER, right: BORDER };
const ACCENT = '4F46E5';
const ACCENT_LIGHT = 'EEF2FF';
const GRAY_LIGHT = 'F8FAFC';
const DARK = '0F172A';

// 本文段落
function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 120 },
    ...opts,
    children: [new TextRun({ text, font: 'メイリオ', size: opts.size ?? 22, ...opts.run })],
  });
}

// 見出し段落
function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    pageBreakBefore: true,
    spacing: { before: 0, after: 200 },
    children: [new TextRun({ text, font: 'メイリオ', size: 36, bold: true, color: DARK })],
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 140 },
    children: [new TextRun({ text, font: 'メイリオ', size: 28, bold: true, color: '1E3A8A' })],
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: 'DBEAFE', space: 4 } },
  });
}

function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 100 },
    children: [new TextRun({ text, font: 'メイリオ', size: 24, bold: true, color: '1D4ED8' })],
  });
}

// 箇条書き
function bullet(text, level = 0) {
  return new Paragraph({
    numbering: { reference: 'bullets', level },
    spacing: { after: 80 },
    children: [new TextRun({ text, font: 'メイリオ', size: 22 })],
  });
}

// 番号付き
function numbered(text, level = 0) {
  return new Paragraph({
    numbering: { reference: 'numbers', level },
    spacing: { after: 100 },
    children: [new TextRun({ text, font: 'メイリオ', size: 22 })],
  });
}

// 空行
function blank() {
  return new Paragraph({ spacing: { after: 80 }, children: [new TextRun('')] });
}

// ヒントボックス（囲み）
function tip(label, text, color = ACCENT_LIGHT, labelColor = ACCENT) {
  return new Table({
    width: { size: 8960, type: WidthType.DXA },
    columnWidths: [8960],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: BORDERS,
            width: { size: 8960, type: WidthType.DXA },
            shading: { fill: color, type: ShadingType.CLEAR },
            margins: { top: 100, bottom: 100, left: 160, right: 160 },
            children: [
              new Paragraph({
                spacing: { after: 60 },
                children: [
                  new TextRun({ text: label + '　', font: 'メイリオ', size: 20, bold: true, color: labelColor }),
                  new TextRun({ text, font: 'メイリオ', size: 20 }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

// 2列テーブル
function table2col(headers, rows, colWidths = [4000, 4960]) {
  const headerRow = new TableRow({
    children: headers.map((h, i) => new TableCell({
      borders: BORDERS,
      width: { size: colWidths[i], type: WidthType.DXA },
      shading: { fill: '1E3A8A', type: ShadingType.CLEAR },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      children: [new Paragraph({
        children: [new TextRun({ text: h, font: 'メイリオ', size: 20, bold: true, color: 'FFFFFF' })],
      })],
    })),
  });
  const dataRows = rows.map((row, ri) => new TableRow({
    children: row.map((cell, ci) => new TableCell({
      borders: BORDERS,
      width: { size: colWidths[ci], type: WidthType.DXA },
      shading: { fill: ri % 2 === 0 ? 'FFFFFF' : GRAY_LIGHT, type: ShadingType.CLEAR },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      children: [new Paragraph({
        children: [new TextRun({ text: cell, font: 'メイリオ', size: 20 })],
      })],
    })),
  }));
  return new Table({
    width: { size: 8960, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [headerRow, ...dataRows],
  });
}

// 共通スタイル設定
function makeStyles() {
  return {
    default: { document: { run: { font: 'メイリオ', size: 22 } } },
    paragraphStyles: [
      {
        id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 36, bold: true, font: 'メイリオ', color: DARK },
        paragraph: { spacing: { before: 0, after: 200 }, outlineLevel: 0 },
      },
      {
        id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 28, bold: true, font: 'メイリオ', color: '1E3A8A' },
        paragraph: { spacing: { before: 280, after: 140 }, outlineLevel: 1 },
      },
      {
        id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 24, bold: true, font: 'メイリオ', color: '1D4ED8' },
        paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 2 },
      },
    ],
  };
}

function makeNumbering() {
  return {
    config: [
      {
        reference: 'bullets',
        levels: [
          { level: 0, format: LevelFormat.BULLET, text: '●', alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 480, hanging: 240 } } } },
          { level: 1, format: LevelFormat.BULLET, text: '○', alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 800, hanging: 240 } } } },
        ],
      },
      {
        reference: 'numbers',
        levels: [
          { level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 480, hanging: 240 } } } },
          { level: 1, format: LevelFormat.DECIMAL, text: '%1.%2.', alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 800, hanging: 240 } } } },
        ],
      },
    ],
  };
}

function makeSection(title, content, isFirst = false) {
  return content;
}

// ─── フッター ────────────────────────────────────────────────────

function makeFooter(title) {
  return new Footer({
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({ text: title + '　', font: 'メイリオ', size: 16, color: '94A3B8' }),
          new TextRun({ text: 'ページ ', font: 'メイリオ', size: 16, color: '94A3B8' }),
          new TextRun({ children: [PageNumber.CURRENT], font: 'メイリオ', size: 16, color: '94A3B8' }),
        ],
      }),
    ],
  });
}

// ─── エンドユーザ向け説明書 ──────────────────────────────────────

function buildUserManual() {
  const children = [
    // 表紙
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 2000, after: 400 },
      children: [new TextRun({ text: 'FormSystem', font: 'メイリオ', size: 56, bold: true, color: ACCENT })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [new TextRun({ text: 'エンドユーザ向け操作説明書', font: 'メイリオ', size: 40, bold: true, color: DARK })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 80 },
      children: [new TextRun({ text: 'Ver 1.0　2026年6月', font: 'メイリオ', size: 24, color: '64748B' })],
    }),
    blank(), blank(),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 80 },
      children: [new TextRun({ text: 'このマニュアルはフォームに入力・送信するユーザ向けです', font: 'メイリオ', size: 22, color: '475569' })],
    }),

    // 目次
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      pageBreakBefore: true,
      children: [new TextRun({ text: '目次', font: 'メイリオ', size: 36, bold: true })],
    }),
    new TableOfContents('目次', { hyperlink: true, headingStyleRange: '1-3' }),

    // 1. はじめに
    h1('1. はじめに'),
    p('FormSystemは、ブラウザからフォームに入力して送信するシステムです。紙の帳票・申請書の代わりに、パソコンやスマートフォンから簡単に入力できます。'),
    blank(),
    h2('1.1 利用環境'),
    p('以下のブラウザで動作します。最新版のご利用を推奨します。'),
    table2col(
      ['ブラウザ', '対応状況'],
      [
        ['Google Chrome', '◎ 推奨'],
        ['Mozilla Firefox', '○ 対応'],
        ['Microsoft Edge', '○ 対応'],
        ['Apple Safari', '○ 対応'],
        ['Internet Explorer', '✕ 非対応'],
      ]
    ),
    blank(),
    h2('1.2 スマートフォン・タブレット'),
    p('iOS（Safari）・Android（Chrome）でも利用可能です。画面が小さい場合はスクロールしてご入力ください。'),

    // 2. フォームへのアクセス
    h1('2. フォームへのアクセス'),
    h2('2.1 URLから直接アクセスする場合'),
    p('管理者から通知されたURL（例：https://example.com/form/12345）をブラウザで開きます。'),
    blank(),
    h2('2.2 ログインが必要なフォームの場合'),
    p('フォームによってはログインが必要な場合があります。管理者から発行されたユーザIDとパスワードでログインしてください。'),
    blank(),
    numbered('URLをブラウザで開く'),
    numbered('ユーザIDを入力する'),
    numbered('パスワードを入力する'),
    numbered('「ログイン」ボタンをクリックする'),
    blank(),
    tip('🔒 セキュリティ', 'パスワードは他人に教えないでください。ログイン後は必ずログアウトしてください。', 'FFF1F2', 'DC2626'),

    // 3. パスワード保護フォーム
    h1('3. パスワード保護フォーム'),
    p('フォーム自体にパスワードが設定されている場合は、入力前にパスワードの確認画面が表示されます。'),
    numbered('パスワード入力欄に管理者から教えられたパスワードを入力する'),
    numbered('「確認」ボタンをクリックする'),
    numbered('正しければフォームが表示される'),
    blank(),
    tip('ℹ️ ヒント', 'フォームのパスワードとログインパスワードは別です。管理者に確認してください。'),

    // 4. フォームへの入力
    h1('4. フォームへの入力'),
    h2('4.1 基本的な入力操作'),
    p('フォームには様々な入力欄があります。「*」または「必須」と表示されている項目は必ず入力してください。'),
    blank(),
    table2col(
      ['入力欄の種類', '操作方法'],
      [
        ['テキスト（一行）', '文字を直接キーボードで入力します'],
        ['テキストエリア（複数行）', '改行しながら自由に入力できます'],
        ['数値', '半角数字のみ入力できます'],
        ['日付', 'カレンダーから選択、またはYYYY/MM/DD形式で入力します'],
        ['ドロップダウン', '▼をクリックしてリストから選択します'],
        ['ラジオボタン', '選択肢の中から1つだけ選びます'],
        ['チェックボックス', '複数の選択肢にチェックできます'],
        ['ファイルアップロード', '「ファイルを選択」ボタンでファイルを添付します'],
        ['住所', '郵便番号を入力すると自動補完されます'],
        ['署名', 'マウスまたは指でサインしてください'],
      ]
    ),
    blank(),
    h2('4.2 入力のヒント'),
    bullet('赤いエラーメッセージが表示された場合は、内容を確認して修正してください'),
    bullet('「*」マークの付いた項目は必須です。空欄では送信できません'),
    bullet('入力値が規定範囲外の場合（例：0〜100の数値など）はエラーが表示されます'),
    bullet('文字数制限がある場合は入力欄の下に残り文字数が表示されます'),

    // 5. ステップ形式のフォーム
    h1('5. ステップ形式のフォーム（ウィザード）'),
    p('フォームが複数のステップに分かれている場合、画面上部にステップ数が表示されます。'),
    blank(),
    numbered('現在のステップの内容を入力する'),
    numbered('「次へ」ボタンをクリックして次のステップへ進む'),
    numbered('最後のステップで「送信」ボタンが表示される'),
    blank(),
    tip('⚠️ 注意', '「戻る」ボタンで前のステップに戻ることができます。ただしブラウザの「戻る」ボタンは使用しないでください。'),
    blank(),
    h2('5.1 ページネーション形式'),
    p('ページ番号が表示される場合、ページ単位で入力を進めます。前のページに戻って内容を修正することも可能です。'),

    // 6. ファイルのアップロード
    h1('6. ファイルのアップロード'),
    p('書類や画像をフォームに添付する場合の手順です。'),
    blank(),
    numbered('「ファイルを選択」または「参照」ボタンをクリックする'),
    numbered('アップロードするファイルを選択して「開く」をクリックする'),
    numbered('ファイル名が表示されればアップロード完了'),
    blank(),
    tip('📎 アップロード制限', '許可されるファイル形式・最大サイズは管理者の設定により異なります。管理者にご確認ください。'),

    // 7. 送信前確認
    h1('7. 送信前の確認'),
    p('送信ボタンをクリックすると、入力内容の確認画面が表示される場合があります。'),
    blank(),
    numbered('確認画面で入力内容を見直す'),
    numbered('修正が必要な場合は「戻る」をクリックして修正する'),
    numbered('内容が正しければ「送信」ボタンをクリックする'),
    blank(),
    tip('⚠️ 重要', '送信後は内容を変更できません。送信前に必ず内容を確認してください。'),

    // 8. 送信完了
    h1('8. 送信完了'),
    p('送信が完了すると、完了メッセージが表示されます。管理者によっては、登録したメールアドレスへ確認メールが届く場合があります。'),
    blank(),
    h2('8.1 完了後の操作'),
    bullet('「印刷」ボタンがある場合は、入力内容をPDFや紙に印刷できます'),
    bullet('「別のフォームを入力」ボタンがある場合は、同じフォームを再度入力できます'),
    bullet('ブラウザを閉じるか、ログアウトしてください'),

    // 9. よくある質問
    h1('9. よくある質問（FAQ）'),
    h2('Q. 入力中に画面が固まった場合は？'),
    p('ブラウザを再読み込みしてください。ただし未送信の入力内容は失われる場合があります。ブラウザによっては、一時的に入力内容が保存（下書き）されています。'),
    blank(),
    h2('Q. 「必須項目が未入力です」と表示されて送信できない'),
    p('赤いエラーメッセージが表示されている項目を確認し、すべての必須項目（*マーク）を入力してください。'),
    blank(),
    h2('Q. ファイルをアップロードできない'),
    p('ファイルのサイズや形式が制限を超えている可能性があります。PDF・Wordファイルに変換するか、管理者に問い合わせてください。'),
    blank(),
    h2('Q. 送信後に内容を修正したい'),
    p('送信済みのデータの修正は通常できません。管理者に連絡してください。'),
    blank(),
    h2('Q. ログインできない'),
    p('パスワードを忘れた場合は管理者にリセットを依頼してください。ログイン失敗が5回続くと一定時間ロックがかかります（約15分後に自動解除）。'),

    // 10. お問い合わせ
    h1('10. お問い合わせ'),
    p('操作に関するご質問は、システム管理者にお問い合わせください。'),
  ];

  return new Document({
    styles: makeStyles(),
    numbering: makeNumbering(),
    sections: [{
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 1440, right: 1280, bottom: 1440, left: 1280 },
        },
      },
      footers: { default: makeFooter('FormSystem エンドユーザ向け操作説明書') },
      children,
    }],
  });
}

// ─── 管理者向け説明書 ────────────────────────────────────────────

function buildAdminManual() {
  const children = [
    // 表紙
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 2000, after: 400 },
      children: [new TextRun({ text: 'FormSystem', font: 'メイリオ', size: 56, bold: true, color: ACCENT })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [new TextRun({ text: '管理者向け操作説明書', font: 'メイリオ', size: 40, bold: true, color: DARK })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 80 },
      children: [new TextRun({ text: 'Ver 1.0　2026年6月', font: 'メイリオ', size: 24, color: '64748B' })],
    }),
    blank(), blank(),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: 'このマニュアルは管理者ロールを持つユーザ向けです', font: 'メイリオ', size: 22, color: '475569' })],
    }),

    // 目次
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      pageBreakBefore: true,
      children: [new TextRun({ text: '目次', font: 'メイリオ', size: 36, bold: true })],
    }),
    new TableOfContents('目次', { hyperlink: true, headingStyleRange: '1-3' }),

    // 1. ログインと認証
    h1('1. ログインと認証'),
    h2('1.1 ログイン手順'),
    numbered('管理画面URL（例：https://example.com/login）をブラウザで開く'),
    numbered('ユーザIDとパスワードを入力して「ログイン」をクリック'),
    numbered('ログイン成功後、ダッシュボードへ遷移する'),
    blank(),
    h2('1.2 二要素認証（MFA）'),
    p('管理者がMFAを有効化している場合、ログイン後にワンタイムパスワード（TOTP）の入力が求められます。'),
    numbered('認証アプリ（Google Authenticator等）をスマートフォンにインストール'),
    numbered('設定 > MFA設定 からQRコードをスキャンして登録'),
    numbered('以降のログイン時にアプリ表示の6桁コードを入力する'),
    blank(),
    h2('1.3 ログイン失敗とロックアウト'),
    p('パスワードを5回連続で間違えるとアカウントが約15分間ロックされます。ロック解除は「ユーザ管理」画面でも可能です。'),
    blank(),
    tip('🔒 セキュリティポリシー', 'パスワードポリシーは「設定 > パスワードポリシー」で設定できます。最小長・大文字・数字・記号要件を指定可能です。'),

    // 2. ダッシュボード
    h1('2. ダッシュボード'),
    p('ログイン後最初に表示される画面です。システム全体の状況を一覧で把握できます。'),
    blank(),
    h2('2.1 表示内容'),
    bullet('フォーム総数・有効フォーム数'),
    bullet('本日・今週の送信件数'),
    bullet('未承認データの件数'),
    bullet('最近の活動ログ'),
    blank(),
    h2('2.2 サイドバーナビゲーション'),
    p('画面左のサイドバーから各機能に移動します。'),
    blank(),
    table2col(
      ['グループ', '含まれる機能'],
      [
        ['メイン', 'ダッシュボード、フォーム管理、チーム管理'],
        ['データ', 'テーブル管理、データ管理（SQL・変換・計算式・判定条件）'],
        ['システム', 'ユーザ管理、監視管理、法令対応、システム設定'],
      ]
    ),

    // 3. フォーム管理
    h1('3. フォーム管理'),
    h2('3.1 フォーム一覧'),
    p('フォームの作成・編集・公開停止・削除を行います。'),
    blank(),
    bullet('検索バーでフォームタイトル・カテゴリを絞り込めます'),
    bullet('ステータス（下書き/公開中/停止）でフィルタリングできます'),
    bullet('「+ 新規フォーム」ボタンで新しいフォームを作成します'),
    blank(),
    h2('3.2 フォームビルダー（新規作成・編集）'),
    p('ドラッグ＆ドロップでフォームの入力項目を設計します。'),
    blank(),
    h3('3.2.1 フィールドの追加'),
    numbered('左パネルのフィールド一覧から追加したい種類を選ぶ'),
    numbered('キャンバス（中央）にドラッグ＆ドロップする'),
    numbered('配置したフィールドをクリックして右パネルで設定する'),
    bullet('左パネルの各コントロールにマウスを載せると、用途の説明がツールチップで表示されます'),
    blank(),
    h3('3.2.2 利用可能なフィールド種別'),
    table2col(
      ['フィールド種別', '説明'],
      [
        ['テキスト（一行）', '短いテキスト入力。最小・最大文字数、正規表現バリデーション設定可'],
        ['テキストエリア（複数行）', '長文入力。最大文字数設定可'],
        ['数値', '数値のみ入力可能。最小・最大値設定可'],
        ['日付', '日付ピッカーを表示。過去・未来制限設定可'],
        ['ドロップダウン', '選択肢から1つ選択。選択肢は自由に追加可'],
        ['ラジオボタン', '選択肢から1つ選択（横並び表示）'],
        ['チェックボックス', '複数選択可能な選択肢'],
        ['ファイルアップロード', '書類・画像の添付。許可拡張子・最大サイズ設定可'],
        ['画像表示', 'フォーム内に説明画像を埋め込む'],
        ['署名', 'マウス・タッチによる手書きサイン入力'],
        ['住所', '郵便番号から住所自動補完（郵便番号API連携）'],
        ['評価', '5段階評価ボタン'],
        ['リアクション', '絵文字リアクション選択'],
        ['地図（座標/住所）', '地図クリックで座標・住所入力'],
        ['計算フィールド', '他フィールドの値を使った計算結果を自動表示'],
        ['データグリッド', '表形式で複数行入力（Excel風）'],
        ['繰り返しグループ', '複数項目のまとまりを動的に追加できるグループ入力（詳細は3.2.3）'],
        ['マトリックス', '行×列の選択入力'],
        ['ランキング', '順位付けドラッグ選択'],
        ['スライダー', 'バースライダーで数値選択'],
        ['オートコンプリート', 'キーワード補完付きテキスト入力'],
        ['都道府県選択', '日本の都道府県ドロップダウン'],
        ['判定条件（バッジ）', 'フィールド値に応じた判定ラベルを表示'],
        ['GDPRデータ同意', 'GDPR/プライバシーポリシー同意チェック'],
        ['テキストラベル', '説明文・見出しをフォーム内に配置'],
        ['区切り線', 'セクション区切り線'],
        ['タブ', '複数ページをタブで切替'],
        ['URLボタン', 'URLへのリンクボタン'],
        ['メールボタン', 'メール送信ボタン'],
        ['画面表示ボタン', '押下時に指定した別フォームをモーダル/モーダレスで起動するボタン（詳細は3.2.4）'],
        ['音声入力', 'マイクからの音声認識入力'],
        ['バーコード表示', 'フィールド値のQRコード・バーコード表示'],
        ['カウンター', '集計値・リアルタイムカウント表示'],
        ['天気', '現在の天気情報を自動取得して表示'],
      ],
      [3200, 5760]
    ),
    blank(),
    h3('3.2.3 繰り返しグループの詳細設定'),
    p('複数項目のまとまり（例: 品名・数量）を、入力者がボタン操作で何回でも積み増しできるフィールドです。'),
    table2col(
      ['設定項目', '説明'],
      [
        ['グループ内の項目', 'テキスト・数値・日付・選択・ラジオ・チェック・評価・スライダー等、入力・選択系の項目を自由に組み合わせ可能。表示専用・レイアウト・入れ子（グループの中に別のグループ）は追加できません'],
        ['確定ボタンの種別', '「追加」「保存」「セット」の3種類から選択'],
        ['　追加', '空のブロックを追加し、その場でインライン編集する従来方式'],
        ['　保存', '入力用の1行を入力後「保存」ボタンで確定するたびに、即座にサーバーへ保存される方式。確定した内容は別データとしてデータベースに登録される'],
        ['　セット', '入力用の1行を「セット」ボタンで一覧に追加する方式。実際のデータベース保存はフォーム全体の送信時に他の確定済みブロックとまとめて一括で行われる'],
        ['最小・最大ブロック数', '追加できるブロック数の下限・上限'],
        ['表示レイアウト', 'チャット風（吹き出し状に縦積み）または通常（縦積み）'],
      ]
    ),
    bullet('保存・セット方式では、入力欄が空のままでは確定できません（確定ボタンが無効になります）'),
    bullet('保存・セット方式で一度確定したブロックは、内容を削除できません（誤入力の防止のため）'),
    bullet('左パネルのサブパレットには、そのグループに追加できるコントロールのみが表示されます'),
    blank(),
    h3('3.2.4 画面表示ボタン'),
    p('押下すると、あらかじめ指定した別フォームを起動するボタンです。回答画面から関連フォームを呼び出す用途に使います。'),
    table2col(
      ['設定項目', '説明'],
      [
        ['起動するフォーム', 'ボタン押下時に開くフォームを選択'],
        ['ボタンテキスト', 'ボタンに表示する文字列'],
        ['表示方法：モーダル', '画面内に別フォームをオーバーレイ（ポップアップ枠）で表示。閉じるボタンまたは枠外クリックで閉じる'],
        ['表示方法：モーダレス', '別ウィンドウとしてフォームを開く。元の画面を操作したまま同時に利用できる'],
        ['ボタン色', 'ボタンの背景色'],
      ]
    ),
    blank(),
    h3('3.2.5 フィールド設定（共通）'),
    table2col(
      ['設定項目', '説明'],
      [
        ['ラベル', 'フォームに表示される項目名'],
        ['フィールド名', '内部識別名（英数字・アンダースコア）'],
        ['必須', 'オンにすると空欄で送信不可'],
        ['プレースホルダ', '入力欄に薄く表示されるヒントテキスト'],
        ['初期値', '最初から入力されている値'],
        ['説明文', 'フィールド下に表示される補足説明'],
        ['表示条件', '他フィールドの値に応じて表示・非表示を切替'],
        ['ロール別表示', 'ロールによって閲覧・編集可能なフィールドを制限'],
        ['表示フォーマット', '数値・日付の表示形式（¥記号、コンマ区切り等）'],
      ]
    ),
    blank(),
    h2('3.3 ステッパー設定（ウィザード形式）'),
    p('フォームをステップに分割してウィザード形式で表示できます。'),
    numbered('フォーム設定の「ステップ設定」タブを開く'),
    numbered('「ステップを追加」でステップを作成する'),
    numbered('各フィールドを目的のステップにドラッグする'),
    blank(),
    h2('3.4 フォームの公開設定'),
    table2col(
      ['設定項目', '説明'],
      [
        ['公開URL', '入力者がアクセスするURL。フォームID固定'],
        ['ステータス', '下書き・公開中・停止・非推奨'],
        ['公開期間', '開始日時・終了日時で自動公開・停止'],
        ['パスワード保護', 'フォームにパスワードを設定する'],
        ['IP制限', 'アクセス可能なIPアドレスを制限する'],
        ['埋め込みコード', 'iframeタグを生成して他サイトに埋め込む'],
        ['最大送信件数', '上限件数到達で自動停止'],
        ['カテゴリ', 'フォームを分類するカテゴリを設定'],
      ]
    ),
    blank(),
    h2('3.5 プレビュー'),
    p('「プレビュー」ボタンで入力者が見るフォームを確認できます。プレビュー中はデータは保存されません。'),
    blank(),
    h2('3.6 フォームのバージョン管理'),
    p('公開済みフォームの変更履歴を管理します。'),
    bullet('「バージョン」ページで変更差分を確認できます'),
    bullet('「差分確認」で2バージョン間の変更を視覚的に比較できます'),
    bullet('旧バージョンにロールバックすることも可能です'),

    // 4. データ（回答）管理
    h1('4. データ（回答）管理'),
    h2('4.1 データ一覧'),
    p('フォームに届いた回答の一覧を表示します。フォームを選択して回答を確認します。'),
    blank(),
    h2('4.2 フィルタリングと検索'),
    bullet('ステータス（送信済み・承認済み・却下・承認待ち）で絞り込み'),
    bullet('日付範囲で絞り込み'),
    bullet('フリーワード検索'),
    bullet('タグで絞り込み'),
    blank(),
    h2('4.3 データ詳細'),
    p('一覧の「詳細」をクリックすると、回答内容の全項目を確認できます。'),
    bullet('コメント・メモを追加して担当者間で情報共有できます'),
    bullet('ステータスを変更できます（承認・却下等）'),
    bullet('「PDF印刷」ボタンで回答用紙を印刷できます'),
    blank(),
    h2('4.4 一括操作'),
    p('データ一覧でチェックボックスを選択して一括操作が可能です。'),
    bullet('一括ステータス変更'),
    bullet('一括タグ付け'),
    bullet('選択データのCSV/Excelエクスポート'),
    bullet('添付ファイル一括ZIPダウンロード'),
    blank(),
    h2('4.5 CSVエクスポート'),
    numbered('データ一覧でエクスポートするデータを選択（または全件）'),
    numbered('「エクスポート」ボタンをクリック'),
    numbered('出力フィールドを選択してダウンロード'),
    blank(),
    tip('🔒 個人情報マスキング', 'エクスポート時に管理者設定の個人情報フィールドを自動マスキングできます。'),
    blank(),
    h2('4.6 承認ワークフロー'),
    p('フォームに承認設定をした場合、送信データは「承認待ち」ステータスになります。'),
    bullet('「承認」ページ、またはデータ詳細から承認・却下が可能です'),
    bullet('承認・却下時に送信者へ自動メール通知ができます'),
    bullet('差し戻しコメントを付けて再入力を促すことができます'),

    // 5. チーム管理とワークスペース
    h1('5. チーム管理とワークスペース'),
    h2('5.1 チーム管理'),
    p('ユーザをチームにまとめて管理できます。'),
    numbered('「チーム管理」→「+ 新規チーム」でチームを作成'),
    numbered('チーム名・説明を入力して「作成」'),
    numbered('チームをクリックしてメンバーを追加する'),
    blank(),
    h2('5.2 ワークスペース'),
    p('複数のフォームをプロジェクト単位でまとめるワークスペース機能です。「チーム管理」ページのリンクからアクセスします。'),
    bullet('ワークスペースにフォームをアサインして一覧管理'),
    bullet('ワークスペース単位でレポートを生成'),

    // 6. ユーザ管理
    h1('6. ユーザ管理'),
    h2('6.1 ユーザ一覧'),
    p('システムにログインできるユーザを管理します。'),
    blank(),
    h2('6.2 ユーザの追加'),
    numbered('「+ ユーザ追加」ボタンをクリック'),
    numbered('ユーザ名・メールアドレス・パスワード・ロールを入力'),
    numbered('「作成」をクリック'),
    blank(),
    h2('6.3 ロール'),
    table2col(
      ['ロール', '権限'],
      [
        ['admin（管理者）', 'すべての機能を利用可能。ユーザ管理・設定変更も可'],
        ['入力者（input）', 'フォームへの入力のみ可能。管理画面にはアクセスできない'],
        ['カスタムロール', '管理者が「ロール管理」で権限を細かく設定したロール'],
      ]
    ),
    blank(),
    h2('6.4 パスワードリセット'),
    p('ユーザ一覧から対象ユーザを選択し「パスワードリセット」をクリックして新しいパスワードを設定します。'),
    blank(),
    h2('6.5 セッション管理'),
    p('「セッション管理」でログイン中のセッションを一覧表示できます。不審なセッションを強制ログアウトできます。'),

    // 7. 通知設定
    h1('7. 通知設定'),
    h2('7.1 メール通知'),
    p('フォーム送信時に管理者・回答者へ自動でメールを送信できます。'),
    blank(),
    h3('7.1.1 設定項目'),
    table2col(
      ['設定項目', '説明'],
      [
        ['送信先メールアドレス', '管理者への通知先。複数指定可（カンマ区切り）'],
        ['件名テンプレート', '差し込みタグ{{form_title}}等を使用可'],
        ['本文テンプレート', '回答内容を{{field.フィールド名}}で差し込み可'],
        ['回答者への返信', '回答者のメールフィールドを指定して確認メール送信'],
        ['条件付き送信', 'フィールドの値が条件を満たす場合のみ送信'],
      ]
    ),
    blank(),
    h2('7.2 Slack通知'),
    p('送信時にSlackチャンネルへ通知できます。'),
    numbered('SlackワークスペースでIncoming Webhook URLを発行する'),
    numbered('通知設定のSlack欄にURLを貼り付ける'),
    numbered('「テスト送信」でSlackへの通知を確認する'),
    blank(),
    h2('7.3 自動送信設定'),
    p('「設定 > 自動化・送信設定」でスケジュール送信やトリガー自動送信を設定できます。'),

    // 8. データ管理（SQLクエリ・変換・計算式・判定条件）
    h1('8. データ管理'),
    p('サイドバーの「データ管理」からSQL・変換・計算式・判定条件の各機能にアクセスできます。'),
    blank(),
    h2('8.1 テーブル管理'),
    p('フォームの回答データを格納するカスタムテーブルを管理します。データグリッドフィールドのデータソースとして利用できます。'),
    blank(),
    h2('8.2 SQLクエリ管理'),
    p('カスタムSQLクエリを作成・保存・実行できます。データの集計や複雑な抽出に利用します。'),
    bullet('SELECT文のみ実行可（データ変更は不可）'),
    bullet('保存したクエリはデータグリッドのデータソースとして指定可能'),
    blank(),
    h2('8.3 変換管理'),
    p('入力値を別の表示値に変換するルールを管理します。例：コード「01」→「東京都」。'),
    bullet('変換マスタをExcelから一括インポートできます'),
    bullet('フォームビルダーのフィールド設定で変換名を指定して適用します'),
    blank(),
    h2('8.4 計算式管理'),
    p('フォーム内で使い回せる計算式ライブラリを管理します。'),
    bullet('JavaScript式で計算ロジックを定義します'),
    bullet('{{値}} や values["フィールド名"] で他フィールド値を参照できます'),
    bullet('「テスト実行」でリアルタイムに計算結果を確認できます'),
    blank(),
    h2('8.5 判定条件管理'),
    p('複数の条件を組み合わせてフィールド値を判定するルールセットを管理します。'),
    bullet('条件：指定値と一致する・範囲内・正規表現一致 等'),
    bullet('判定結果はバッジとしてフォーム内に表示できます'),

    // 9. 監視管理
    h1('9. 監視管理'),
    p('サイドバーの「監視管理」からシステム監視の各機能にアクセスできます。'),
    blank(),
    h2('9.1 監査ログ'),
    p('管理者・ユーザの操作履歴をすべて記録します。'),
    bullet('操作日時・操作者・操作内容・対象データを一覧確認'),
    bullet('日付範囲・操作者・操作種別でフィルタリング可能'),
    blank(),
    h2('9.2 リアルタイム監視'),
    p('現在のシステム状態をリアルタイムで確認します。'),
    bullet('アクティブセッション数・リクエスト数'),
    bullet('CPU・メモリ使用率'),
    bullet('セキュリティアラートへのリンク'),
    blank(),
    h2('9.3 使用状況'),
    p('システムのリソース使用量・利用統計を表示します。'),
    blank(),
    h2('9.4 ヘルスチェック'),
    p('DBコネクション・メールサーバー・各サービスコンポーネントの健全性を確認します。'),
    bullet('「システム設定」からもアクセスでき、画面上部の戻るリンクはシステム設定に戻ります'),
    blank(),
    h2('9.5 エラー監視'),
    p('Sentry連携によるエラー監視設定を行います。アプリケーションエラーの自動検知・通知ができます。'),
    blank(),
    h2('9.6 ログ集約'),
    p('ELK Stack（Elasticsearch/Logstash/Kibana）との連携設定を行います。'),
    blank(),
    h2('9.7 Web Vitals'),
    p('Core Web Vitalsなどフロントエンドの性能指標を確認します。'),

    // 10. システム設定
    h1('10. システム設定'),
    h2('10.1 設定画面の構成'),
    table2col(
      ['設定項目', '内容'],
      [
        ['レート制限', 'APIリクエスト・フォーム送信の秒間上限を設定'],
        ['MFA設定', '二要素認証の有効化・QRコード発行'],
        ['パスワードポリシー', '最小文字数・複雑度要件・有効期限を設定'],
        ['DBツール', 'データベースのメンテナンス操作'],
        ['マイグレーション', 'DBスキーマ更新の実行・ロールバック'],
        ['スケジュールエクスポート', '定期的なデータエクスポートの設定'],
        ['CSP違反ログ', 'Content Security Policy違反レポート確認'],
        ['自動化・送信設定', 'スケジュール送信・イベントトリガー設定'],
        ['OAuth2プロバイダー', 'Google等のSSOプロバイダー設定（ログイン中ユーザーごとに保存。実ログイン連携は未実装）'],
        ['ヘルスチェック', 'DB・メール等コンポーネントの健全性を確認'],
        ['データアーカイブ', '古いデータのアーカイブ・削除設定'],
        ['通知設定', 'システム全体の通知設定（Slack・メール）'],
      ]
    ),
    blank(),
    h2('10.2 バックアップ'),
    p('「バックアップ」ページからDBのスナップショットをダウンロードできます。'),
    bullet('手動バックアップ：今すぐバックアップを取得'),
    bullet('スケジュールバックアップ：定期自動バックアップ（設定 > スケジュールジョブ）'),
    blank(),
    h2('10.3 APIキー管理'),
    p('外部システムとのAPI連携に使用するAPIキーを発行・管理します。'),

    // 11. 法令対応
    h1('11. 法令対応'),
    p('サイドバーの「法令対応」から各種コンプライアンス機能にアクセスします。'),
    blank(),
    table2col(
      ['機能', '説明'],
      [
        ['法令対応チェックリスト', '個人情報保護法・GDPR等の対応状況を10項目でチェック'],
        ['GDPRデータ削除', '削除リクエストに基づく個人データの完全消去'],
        ['プライバシーポリシー同意ログ', 'いつ誰がPPに同意したかの記録を管理'],
        ['利用規約管理', '規約の版数管理と同意状況の記録'],
        ['SLAダッシュボード', 'サービスレベル指標の可視化'],
        ['コンプライアンスレポート', '法令対応状況のレポート生成'],
        ['CO2レポート', '環境負荷（CO2排出量）の試算レポート'],
        ['監査レポート', '監査証跡の一覧出力'],
        ['トレーニング修了証', 'セキュリティ研修の修了証発行管理'],
      ]
    ),

    // 12. カテゴリ管理
    h1('12. カテゴリ管理'),
    p('フォームをカテゴリで分類します。カテゴリごとに色を設定できます。'),
    numbered('「カテゴリ管理」→「+ 新規カテゴリ」をクリック'),
    numbered('カテゴリ名・色を設定して保存'),
    numbered('フォームビルダーでカテゴリを選択する'),
    blank(),

    // 13. セキュリティ
    h1('13. セキュリティ機能'),
    h2('13.1 フォームレベルのアクセス制御'),
    bullet('パスワード保護：フォームアクセスにパスワードを要求'),
    bullet('IP制限：特定IPからのアクセスのみ許可'),
    bullet('ログイン必須：ログイン済みユーザのみ入力可能'),
    blank(),
    h2('13.2 管理者IPホワイトリスト'),
    p('「設定 > レート制限」で管理者ログインを特定IPからのみ許可できます。'),
    blank(),
    h2('13.3 セキュリティアラート'),
    p('「監視管理 > リアルタイム監視」からセキュリティアラートを確認できます。'),
    bullet('SQL インジェクション・XSS 検出アラート'),
    bullet('異常なアクセスパターンの検知'),
    blank(),
    h2('13.4 CSRF対策・二重送信防止'),
    p('フォームにはCSRFトークンと冪等キーが自動付与され、二重送信を防止します。管理者の設定は不要です。'),

    // 14. アナリティクス
    h1('14. フォームアナリティクス'),
    p('フォームごとに回答データの分析ができます。フォーム一覧から対象フォームを開き「アナリティクス」タブを選択します。'),
    blank(),
    table2col(
      ['機能', '説明'],
      [
        ['基本統計', '件数・日時分布・フィールド別集計'],
        ['クロス集計', '2つのフィールドの掛け合わせ集計'],
        ['コホート分析', '期間別の送信傾向分析'],
        ['クラスタリング', '回答パターンのグルーピング分析'],
        ['ランキング', 'フィールド値の順位表示'],
        ['高度な分析', '統計・相関分析'],
        ['コスト見積', '処理コストの試算'],
      ]
    ),

    // 15. よくある質問
    h1('15. よくある質問（管理者向け）'),
    h2('Q. フォームを削除したら回答データも消えますか？'),
    p('フォームを「停止」にしても回答データは保持されます。「非推奨」にすることで入力不可にしつつデータを残せます。完全削除は「削除」操作が必要で、その場合は回答データも削除されます。'),
    blank(),
    h2('Q. 通知メールが届かない場合は？'),
    p('「設定」のSMTP設定を確認してください。「テスト送信」でメールが届かない場合はSMTPサーバーの設定・ファイアウォールを確認してください。'),
    blank(),
    h2('Q. ユーザのパスワードを確認できますか？'),
    p('パスワードはArgon2idでハッシュ化されており、管理者もパスワードそのものを確認することはできません。リセットは可能です。'),
    blank(),
    h2('Q. フォームのURLは変更できますか？'),
    p('フォームのURLはフォームIDに基づいており、変更できません。別フォームとして新規作成し旧フォームを停止してください。'),
    blank(),
    h2('Q. CSVエクスポートの文字化けを防ぐには？'),
    p('エクスポートファイルはUTF-8 BOM付きで出力されます。Excelで開く際は「データ > テキストファイルのインポート」でUTF-8を指定してください。'),
  ];

  return new Document({
    styles: makeStyles(),
    numbering: makeNumbering(),
    sections: [{
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 1440, right: 1280, bottom: 1440, left: 1280 },
        },
      },
      footers: { default: makeFooter('FormSystem 管理者向け操作説明書') },
      children,
    }],
  });
}

// ─── 生成実行 ────────────────────────────────────────────────────

const outDir = path.resolve(__dirname, '..', '操作説明書');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

(async () => {
  console.log('Generating エンドユーザ向け操作説明書.docx ...');
  const userDoc = buildUserManual();
  const userBuf = await Packer.toBuffer(userDoc);
  fs.writeFileSync(path.join(outDir, 'エンドユーザ向け操作説明書.docx'), userBuf);
  console.log('  -> Done');

  console.log('Generating 管理者向け操作説明書.docx ...');
  const adminDoc = buildAdminManual();
  const adminBuf = await Packer.toBuffer(adminDoc);
  fs.writeFileSync(path.join(outDir, '管理者向け操作説明書.docx'), adminBuf);
  console.log('  -> Done');

  console.log('All manuals generated.');
})();
