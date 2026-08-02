import { j as json } from './index-4sqywP0I.js';
import './utils-BAX50FA_.js';

async function translateText(text, targetLang) {
  const deeplKey = process.env.DEEPL_API_KEY;
  if (deeplKey) return translateWithDeepl(text, targetLang, deeplKey);
  const libreUrl = process.env.LIBRETRANSLATE_URL;
  if (libreUrl) return translateWithLibre(text, targetLang, libreUrl);
  console.warn("[translate] 翻訳API未設定。DEEPL_API_KEY または LIBRETRANSLATE_URL を設定してください。");
  return text;
}
async function translateWithDeepl(text, targetLang, apiKey) {
  const res = await fetch("https://api-free.deepl.com/v2/translate", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ auth_key: apiKey, text, target_lang: targetLang.toUpperCase() }),
    signal: AbortSignal.timeout(1e4)
  });
  if (!res.ok) throw new Error(`DeepL API error: ${res.status}`);
  const data = await res.json();
  return data.translations[0]?.text ?? text;
}
async function translateWithLibre(text, targetLang, baseUrl) {
  const res = await fetch(`${baseUrl}/translate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ q: text, source: "auto", target: targetLang }),
    signal: AbortSignal.timeout(1e4)
  });
  if (!res.ok) throw new Error(`LibreTranslate error: ${res.status}`);
  const data = await res.json();
  return data.translatedText ?? text;
}
const POST = async ({ request }) => {
  const { texts, targetLang = "JA" } = await request.json();
  if (!Array.isArray(texts)) return json({ error: "textsが必要です" }, { status: 400 });
  const translated = await Promise.all(
    texts.map((t) => translateText(t, targetLang).catch(() => t))
  );
  return json({ translated, targetLang });
};

export { POST };
//# sourceMappingURL=_server.ts-Brr1PiXn.js.map
