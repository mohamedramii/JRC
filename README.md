# Jordan River Center for Certified Translation (JRC) — website

Next.js (App Router) site in English and Arabic: `/en/…` and `/ar/…`.

- `app/[lang]/…/page.tsx` — the pages (server components, styled with Tailwind classes)
- `components/` — header, footer, icons, and `EnhanceClient.tsx`, the only code that runs in the browser
- `messages/en.json`, `messages/ar.json` — every text of the site (read on the server with next-intl)
- `app/globals.css` — theme colours and fonts, the conditions the classes use, and the few rules that stay rules
- `public/assets/` — pictures and the logo
- `next.config.ts` — the site root opens in the visitor's language; old `.html` addresses still arrive

```
npm install
npm run dev      # http://localhost:3000
npm run build
```
