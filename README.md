# Medi & Japanese Head Spa – Next.js Site

A production-ready starter using **Next.js (App Router)** + **Tailwind** for a one-location Medi & Head Spa.

## Quick start
```bash
pnpm i   # or npm i / yarn
pnpm dev # http://localhost:3000
```
(Use any package manager.)

## Booking embed
Set one of:
```bash
# Cal.com + Stripe
NEXT_PUBLIC_CAL_USERNAME=your-org

# or Acuity Scheduling
NEXT_PUBLIC_ACUITY_EMBED_URL=https://legacy.acuityscheduling.com/embed/YOUR_EMBED_ID
```

## Content
Edit copy & items in `/content/*.json`:
- `services.json` – treatments list (Botox, Filler, etc.)
- `rituals.json` – Head Spa rituals
- `providers.json` – team

## Pages
- `/` – Home
- `/treatments` – index + `/treatments/[slug]`
- `/head-spa`
- `/membership`
- `/location`
- `/providers`
- `/before-after`
- `/faqs`
- `/gift-cards`
- `/book` (scheduler)

## Design
- Serene stone aesthetic, large whitespace
- WCAG AA focus/contrast
- Mobile sticky bottom bar with **Book**

## Deploy
1. Push to GitHub
2. Import to Vercel
3. Add `.env` for booking
4. Swap placeholder images in `/public`
