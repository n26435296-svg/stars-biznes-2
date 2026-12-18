export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({ error: "Server configuration missing" });
  }

  const { service, username, phone, note } = req.body || {};

  if (!service || !username || !phone) {
    return res.status(400).json({ error: "Required fields missing" });
  }

  const message = [
    "Yangi buyurtma (stars.uz)",
    `Xizmat: ${String(service).slice(0, 120)}`,
    `Telegram: ${String(username).slice(0, 64)}`,
    `Telefon: ${String(phone).slice(0, 32)}`,
    note ? `Izoh: ${String(note).slice(0, 300)}` : ""
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message
      })
    });

    if (!tgRes.ok) {
      return res.status(502).json({ error: "Telegram API error" });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: "Internal server error" });
  }
}