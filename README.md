# ApplyKit — AI Job Application Kit ($19)

Paste a job posting + your CV → ATS-optimized tailored CV, cover letter, 10 interview Q&A, LinkedIn headline.
Free preview (summary + 1 question) → pay $19 → unlock full + download.

## Stack
- `index.html` — landing + tool + preview/paywall (static, no build)
- `api/generate.js` — Vercel serverless: preview (Claude Haiku, free) + full (Claude Sonnet, license-gated)
- Payments: **LemonSqueezy** (Merchant of Record — handles global VAT/sales tax) with **license keys**
- ~99% margin: ~$0.02–0.05 LLM cost/sale.

## Deploy (≈15 min)
1. **Anthropic:** get API key (console.anthropic.com).
2. **LemonSqueezy:** create store → product **$19** → enable **License keys** (Generate keys: 1 activation). Copy the **checkout/buy URL** and create an **API key** (Settings → API).
3. **Vercel:** `vercel` (CLI) or import the GitHub repo. Set Environment Variables:
   - `ANTHROPIC_API_KEY=...`
   - `LEMONSQUEEZY_API_KEY=...`
4. In `index.html` set `LEMONSQUEEZY_URL` to your buy link.
5. (Optional) Point domain (e.g. **applykit.ai**) to the Vercel project.

## Local test
`npx vercel dev` (serves index.html + /api). Needs the env vars in `.env`.

## Flow
1. User pastes job + CV → free preview (Haiku).
2. Clicks "Get full kit $19" → LemonSqueezy checkout → receives license key by email.
3. Pastes key → server validates with LemonSqueezy → generates full kit (Sonnet) → download.

## Go-to-market (50/day target)
- **TikTok/jobtok**: screen-record demos ("paste this job → tailored CV in 15s"). Volume of videos.
- **Reddit** (value-first, not spammy), **LinkedIn**, **SEO** ("tailor cv to job description").
- Optional small paid test once a demo converts.
