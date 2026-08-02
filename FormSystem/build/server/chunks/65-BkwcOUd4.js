import { r as redirect } from './index-4sqywP0I.js';
import { d as db, f as formDefinitions } from './index-CiCsy5kU.js';
import './utils-BAX50FA_.js';
import 'better-sqlite3';
import 'drizzle-orm/better-sqlite3';
import 'drizzle-orm/better-sqlite3/migrator';
import 'node:fs';
import 'node:path';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm';

const MEDICAL_TEMPLATES = [
  {
    id: "medical-questionnaire",
    name: "問診票",
    description: "一般的な医療問診票テンプレート",
    category: "医療",
    definition: {
      fields: [
        { name: "name", label: "氏名", type: "text", required: true, order: 1 },
        { name: "birth_date", label: "生年月日", type: "date", required: true, order: 2 },
        { name: "gender", label: "性別", type: "radio", options: ["男性", "女性", "その他"], required: true, order: 3 },
        { name: "phone", label: "電話番号", type: "phone", required: true, order: 4 },
        { name: "address", label: "住所", type: "textarea", required: false, order: 5 },
        { name: "chief_complaint", label: "主訴（気になる症状）", type: "textarea", required: true, order: 6 },
        { name: "symptom_onset", label: "症状の開始時期", type: "date", required: false, order: 7 },
        { name: "current_medications", label: "現在服用中のお薬", type: "textarea", required: false, order: 8 },
        { name: "allergies", label: "アレルギー（薬・食物など）", type: "textarea", required: false, order: 9 },
        { name: "past_medical_history", label: "既往歴（過去の病気・手術）", type: "textarea", required: false, order: 10 },
        { name: "family_history", label: "家族歴", type: "textarea", required: false, order: 11 },
        { name: "smoking", label: "喫煙歴", type: "radio", options: ["なし", "過去にあり", "現在あり"], required: false, order: 12 },
        { name: "alcohol", label: "飲酒習慣", type: "radio", options: ["なし", "機会飲酒", "毎日飲む"], required: false, order: 13 },
        { name: "consent", label: "問診票の内容に相違ないことを確認しました", type: "checkbox", options: ["同意する"], required: true, order: 14 }
      ]
    }
  },
  {
    id: "consent-form",
    name: "同意書",
    description: "医療処置・治療に関する同意書テンプレート",
    category: "医療",
    definition: {
      fields: [
        { name: "patient_name", label: "患者氏名", type: "text", required: true, order: 1 },
        { name: "procedure_name", label: "処置・治療の名称", type: "text", required: true, order: 2 },
        { name: "explanation_label", label: "説明内容", type: "label", text: "担当医師より以下の内容について説明を受けました。", required: false, order: 3 },
        { name: "risks_understood", label: "リスクと副作用について説明を受け、理解しました", type: "checkbox", options: ["同意する"], required: true, order: 4 },
        { name: "alternatives_understood", label: "代替治療法についての説明を受けました", type: "checkbox", options: ["同意する"], required: true, order: 5 },
        { name: "questions_answered", label: "質問に対して十分な回答を得ました", type: "checkbox", options: ["同意する"], required: true, order: 6 },
        { name: "consent_given", label: "上記の説明に同意し、処置・治療に同意します", type: "checkbox", options: ["同意する"], required: true, order: 7 },
        { name: "signature_date", label: "署名日", type: "date", required: true, order: 8 }
      ]
    }
  },
  {
    id: "vaccination-record",
    name: "予防接種記録",
    description: "予防接種の記録・確認フォーム",
    category: "医療",
    definition: {
      fields: [
        { name: "name", label: "氏名", type: "text", required: true, order: 1 },
        { name: "birth_date", label: "生年月日", type: "date", required: true, order: 2 },
        { name: "vaccine_name", label: "ワクチン名", type: "select", options: ["新型コロナウイルス", "インフルエンザ", "肺炎球菌", "帯状疱疹", "その他"], required: true, order: 3 },
        { name: "vaccination_date", label: "接種日", type: "date", required: true, order: 4 },
        { name: "lot_number", label: "ロット番号", type: "text", required: false, order: 5 },
        { name: "site", label: "接種部位", type: "radio", options: ["左上腕", "右上腕", "その他"], required: true, order: 6 },
        { name: "side_effects", label: "副反応の有無", type: "radio", options: ["なし", "軽微", "中程度", "重篤"], required: true, order: 7 },
        { name: "side_effect_detail", label: "副反応の詳細", type: "textarea", required: false, order: 8 },
        { name: "next_appointment", label: "次回接種予定日", type: "date", required: false, order: 9 }
      ]
    }
  },
  {
    id: "medication-record",
    name: "投薬記録",
    description: "患者の投薬内容・服薬状況を記録するフォーム",
    category: "医療",
    definition: {
      fields: [
        { name: "patient_name", label: "患者氏名", type: "text", required: true, order: 1 },
        { name: "patient_id", label: "患者ID", type: "text", required: false, order: 2 },
        { name: "drug_name", label: "薬品名", type: "text", required: true, order: 3 },
        { name: "dosage", label: "用量", type: "text", required: true, order: 4 },
        { name: "frequency", label: "服薬頻度", type: "select", options: ["1日1回", "1日2回", "1日3回", "食前", "食後", "就寝前", "その他"], required: true, order: 5 },
        { name: "start_date", label: "投薬開始日", type: "date", required: true, order: 6 },
        { name: "end_date", label: "投薬終了予定日", type: "date", required: false, order: 7 },
        { name: "administered_by", label: "投薬担当者", type: "text", required: true, order: 8 },
        { name: "side_effects", label: "副作用・特記事項", type: "textarea", required: false, order: 9 },
        { name: "compliance", label: "服薬コンプライアンス", type: "radio", options: ["良好", "一部未服薬", "未服薬"], required: true, order: 10 }
      ]
    }
  },
  {
    id: "health-checkup",
    name: "健康診断票",
    description: "定期健康診断の問診・計測結果記録フォーム",
    category: "医療",
    definition: {
      fields: [
        { name: "name", label: "氏名", type: "text", required: true, order: 1 },
        { name: "birth_date", label: "生年月日", type: "date", required: true, order: 2 },
        { name: "department", label: "所属部署", type: "text", required: false, order: 3 },
        { name: "height", label: "身長（cm）", type: "number", required: true, order: 4 },
        { name: "weight", label: "体重（kg）", type: "number", required: true, order: 5 },
        { name: "blood_pressure_sys", label: "収縮期血圧（mmHg）", type: "number", required: false, order: 6 },
        { name: "blood_pressure_dia", label: "拡張期血圧（mmHg）", type: "number", required: false, order: 7 },
        { name: "vision_l", label: "視力（左）", type: "text", required: false, order: 8 },
        { name: "vision_r", label: "視力（右）", type: "text", required: false, order: 9 },
        { name: "smoking", label: "喫煙", type: "radio", options: ["なし", "あり"], required: true, order: 10 },
        { name: "alcohol", label: "飲酒", type: "radio", options: ["なし", "週1〜2回", "週3〜5回", "毎日"], required: true, order: 11 },
        { name: "exercise", label: "運動習慣", type: "radio", options: ["なし", "週1〜2回", "週3回以上"], required: true, order: 12 },
        { name: "remarks", label: "所見・備考", type: "textarea", required: false, order: 13 }
      ]
    }
  },
  {
    id: "preop-checklist",
    name: "術前チェックリスト",
    description: "手術前の安全確認チェックリスト",
    category: "医療",
    definition: {
      fields: [
        { name: "patient_name", label: "患者氏名", type: "text", required: true, order: 1 },
        { name: "surgery_name", label: "手術名", type: "text", required: true, order: 2 },
        { name: "surgery_date", label: "手術予定日時", type: "date", required: true, order: 3 },
        { name: "id_confirmed", label: "患者ID確認済み", type: "checkbox", options: ["確認済み"], required: true, order: 4 },
        { name: "consent_signed", label: "手術同意書署名済み", type: "checkbox", options: ["確認済み"], required: true, order: 5 },
        { name: "allergy_checked", label: "アレルギー確認済み", type: "checkbox", options: ["確認済み"], required: true, order: 6 },
        { name: "fasting_confirmed", label: "絶食確認済み", type: "checkbox", options: ["確認済み"], required: true, order: 7 },
        { name: "implants", label: "体内金属・ペースメーカー", type: "radio", options: ["なし", "あり"], required: true, order: 8 },
        { name: "blood_type", label: "血液型", type: "select", options: ["A", "B", "O", "AB", "不明"], required: true, order: 9 },
        { name: "site_marked", label: "手術部位マーキング済み", type: "checkbox", options: ["完了"], required: false, order: 10 },
        { name: "checklist_by", label: "確認者", type: "text", required: true, order: 11 }
      ]
    }
  },
  {
    id: "discharge-summary",
    name: "退院サマリー",
    description: "患者退院時の経過・指導内容記録フォーム",
    category: "医療",
    definition: {
      fields: [
        { name: "patient_name", label: "患者氏名", type: "text", required: true, order: 1 },
        { name: "admission_date", label: "入院日", type: "date", required: true, order: 2 },
        { name: "discharge_date", label: "退院日", type: "date", required: true, order: 3 },
        { name: "diagnosis", label: "主診断名", type: "text", required: true, order: 4 },
        { name: "treatment_summary", label: "治療経過", type: "textarea", required: true, order: 5 },
        { name: "discharge_medications", label: "退院時処方", type: "textarea", required: false, order: 6 },
        { name: "follow_up_date", label: "次回外来予約日", type: "date", required: false, order: 7 },
        { name: "instructions", label: "退院後の生活指導", type: "textarea", required: false, order: 8 },
        { name: "discharge_condition", label: "退院時状態", type: "radio", options: ["軽快", "改善", "不変", "悪化"], required: true, order: 9 },
        { name: "physician", label: "担当医", type: "text", required: true, order: 10 }
      ]
    }
  },
  {
    id: "infection-check",
    name: "感染症チェック",
    description: "院内感染防止のための事前スクリーニングフォーム",
    category: "医療",
    definition: {
      fields: [
        { name: "name", label: "氏名", type: "text", required: true, order: 1 },
        { name: "visit_date", label: "来院日", type: "date", required: true, order: 2 },
        { name: "fever", label: "発熱（37.5℃以上）", type: "radio", options: ["なし", "あり"], required: true, order: 3 },
        { name: "cough", label: "咳・咽頭痛", type: "radio", options: ["なし", "あり"], required: true, order: 4 },
        { name: "smell_taste", label: "嗅覚・味覚異常", type: "radio", options: ["なし", "あり"], required: true, order: 5 },
        { name: "contact", label: "感染者との濃厚接触", type: "radio", options: ["なし", "あり"], required: true, order: 6 },
        { name: "travel", label: "直近2週間の海外渡航", type: "radio", options: ["なし", "あり"], required: true, order: 7 },
        { name: "vaccine_status", label: "ワクチン接種状況", type: "select", options: ["未接種", "1回接種", "2回接種", "3回以上"], required: false, order: 8 },
        { name: "temp", label: "体温（℃）", type: "number", required: true, order: 9 }
      ]
    }
  }
];
const EDUCATION_TEMPLATES = [
  {
    id: "edu-survey",
    name: "授業アンケート",
    description: "授業・講義に関する満足度アンケート",
    category: "教育",
    definition: {
      fields: [
        { name: "subject", label: "科目名", type: "text", required: true, order: 1 },
        { name: "instructor", label: "担当教員", type: "text", required: false, order: 2 },
        { name: "overall", label: "総合評価", type: "radio", options: ["5（非常に良い）", "4（良い）", "3（普通）", "2（悪い）", "1（非常に悪い）"], required: true, order: 3 },
        { name: "content", label: "内容のわかりやすさ", type: "radio", options: ["5", "4", "3", "2", "1"], required: true, order: 4 },
        { name: "pace", label: "授業のペース", type: "radio", options: ["速すぎる", "適切", "遅すぎる"], required: true, order: 5 },
        { name: "comment", label: "自由コメント", type: "textarea", required: false, order: 6 }
      ]
    }
  },
  {
    id: "edu-enrollment",
    name: "受講申込書",
    description: "講座・セミナーへの受講申込フォーム",
    category: "教育",
    definition: {
      fields: [
        { name: "name", label: "氏名", type: "text", required: true, order: 1 },
        { name: "email", label: "メールアドレス", type: "email_input", required: true, order: 2 },
        { name: "phone", label: "電話番号", type: "phone", required: false, order: 3 },
        { name: "affiliation", label: "所属（学校・学部・学年）", type: "text", required: true, order: 4 },
        { name: "course", label: "希望講座", type: "select", options: ["基礎コース", "応用コース", "上級コース"], required: true, order: 5 },
        { name: "motivation", label: "受講動機", type: "textarea", required: false, order: 6 },
        { name: "consent", label: "個人情報の取り扱いに同意します", type: "checkbox", options: ["同意する"], required: true, order: 7 }
      ]
    }
  }
];
const HR_TEMPLATES = [
  {
    id: "hr-recruitment",
    name: "採用応募フォーム",
    description: "求人への応募受付フォーム",
    category: "人事",
    definition: {
      fields: [
        { name: "name", label: "氏名", type: "text", required: true, order: 1 },
        { name: "email", label: "メールアドレス", type: "email_input", required: true, order: 2 },
        { name: "phone", label: "電話番号", type: "phone", required: true, order: 3 },
        { name: "position", label: "応募職種", type: "select", options: ["エンジニア", "デザイナー", "営業", "管理部門", "その他"], required: true, order: 4 },
        { name: "experience", label: "職務経験年数", type: "radio", options: ["なし（新卒）", "1〜3年", "3〜5年", "5〜10年", "10年以上"], required: true, order: 5 },
        { name: "education", label: "最終学歴", type: "select", options: ["高校卒", "専門学校卒", "短期大学卒", "大学卒", "大学院卒"], required: true, order: 6 },
        { name: "motivation", label: "志望動機", type: "textarea", required: true, order: 7 },
        { name: "pr", label: "自己PR", type: "textarea", required: false, order: 8 },
        { name: "available_date", label: "入社可能日", type: "date", required: false, order: 9 }
      ]
    }
  },
  {
    id: "hr-evaluation",
    name: "人事評価フォーム",
    description: "社員の定期評価入力フォーム",
    category: "人事",
    definition: {
      fields: [
        { name: "employee_name", label: "評価対象者氏名", type: "text", required: true, order: 1 },
        { name: "period", label: "評価期間", type: "text", required: true, order: 2 },
        { name: "goal_achievement", label: "目標達成度", type: "radio", options: ["S（120%以上）", "A（100%以上）", "B（80%以上）", "C（80%未満）"], required: true, order: 3 },
        { name: "teamwork", label: "チームワーク", type: "radio", options: ["5", "4", "3", "2", "1"], required: true, order: 4 },
        { name: "communication", label: "コミュニケーション", type: "radio", options: ["5", "4", "3", "2", "1"], required: true, order: 5 },
        { name: "initiative", label: "主体性・積極性", type: "radio", options: ["5", "4", "3", "2", "1"], required: true, order: 6 },
        { name: "strengths", label: "強み・評価点", type: "textarea", required: true, order: 7 },
        { name: "improvements", label: "改善点・課題", type: "textarea", required: false, order: 8 },
        { name: "next_goals", label: "次期目標", type: "textarea", required: false, order: 9 }
      ]
    }
  },
  {
    id: "hr-training",
    name: "研修申込フォーム",
    description: "社内研修・外部研修への参加申込",
    category: "人事",
    definition: {
      fields: [
        { name: "name", label: "氏名", type: "text", required: true, order: 1 },
        { name: "department", label: "部署", type: "text", required: true, order: 2 },
        { name: "training_name", label: "研修名", type: "text", required: true, order: 3 },
        { name: "training_date", label: "研修日程", type: "date", required: true, order: 4 },
        { name: "purpose", label: "受講目的", type: "textarea", required: true, order: 5 },
        { name: "manager_approval", label: "上司承認", type: "radio", options: ["承認済み", "未承認"], required: true, order: 6 }
      ]
    }
  }
];
const EVENT_TEMPLATES = [
  {
    id: "event-registration",
    name: "イベント参加申込",
    description: "セミナー・勉強会等の参加申込フォーム",
    category: "イベント",
    definition: {
      fields: [
        { name: "name", label: "氏名", type: "text", required: true, order: 1 },
        { name: "email", label: "メールアドレス", type: "email_input", required: true, order: 2 },
        { name: "company", label: "会社名・所属", type: "text", required: false, order: 3 },
        { name: "event_name", label: "参加イベント", type: "select", options: ["第1回", "第2回", "第3回"], required: true, order: 4 },
        { name: "attendance_type", label: "参加形態", type: "radio", options: ["会場参加", "オンライン参加"], required: true, order: 5 },
        { name: "dietary", label: "食事制限・アレルギー", type: "textarea", required: false, order: 6 },
        { name: "questions", label: "事前質問", type: "textarea", required: false, order: 7 },
        { name: "consent", label: "参加規約に同意します", type: "checkbox", options: ["同意する"], required: true, order: 8 }
      ]
    }
  },
  {
    id: "event-survey",
    name: "イベント後アンケート",
    description: "イベント終了後の参加者満足度調査",
    category: "イベント",
    definition: {
      fields: [
        { name: "event_name", label: "イベント名", type: "text", required: false, order: 1 },
        { name: "overall", label: "総合満足度", type: "radio", options: ["非常に満足", "満足", "普通", "不満", "非常に不満"], required: true, order: 2 },
        { name: "content", label: "コンテンツの満足度", type: "radio", options: ["5", "4", "3", "2", "1"], required: true, order: 3 },
        { name: "venue", label: "会場・環境", type: "radio", options: ["5", "4", "3", "2", "1"], required: false, order: 4 },
        { name: "recommend", label: "他者への推薦意向", type: "radio", options: ["強く勧める", "勧める", "勧めない"], required: true, order: 5 },
        { name: "good_points", label: "良かった点", type: "textarea", required: false, order: 6 },
        { name: "improvements", label: "改善してほしい点", type: "textarea", required: false, order: 7 }
      ]
    }
  }
];
const IT_TEMPLATES = [
  {
    id: "it-bug-report",
    name: "バグ報告フォーム",
    description: "システム不具合・バグの報告フォーム",
    category: "IT",
    definition: {
      fields: [
        { name: "reporter", label: "報告者", type: "text", required: true, order: 1 },
        { name: "system", label: "対象システム", type: "select", options: ["本番環境", "ステージング環境", "開発環境"], required: true, order: 2 },
        { name: "severity", label: "重要度", type: "radio", options: ["Critical（業務停止）", "High（重大な影響）", "Medium（部分的な影響）", "Low（軽微）"], required: true, order: 3 },
        { name: "title", label: "タイトル（不具合の概要）", type: "text", required: true, order: 4 },
        { name: "steps", label: "再現手順", type: "textarea", required: true, order: 5 },
        { name: "expected", label: "期待される動作", type: "textarea", required: true, order: 6 },
        { name: "actual", label: "実際の動作", type: "textarea", required: true, order: 7 },
        { name: "environment", label: "環境（OS・ブラウザ・バージョン）", type: "text", required: false, order: 8 },
        { name: "screenshot", label: "スクリーンショット（URLまたは説明）", type: "textarea", required: false, order: 9 }
      ]
    }
  },
  {
    id: "it-support",
    name: "技術サポート依頼",
    description: "IT部門への技術的なサポート依頼フォーム",
    category: "IT",
    definition: {
      fields: [
        { name: "name", label: "依頼者氏名", type: "text", required: true, order: 1 },
        { name: "department", label: "所属部署", type: "text", required: true, order: 2 },
        { name: "email", label: "メールアドレス", type: "email_input", required: true, order: 3 },
        { name: "phone", label: "内線番号", type: "text", required: false, order: 4 },
        { name: "category", label: "カテゴリ", type: "select", options: ["PC・ハードウェア", "ネットワーク", "ソフトウェア", "アカウント・権限", "その他"], required: true, order: 5 },
        { name: "urgency", label: "緊急度", type: "radio", options: ["緊急（業務が止まっている）", "高（今日中に対応が必要）", "中（数日以内）", "低（いつでも良い）"], required: true, order: 6 },
        { name: "description", label: "内容の詳細", type: "textarea", required: true, order: 7 },
        { name: "asset_number", label: "機器の資産番号（あれば）", type: "text", required: false, order: 8 }
      ]
    }
  }
];
const LEGAL_TEMPLATES = [
  {
    id: "legal-contract-checklist",
    name: "契約書チェックリスト",
    description: "契約書確認項目のチェックリストテンプレート",
    category: "法務",
    definition: {
      fields: [
        { name: "contract_title", label: "契約書名", type: "text", required: true, order: 1 },
        { name: "counterparty", label: "相手方", type: "text", required: true, order: 2 },
        { name: "contract_date", label: "契約日", type: "date", required: true, order: 3 },
        { name: "purpose_check", label: "目的・趣旨が明確か", type: "radio", options: ["はい", "いいえ", "要確認"], required: true, order: 4 },
        { name: "parties_check", label: "当事者の表示が正確か", type: "radio", options: ["はい", "いいえ", "要確認"], required: true, order: 5 },
        { name: "obligation_check", label: "権利義務が明確か", type: "radio", options: ["はい", "いいえ", "要確認"], required: true, order: 6 },
        { name: "period_check", label: "有効期間・解除条件が明記されているか", type: "radio", options: ["はい", "いいえ", "要確認"], required: true, order: 7 },
        { name: "penalty_check", label: "違約・損害賠償条項が適切か", type: "radio", options: ["はい", "いいえ", "要確認"], required: true, order: 8 },
        { name: "jurisdiction_check", label: "管轄裁判所・準拠法が明記されているか", type: "radio", options: ["はい", "いいえ", "不要"], required: true, order: 9 },
        { name: "reviewer", label: "確認者", type: "text", required: true, order: 10 },
        { name: "review_date", label: "確認日", type: "date", required: true, order: 11 },
        { name: "notes", label: "備考・懸念事項", type: "textarea", required: false, order: 12 }
      ]
    }
  },
  {
    id: "legal-consent-form",
    name: "法的同意書",
    description: "個人情報の利用や規約への同意を記録するフォーム",
    category: "法務",
    definition: {
      fields: [
        { name: "name", label: "氏名", type: "text", required: true, order: 1 },
        { name: "email", label: "メールアドレス", type: "email_input", required: true, order: 2 },
        { name: "consent_terms", label: "利用規約への同意", type: "checkbox", options: ["利用規約の内容を確認し、同意します"], required: true, order: 3 },
        { name: "consent_privacy", label: "個人情報取り扱いへの同意", type: "checkbox", options: ["個人情報保護方針を確認し、同意します"], required: true, order: 4 },
        { name: "consent_marketing", label: "マーケティング利用への同意（任意）", type: "checkbox", options: ["マーケティング目的での利用に同意します"], required: false, order: 5 },
        { name: "signature_date", label: "同意日", type: "date", required: true, order: 6 }
      ]
    }
  },
  {
    id: "legal-nda",
    name: "秘密保持同意確認",
    description: "秘密保持契約（NDA）の確認・締結フォーム",
    category: "法務",
    definition: {
      fields: [
        { name: "name", label: "氏名", type: "text", required: true, order: 1 },
        { name: "company", label: "会社名", type: "text", required: false, order: 2 },
        { name: "email", label: "メールアドレス", type: "email_input", required: true, order: 3 },
        { name: "nda_content", label: "NDA内容説明", type: "label", required: false, order: 4, text: "本NDAに基づき、開示された情報は厳密に秘密として扱い、第三者に開示しないことを同意します。" },
        { name: "nda_consent", label: "秘密保持契約への同意", type: "checkbox", options: ["上記NDA内容を理解し、同意します"], required: true, order: 5 },
        { name: "agreed_date", label: "同意日", type: "date", required: true, order: 6 }
      ]
    }
  }
];
const FINANCIAL_TEMPLATES = [
  {
    id: "finance-account-opening",
    name: "口座開設申込書",
    description: "銀行・証券口座の開設申込フォーム",
    category: "金融",
    definition: {
      fields: [
        { name: "name_kana", label: "氏名（カナ）", type: "text", required: true, order: 1 },
        { name: "name", label: "氏名（漢字）", type: "text", required: true, order: 2 },
        { name: "birth_date", label: "生年月日", type: "date", required: true, order: 3 },
        { name: "gender", label: "性別", type: "radio", options: ["男性", "女性"], required: true, order: 4 },
        { name: "nationality", label: "国籍", type: "text", required: true, order: 5 },
        { name: "zip", label: "郵便番号", type: "text", required: true, order: 6 },
        { name: "address", label: "住所", type: "textarea", required: true, order: 7 },
        { name: "phone", label: "電話番号", type: "phone", required: true, order: 8 },
        { name: "email", label: "メールアドレス", type: "email_input", required: true, order: 9 },
        { name: "occupation", label: "職業", type: "select", options: ["会社員", "自営業", "公務員", "学生", "専業主婦/主夫", "無職", "その他"], required: true, order: 10 },
        { name: "annual_income", label: "年収", type: "select", options: ["200万円未満", "200〜400万円", "400〜600万円", "600〜800万円", "800万円以上"], required: true, order: 11 },
        { name: "purpose", label: "口座開設目的", type: "checkbox", options: ["給与受取", "貯蓄", "投資", "決済・支払", "その他"], required: true, order: 12 },
        { name: "consent", label: "規約同意", type: "checkbox", options: ["利用規約・個人情報保護方針に同意します"], required: true, order: 13 }
      ]
    }
  },
  {
    id: "finance-loan-application",
    name: "ローン申込書",
    description: "個人ローン・住宅ローンの申込フォーム",
    category: "金融",
    definition: {
      fields: [
        { name: "name", label: "氏名", type: "text", required: true, order: 1 },
        { name: "birth_date", label: "生年月日", type: "date", required: true, order: 2 },
        { name: "phone", label: "電話番号", type: "phone", required: true, order: 3 },
        { name: "email", label: "メールアドレス", type: "email_input", required: true, order: 4 },
        { name: "loan_type", label: "ローン種別", type: "select", options: ["カードローン", "住宅ローン", "マイカーローン", "教育ローン", "その他"], required: true, order: 5 },
        { name: "loan_amount", label: "希望借入金額（万円）", type: "number", required: true, order: 6 },
        { name: "loan_period", label: "返済期間（年）", type: "number", required: true, order: 7 },
        { name: "repayment_type", label: "返済方法", type: "radio", options: ["元利均等返済", "元金均等返済", "ボーナス併用"], required: true, order: 8 },
        { name: "purpose", label: "資金使途", type: "textarea", required: true, order: 9 },
        { name: "employment", label: "雇用形態", type: "select", options: ["正社員", "契約社員", "パート・アルバイト", "自営業", "その他"], required: true, order: 10 },
        { name: "annual_income", label: "年収（万円）", type: "number", required: true, order: 11 },
        { name: "existing_loans", label: "他社借入金額（万円）", type: "number", required: true, order: 12 },
        { name: "consent", label: "申込同意", type: "checkbox", options: ["申込内容に偽りがないことを確認し、審査に同意します"], required: true, order: 13 }
      ]
    }
  },
  {
    id: "finance-kyc",
    name: "本人確認書類提出",
    description: "KYC（本人確認）書類アップロードフォーム",
    category: "金融",
    definition: {
      fields: [
        { name: "name", label: "氏名", type: "text", required: true, order: 1 },
        { name: "id_type", label: "本人確認書類の種類", type: "select", options: ["運転免許証", "マイナンバーカード", "パスポート", "在留カード"], required: true, order: 2 },
        { name: "id_front", label: "本人確認書類（表面）", type: "image_upload", required: true, order: 3 },
        { name: "id_back", label: "本人確認書類（裏面）", type: "image_upload", required: false, order: 4 },
        { name: "selfie", label: "本人写真（セルフィー）", type: "image_upload", required: false, order: 5 },
        { name: "consent", label: "個人情報の取り扱い同意", type: "checkbox", options: ["個人情報を本人確認目的のみに使用することに同意します"], required: true, order: 6 }
      ]
    }
  }
];
const STRIPE_TEMPLATES = [
  {
    id: "stripe-payment",
    name: "Stripe決済フォーム",
    description: "Stripe.js統合の決済フォームテンプレート（要Stripe.js組み込み）",
    category: "Stripe決済",
    definition: {
      fields: [
        { name: "customer_name", label: "お名前", type: "text", required: true, order: 1 },
        { name: "email", label: "メールアドレス", type: "email_input", required: true, order: 2 },
        { name: "phone", label: "電話番号", type: "phone", required: false, order: 3 },
        { name: "product", label: "購入商品", type: "select", options: ["商品A (¥1,000)", "商品B (¥3,000)", "商品C (¥5,000)"], required: true, order: 4 },
        { name: "quantity", label: "数量", type: "number", required: true, order: 5 },
        { name: "coupon_code", label: "クーポンコード（任意）", type: "text", required: false, order: 6 },
        { name: "billing_address", label: "請求先住所", type: "textarea", required: false, order: 7 },
        { name: "stripe_note", label: "決済方法", type: "label", required: false, order: 8, text: "カード情報はStripe.jsが安全に処理します。本フォームにカード番号は入力しないでください。" },
        { name: "consent", label: "購入規約・キャンセルポリシーに同意します", type: "checkbox", options: ["同意する"], required: true, order: 9 }
      ]
    }
  },
  {
    id: "stripe-subscription",
    name: "サブスクリプション申込フォーム",
    description: "月額・年額プランへの申込フォーム（Stripe Subscriptions対応）",
    category: "Stripe決済",
    definition: {
      fields: [
        { name: "name", label: "お名前", type: "text", required: true, order: 1 },
        { name: "email", label: "メールアドレス", type: "email_input", required: true, order: 2 },
        { name: "company", label: "会社名（任意）", type: "text", required: false, order: 3 },
        { name: "plan", label: "プラン選択", type: "radio", options: ["ベーシック（¥980/月）", "スタンダード（¥2,980/月）", "プレミアム（¥9,800/月）"], required: true, order: 4 },
        { name: "billing_cycle", label: "請求サイクル", type: "radio", options: ["月払い", "年払い（2ヶ月分お得）"], required: true, order: 5 },
        { name: "stripe_note", label: "決済について", type: "label", required: false, order: 6, text: "初月無料。カード情報の入力はStripe社の安全な決済画面で行います。" },
        { name: "terms", label: "利用規約・自動更新への同意", type: "checkbox", options: ["利用規約を確認し、自動更新に同意します"], required: true, order: 7 }
      ]
    }
  },
  {
    id: "stripe-donation",
    name: "寄付・募金フォーム",
    description: "Stripe決済を使った寄付・クラウドファンディング申込フォーム",
    category: "Stripe決済",
    definition: {
      fields: [
        { name: "donor_name", label: "お名前", type: "text", required: true, order: 1 },
        { name: "email", label: "メールアドレス", type: "email_input", required: true, order: 2 },
        { name: "amount_preset", label: "寄付金額", type: "radio", options: ["¥500", "¥1,000", "¥3,000", "¥5,000", "¥10,000", "金額を指定する"], required: true, order: 3 },
        { name: "amount_custom", label: "指定金額（円）", type: "number", required: false, order: 4 },
        { name: "anonymous", label: "匿名での寄付を希望", type: "checkbox", options: ["匿名にする"], required: false, order: 5 },
        { name: "message", label: "応援メッセージ（任意）", type: "textarea", required: false, order: 6 },
        { name: "consent", label: "寄付規約に同意します", type: "checkbox", options: ["同意する"], required: true, order: 7 }
      ]
    }
  }
];
const REAL_ESTATE_TEMPLATES = [
  {
    id: "real-estate-application",
    name: "入居申込書",
    description: "賃貸物件の入居申込フォーム",
    category: "不動産",
    definition: {
      fields: [
        { name: "applicant_name", label: "申込者氏名", type: "text", required: true, order: 1 },
        { name: "furigana", label: "フリガナ", type: "text", required: true, order: 2 },
        { name: "birth_date", label: "生年月日", type: "date", required: true, order: 3 },
        { name: "gender", label: "性別", type: "radio", options: ["男性", "女性", "その他"], required: true, order: 4 },
        { name: "phone", label: "電話番号", type: "phone", required: true, order: 5 },
        { name: "email", label: "メールアドレス", type: "email_input", required: true, order: 6 },
        { name: "current_address", label: "現住所", type: "textarea", required: true, order: 7 },
        { name: "move_date", label: "入居希望日", type: "date", required: true, order: 8 },
        { name: "occupation", label: "職業", type: "select", options: ["会社員", "自営業", "学生", "パート・アルバイト", "無職", "その他"], required: true, order: 9 },
        { name: "company_name", label: "勤務先名", type: "text", required: false, order: 10 },
        { name: "annual_income", label: "年収（万円）", type: "number", required: true, order: 11 },
        { name: "emergency_contact", label: "緊急連絡先（氏名・電話）", type: "textarea", required: true, order: 12 },
        { name: "guarantor_name", label: "保証人氏名", type: "text", required: false, order: 13 },
        { name: "pets", label: "ペット飼育", type: "radio", options: ["なし", "あり"], required: true, order: 14 },
        { name: "notes", label: "備考・特記事項", type: "textarea", required: false, order: 15 },
        { name: "consent", label: "申込内容に相違なく、個人情報の取扱いに同意します", type: "checkbox", options: ["同意する"], required: true, order: 16 }
      ]
    }
  },
  {
    id: "property-viewing",
    name: "内見予約",
    description: "賃貸・売買物件の内見予約フォーム",
    category: "不動産",
    definition: {
      fields: [
        { name: "name", label: "お名前", type: "text", required: true, order: 1 },
        { name: "phone", label: "電話番号", type: "phone", required: true, order: 2 },
        { name: "email", label: "メールアドレス", type: "email_input", required: false, order: 3 },
        { name: "property_name", label: "物件名・号室", type: "text", required: true, order: 4 },
        { name: "visit_date1", label: "第1希望日", type: "date", required: true, order: 5 },
        { name: "visit_time1", label: "第1希望時間", type: "time", required: true, order: 6 },
        { name: "visit_date2", label: "第2希望日", type: "date", required: false, order: 7 },
        { name: "visit_time2", label: "第2希望時間", type: "time", required: false, order: 8 },
        { name: "participants", label: "見学人数", type: "number", required: true, order: 9 },
        { name: "questions", label: "確認したい点・ご質問", type: "textarea", required: false, order: 10 }
      ]
    }
  },
  {
    id: "property-inquiry",
    name: "物件問い合わせ",
    description: "不動産物件への問い合わせフォーム",
    category: "不動産",
    definition: {
      fields: [
        { name: "name", label: "お名前", type: "text", required: true, order: 1 },
        { name: "phone", label: "電話番号", type: "phone", required: true, order: 2 },
        { name: "email", label: "メールアドレス", type: "email_input", required: true, order: 3 },
        { name: "property_id", label: "物件番号・物件名", type: "text", required: false, order: 4 },
        { name: "inquiry_type", label: "お問い合わせ種別", type: "checkbox", options: ["賃料交渉", "設備確認", "周辺環境", "入居時期", "その他"], required: true, order: 5 },
        { name: "message", label: "お問い合わせ内容", type: "textarea", required: true, order: 6 },
        { name: "contact_time", label: "ご連絡希望時間帯", type: "select", options: ["午前中(9-12時)", "午後(12-17時)", "夕方以降(17時以降)", "いつでも可"], required: false, order: 7 }
      ]
    }
  }
];
const MANUFACTURING_TEMPLATES = [
  {
    id: "quality-check",
    name: "品質チェックシート",
    description: "製造工程の品質検査記録フォーム",
    category: "製造",
    definition: {
      fields: [
        { name: "check_date", label: "検査日", type: "date", required: true, order: 1 },
        { name: "lot_number", label: "ロット番号", type: "text", required: true, order: 2 },
        { name: "product_name", label: "製品名・品番", type: "text", required: true, order: 3 },
        { name: "inspector", label: "検査員", type: "text", required: true, order: 4 },
        { name: "process", label: "工程", type: "select", options: ["受入検査", "工程内検査", "完成品検査", "出荷前検査"], required: true, order: 5 },
        { name: "quantity", label: "検査数量", type: "number", required: true, order: 6 },
        { name: "defect_count", label: "不良品数", type: "number", required: true, order: 7 },
        { name: "defect_type", label: "不良内容", type: "checkbox", options: ["外観不良", "寸法不良", "機能不良", "異物混入", "その他"], required: false, order: 8 },
        { name: "measurement1", label: "測定値1", type: "text", required: false, order: 9 },
        { name: "measurement2", label: "測定値2", type: "text", required: false, order: 10 },
        { name: "judgment", label: "判定", type: "radio", options: ["合格", "不合格", "条件付き合格"], required: true, order: 11 },
        { name: "action", label: "処置内容", type: "textarea", required: false, order: 12 },
        { name: "notes", label: "備考", type: "textarea", required: false, order: 13 }
      ]
    }
  },
  {
    id: "equipment-inspection",
    name: "設備点検記録",
    description: "生産設備の定期点検チェックフォーム",
    category: "製造",
    definition: {
      fields: [
        { name: "inspection_date", label: "点検日", type: "date", required: true, order: 1 },
        { name: "equipment_name", label: "設備名・設備番号", type: "text", required: true, order: 2 },
        { name: "inspector", label: "点検者", type: "text", required: true, order: 3 },
        { name: "inspection_type", label: "点検種別", type: "radio", options: ["日次", "週次", "月次", "年次"], required: true, order: 4 },
        { name: "check_oil", label: "油脂類", type: "radio", options: ["良", "要補充", "要交換", "異常"], required: true, order: 5 },
        { name: "check_electrical", label: "電気系統", type: "radio", options: ["良", "要確認", "異常"], required: true, order: 6 },
        { name: "check_mechanical", label: "機械系統", type: "radio", options: ["良", "要調整", "要修理", "異常"], required: true, order: 7 },
        { name: "check_safety", label: "安全装置", type: "radio", options: ["正常", "要確認", "異常"], required: true, order: 8 },
        { name: "operating_hours", label: "稼働時間（時間）", type: "number", required: false, order: 9 },
        { name: "issues", label: "異常・不具合内容", type: "textarea", required: false, order: 10 },
        { name: "action_taken", label: "実施した処置", type: "textarea", required: false, order: 11 },
        { name: "next_inspection", label: "次回点検予定日", type: "date", required: false, order: 12 }
      ]
    }
  },
  {
    id: "nonconformance-report",
    name: "不適合報告書",
    description: "製造不適合の報告・是正処置フォーム",
    category: "製造",
    definition: {
      fields: [
        { name: "report_date", label: "報告日", type: "date", required: true, order: 1 },
        { name: "report_number", label: "報告番号", type: "text", required: false, order: 2 },
        { name: "reporter", label: "報告者", type: "text", required: true, order: 3 },
        { name: "occurrence_date", label: "発生日", type: "date", required: true, order: 4 },
        { name: "product", label: "製品名・品番", type: "text", required: true, order: 5 },
        { name: "nonconformance", label: "不適合内容", type: "textarea", required: true, order: 6 },
        { name: "quantity_affected", label: "影響数量", type: "number", required: true, order: 7 },
        { name: "root_cause", label: "原因分析", type: "textarea", required: true, order: 8 },
        { name: "corrective_action", label: "是正処置", type: "textarea", required: true, order: 9 },
        { name: "preventive_action", label: "再発防止策", type: "textarea", required: false, order: 10 },
        { name: "completion_date", label: "処置完了予定日", type: "date", required: false, order: 11 }
      ]
    }
  }
];
const FOOD_SERVICE_TEMPLATES = [
  {
    id: "hygiene-check",
    name: "衛生管理チェックシート",
    description: "飲食店の日次衛生管理確認フォーム",
    category: "飲食",
    definition: {
      fields: [
        { name: "check_date", label: "確認日", type: "date", required: true, order: 1 },
        { name: "shift", label: "シフト", type: "radio", options: ["開店前", "昼", "夜", "閉店後"], required: true, order: 2 },
        { name: "checker", label: "確認者", type: "text", required: true, order: 3 },
        { name: "temperature_storage", label: "冷蔵庫温度（℃）", type: "number", required: true, order: 4 },
        { name: "temperature_freezer", label: "冷凍庫温度（℃）", type: "number", required: true, order: 5 },
        { name: "hand_washing", label: "手洗い確認", type: "radio", options: ["実施", "未実施"], required: true, order: 6 },
        { name: "uniform", label: "制服・衛生帽", type: "radio", options: ["着用", "未着用"], required: true, order: 7 },
        { name: "kitchen_clean", label: "厨房清掃", type: "radio", options: ["実施", "未実施"], required: true, order: 8 },
        { name: "floor_clean", label: "床・排水溝清掃", type: "radio", options: ["実施", "未実施"], required: true, order: 9 },
        { name: "trash_disposal", label: "ゴミ処理", type: "radio", options: ["実施", "未実施"], required: true, order: 10 },
        { name: "pest_check", label: "害虫・ネズミ痕跡", type: "radio", options: ["なし", "あり"], required: true, order: 11 },
        { name: "issues", label: "気になる点・申し送り", type: "textarea", required: false, order: 12 }
      ]
    }
  },
  {
    id: "restaurant-reservation",
    name: "予約フォーム",
    description: "飲食店の席・コース予約フォーム",
    category: "飲食",
    definition: {
      fields: [
        { name: "name", label: "お名前", type: "text", required: true, order: 1 },
        { name: "phone", label: "電話番号", type: "phone", required: true, order: 2 },
        { name: "email", label: "メールアドレス", type: "email_input", required: false, order: 3 },
        { name: "date", label: "予約希望日", type: "date", required: true, order: 4 },
        { name: "time", label: "予約希望時間", type: "time", required: true, order: 5 },
        { name: "guests", label: "人数", type: "number", required: true, order: 6 },
        { name: "course", label: "コース", type: "select", options: ["ランチコース", "ディナーコース", "アラカルト", "飲み放題付コース", "おまかせコース"], required: false, order: 7 },
        { name: "allergies", label: "アレルギー・食事制限", type: "textarea", required: false, order: 8 },
        { name: "occasion", label: "ご利用目的", type: "select", options: ["通常の食事", "誕生日・記念日", "接待", "忘年会・新年会", "その他"], required: false, order: 9 },
        { name: "requests", label: "その他ご要望", type: "textarea", required: false, order: 10 }
      ]
    }
  },
  {
    id: "food-complaint",
    name: "食品クレーム報告",
    description: "食品異物混入・品質クレーム報告フォーム",
    category: "飲食",
    definition: {
      fields: [
        { name: "report_date", label: "報告日", type: "date", required: true, order: 1 },
        { name: "reporter", label: "報告者", type: "text", required: true, order: 2 },
        { name: "occurrence_datetime", label: "発生日時", type: "text", required: true, order: 3, placeholder: "YYYY/MM/DD HH:MM" },
        { name: "product", label: "商品名", type: "text", required: true, order: 4 },
        { name: "complaint_type", label: "クレーム種別", type: "checkbox", options: ["異物混入", "異臭", "変色", "食中毒疑い", "表示ミス", "その他"], required: true, order: 5 },
        { name: "description", label: "クレーム内容詳細", type: "textarea", required: true, order: 6 },
        { name: "customer_response", label: "顧客への対応内容", type: "textarea", required: true, order: 7 },
        { name: "preserve_sample", label: "現物保存", type: "radio", options: ["保存あり", "廃棄済", "返却済"], required: true, order: 8 },
        { name: "cause", label: "原因（判明している場合）", type: "textarea", required: false, order: 9 },
        { name: "preventive", label: "再発防止策", type: "textarea", required: false, order: 10 }
      ]
    }
  }
];
const ALL_TEMPLATES = [
  ...MEDICAL_TEMPLATES,
  ...EDUCATION_TEMPLATES,
  ...HR_TEMPLATES,
  ...EVENT_TEMPLATES,
  ...IT_TEMPLATES,
  ...LEGAL_TEMPLATES,
  ...FINANCIAL_TEMPLATES,
  ...STRIPE_TEMPLATES,
  ...REAL_ESTATE_TEMPLATES,
  ...MANUFACTURING_TEMPLATES,
  ...FOOD_SERVICE_TEMPLATES
];
const load = async ({ locals }) => {
  return { templates: ALL_TEMPLATES };
};
const actions = {
  /** テンプレートからフォームを新規作成 */
  createFromTemplate: async ({ request, locals }) => {
    const data = await request.formData();
    const templateId = String(data.get("templateId") ?? "");
    const template = ALL_TEMPLATES.find((t) => t.id === templateId);
    if (!template) {
      return { error: "テンプレートが見つかりません" };
    }
    const user = locals.user;
    if (!user) {
      return { error: "認証が必要です" };
    }
    const [form] = await db.insert(formDefinitions).values({
      title: template.name,
      description: template.description,
      definitionJson: template.definition,
      status: "draft",
      createdBy: user.id
    }).returning({ id: formDefinitions.id });
    redirect(302, `/forms/${form.id}`);
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 65;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CMKGsnS5.js')).default;
const server_id = "src/routes/(admin)/templates/+page.server.ts";
const imports = ["_app/immutable/nodes/65.B-BkGIHn.js","_app/immutable/chunks/W_XgFQ8f.js","_app/immutable/chunks/C8a7iX3V.js","_app/immutable/chunks/Cp_H5Llk.js","_app/immutable/chunks/Btp2eksl.js","_app/immutable/chunks/DJzH-U0d.js","_app/immutable/chunks/BDS83lFY.js","_app/immutable/chunks/DbG5UGTb.js","_app/immutable/chunks/DiMfj4GJ.js","_app/immutable/chunks/DKokY8xA.js","_app/immutable/chunks/Do_hOOgR.js"];
const stylesheets = ["_app/immutable/assets/65.DriohLwC.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=65-BkwcOUd4.js.map
