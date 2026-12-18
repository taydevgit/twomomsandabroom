# Two Moms & a Broom

Landing page + quote form for a local Texas cleaning business. Next.js 16 (App Router) + Tailwind v4.

## Run locally

```powershell
npm install
Copy-Item .env.example .env.local   # then fill in the three values
npm run dev                          # http://localhost:3000
```

## Layout

| Path | What it is |
|---|---|
| `src/lib/site.ts` | Business info, services, testimonials. **Edit copy here.** |
| `src/app/globals.css` | Color palette + font tokens (from the flier) |
| `src/components/` | Header, Footer, Hero, Services, Testimonials, QuoteCta |
| `src/app/page.tsx` | Home page = stack of sections |
| `src/app/quote/` | Quote page + client form |
| `src/lib/shrinkImage.ts` | Downscales photos in the browser before upload |
| `src/app/api/quote/route.ts` | Only server code: emails the quote via Resend |

Pages are prerendered static; only `/api/quote` runs on demand.

## Quote email

Uses [Resend](https://resend.com). Set `RESEND_API_KEY`, `QUOTE_TO_EMAIL`, `QUOTE_FROM_EMAIL`
(see `.env.example`) locally and in Vercel. Photos are shrunk client-side to ~1600px JPEG
because Vercel caps request bodies at ~4.5 MB. Max 8 photos.

## Testing the quote form

```powershell
npm run dev                 # terminal 1
npm run test:quote          # terminal 2: sends a TEST quote with 2 photos
npm run test:quote -- https://<your-app>.vercel.app   # same check against production
```

A `200` means Resend accepted it; check the inbox (and spam the first time). The server
terminal logs one `[quote] ...` line per request (sent id, or the Resend error).
Set `QUOTE_DRY_RUN=1` in `.env.local` to test the form without sending anything.

## Before launch

- Replace placeholders in `src/lib/site.ts` (phone, email, area, **real** testimonials)
- Replace the hero flier with the real main feature
- Verify the sending domain in Resend
