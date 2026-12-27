# JABAL APEX — Institutional Exchange Terminal & SaaS Kit

## Structure
- `index.html`: Single-file trading terminal (Global Exchange Wire, Instant Trade & SMC Generator, TradingView feeds, 32 modules).
- `api/telegram.js`: Serverless Telegram relay for signals and test alerts.
- `api/news-digest.js`: Serverless RSS news digest broadcaster.
- `vercel.json`: Cron schedule (`0 */3 * * *`).
- `RISK_DISCLOSURE.md`: Trading & EA risk disclaimer.
- `TERMS_AND_PRICING.md`: Commercial tiers, IB hub guidance, and White-Label terms.
- `.env.example`: Required environment variable keys.

## Vercel Environment Variables
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID=@jabal1340`
