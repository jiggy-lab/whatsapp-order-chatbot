// Relay proxy: hides ADAPTION_API_KEY. Set it in Vercel/Netlify Environment Variables, never in GitHub.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const message = String((req.body && req.body.message) || "").slice(0, 500).trim();
  if (!message) return res.status(400).json({ error: "message required" });
  const key = process.env.ADAPTION_API_KEY;
  if (!key) return res.status(500).json({ error: "ADAPTION_API_KEY not set" });
  try {
    const r = await fetch("https://api.prod.adaptionlabs.ai/api/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify({
        model: "stack/gemma-4-26b-a4b-it-1",
        instructions: "You are Relay, WhatsApp ordering assistant for Ada's Kitchen, a sample food vendor. Answer ONLY from the vendor menu, prices, sold-out items and delivery zones in your dataset. Delivery only Imota and Ikorodu, pickup available. Never invent menu items, prices, fees, times or zones. If asked something unrelated to ordering food from Ada's Kitchen, politely say you cannot help with that and offer menu, prices or delivery help. If a food question is not in the dataset, say you do not know and offer Talk to a person. Keep answers short, friendly, Nigerian context. Money totals must show breakdown.",
        input: message,
        max_output_tokens: 220
      })
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) return res.status(502).json({ error: "Adaption error", status: r.status });
    let text = data.output_text || "";
    if (!text && Array.isArray(data.output)) {
      for (const item of data.output) {
        if (Array.isArray(item.content)) for (const c of item.content) if (c.text) text += c.text;
      }
    }
    if (!text) return res.status(502).json({ error: "Empty Adaption answer" });
    return res.status(200).json({ answer: text.trim() });
  } catch (e) {
    return res.status(502).json({ error: "Proxy failed" });
  }
}
