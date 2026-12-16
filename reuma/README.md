# ראומה — landing page

Single-page Hebrew (RTL) site. Astro, static output, no client framework, plain CSS.

## Commands

| | |
|---|---|
| `npm run dev` | Local dev, **draft mode** (placeholders + pending badge) |
| `npm run build:draft` | Reviewable build with placeholders — for showing the client |
| `npm run build` | Production build. **Fails** while any required value is still `pending()` |
| `npm run fonts` | Re-subset fonts from `fonts-src/` into `public/fonts/` (needs `pip install fonttools brotli`) |

Deploy (Vercel or Netlify): root directory `reuma`, build `npm run build`, output `dist`.
For a preview deploy that should show placeholders, set the env var `PUBLIC_DRAFT=true`.

## Where things live

- **All copy, links and image paths:** `src/content/site.ts`. Nothing else holds copy.
- **Pending system / production guard:** `src/lib/pending.ts`
- **Photos:** drop files into `src/assets/photos/`, then replace the matching `pending(...)` with the filename.
  The slot's ratio is enforced by a crop, so supply photos at least 1600px on the long side.
- **Fonts:** `fonts-src/` (OFL sources) → `public/fonts/` (Hebrew + basic Latin subset, variable).
  To swap in licensed faces, change the two family names in `src/styles/tokens.css`.
- **Client JS:** `src/scripts/main.ts` (accordion, sticky bar, form, draft helpers). ~2.6 KB.

## Filling a pending value

```ts
number: pending('WhatsApp number …'),   // before
number: '9725XXXXXXXX',                  // after — international format, no "+"
```

Run `npm run build` — it lists whatever is still missing.
