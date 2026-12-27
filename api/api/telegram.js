export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID || req.body?.chat_id || '@jabal1340';
  const text = (req.body?.text || '').toString().trim();
  if (!token) return res.status(500).json({ ok: false, error: 'Missing TELEGRAM_BOT_TOKEN env var' });
  if (!text) return res.status(400).json({ ok: false, error: 'Missing message text' });
  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true })
    });
    const data = await tgRes.json();
    return res.status(tgRes.ok ? 200 : 400).json(data);
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message || 'Telegram relay failed' });
  }
}
