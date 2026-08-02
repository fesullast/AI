async function sendToZapier(webhookUrl, payload) {
  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(1e4)
    });
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}
async function routeEntryByRules(routingRules, entryData, payload) {
  for (const rule of routingRules) {
    if (String(entryData[rule.field] ?? "") === rule.value) {
      const result = await sendToZapier(rule.webhookUrl, payload);
      if (!result.ok) {
        console.error(`[Routing] "${rule.label ?? rule.webhookUrl}" への送信失敗:`, result.error);
      }
    }
  }
}

export { routeEntryByRules, sendToZapier };
//# sourceMappingURL=zapier-DWuDW2PD.js.map
