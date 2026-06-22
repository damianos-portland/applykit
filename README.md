# ApplyKit — AI Job Application Kit ($19)

Paste a job posting + your CV → ATS-optimized tailored CV, cover letter, 10 interview Q&A, LinkedIn headline.
Free preview (summary + 1 question) → pay $19 (Stripe) → unlock full + download.

## Stack
- `index.html` — landing + tool + preview/paywall (static, no build)
- `api/generate.js` — Vercel serverless: preview (Claude Haiku, free) + full (Claude Sonnet, payment-gated)
- `api/checkout.js` — creates a $19 Stripe Checkout Session
- Payments: **Stripe Checkout** (one-time $19). The server **verifies the paid session** before unlocking — not bypassable.
  - Note: Stripe is NOT a Merchant of Record. Enable **Stripe Tax** if you want automatic VAT/sales-tax handling.
- ~99% margin: ~$0.02–0.05 LLM cost/sale.

## Deploy (≈10 min)
1. **Anthropic:** get an API key (console.anthropic.com).
2. **Stripe:** get your **Secret key** (dashboard.stripe.com → Developers → API keys). No product needed — the $19 price is created inline by `api/checkout.js`.
3. **Vercel:** import the GitHub repo. Set Environment Variables:
   - `ANTHROPIC_API_KEY=sk-ant-...`
   - `STRIPE_SECRET_KEY=sk_live_...` (or `sk_test_...` to test first)
4. Deploy → connect your domain (e.g. **applykit.ai**).

## Flow
1. User pastes job + CV → free preview (Haiku).
2. Clicks **Get full kit $19** → `api/checkout` creates a Stripe session → redirect to Stripe.
3. After payment, Stripe redirects back to `/?paid=1&session_id=...`.
4. The page auto-calls `api/generate` (mode=full) → server verifies the session is **paid** → generates full kit (Sonnet) → download.

## Local test
`npx vercel dev` with a `.env` containing `ANTHROPIC_API_KEY` and `STRIPE_SECRET_KEY` (use `sk_test_...` + Stripe test card 4242 4242 4242 4242).

## Go-to-market (50/day target)
- **TikTok/jobtok**: screen-record demos (see `tiktok-scripts.md` + covers in `tiktok/`). 3–5 videos/day.
- **Reddit** (value-first), **LinkedIn**, **SEO** ("tailor cv to job description").
