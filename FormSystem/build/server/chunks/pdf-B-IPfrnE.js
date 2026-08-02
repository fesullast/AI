function escapeHtml(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function generateReceiptHtml(params) {
  const rowsHtml = params.rows.map(
    (r) => `<tr><th>${escapeHtml(r.label)}</th><td>${escapeHtml(r.value).replace(/\n/g, "<br>")}</td></tr>`
  ).join("\n");
  return `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8">
<title>受付票 - ${escapeHtml(params.formTitle)}</title>
<style>
  body { font-family: "Hiragino Kaku Gothic ProN","Meiryo",system-ui,sans-serif; color:#1f2937; max-width:720px; margin:2rem auto; padding:0 1.5rem; }
  h1 { font-size:1.4rem; border-bottom:2px solid #2563eb; padding-bottom:.5rem; }
  .meta { color:#6b7280; font-size:.85rem; margin-bottom:1.5rem; }
  table { width:100%; border-collapse:collapse; }
  th,td { border:1px solid #e5e7eb; padding:.6rem .8rem; text-align:left; vertical-align:top; }
  th { background:#f9fafb; width:30%; font-weight:600; }
  @media print { body { margin:0; } }
</style></head>
<body>
  <h1>受付票 / ${escapeHtml(params.formTitle)}</h1>
  <div class="meta">受付番号: ${escapeHtml(params.entryId)}${params.submittedAt ? ` ／ 受付日時: ${escapeHtml(params.submittedAt)}` : ""}</div>
  <table>
${rowsHtml}
  </table>
</body></html>`;
}

export { generateReceiptHtml };
//# sourceMappingURL=pdf-B-IPfrnE.js.map
