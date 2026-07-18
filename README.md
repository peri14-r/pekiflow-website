# Pekiflow Website

Next.js 14 (App Router) + Tailwind CSS + Framer Motion.

## Pages
- `/` — Home (hero with animated flow diagram, problem, services, process, why, proof, final CTA)
- `/services` — Full breakdown of all 3 automation systems
- `/case-studies` — Results page (honest "in progress" placeholder for Soul In Harmony — swap in real numbers once live)
- `/contact` — Contact form (currently opens the visitor's email client via `mailto:` — swap for a real form handler or Cal.com/Calendly embed when ready)

## Run locally
```bash
npm install
npm run dev
```
Visit http://localhost:3000

## Deploy to Vercel

**Option A — CLI**
```bash
npm i -g vercel
vercel --prod
```

**Option B — GitHub**
1. Push this folder to a new GitHub repo
2. vercel.com → New Project → Import the repo
3. Framework preset auto-detects as Next.js — just click Deploy

## Things to swap in before going fully live
- `hello@pekiflow.com` in `app/contact/page.js` → your real inbox, or replace the mailto with a form service (Formspree, etc.)
- Social links in `app/contact/page.js` → your real LinkedIn/Instagram URLs
- The dashed placeholder blocks on `/` and `/case-studies` → the Soul In Harmony testimonial once it's in hand
- `hello@pekiflow.com` and booking link → wire up Cal.com/Calendly for a real inline booking widget
