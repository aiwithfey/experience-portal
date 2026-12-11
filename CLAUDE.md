# Experience Portal — notes for Claude

Live at https://feel.aigoddesses.community/ (static site, one folder per experience).

## Security policy (CSP) — read before adding anything from another site
Every page has a `<meta http-equiv="Content-Security-Policy">` right after `<meta charset>`.
It only allows this site itself plus Google Fonts (`fonts.googleapis.com` styles,
`fonts.gstatic.com` font files); images and sounds may also be `data:` / `blob:`.
- Anything else (a CDN script, another font host, an outside image, sound or video, an embed,
  an API call) is **silently blocked**. Prefer copying the file into the experience's folder.
  If it must come from outside, add its host to the right directive on that page
  (`script-src`, `img-src`, `media-src`, `connect-src`, `frame-src`, ...).
- New experience: copy the CSP meta tag from an existing page, unchanged.
- Never load `cdn.tailwindcss.com` (dev-only). Card for Care uses a prebuilt
  `card-for-care/tailwind.css`; after changing its Tailwind classes run
  `sh tools/build-card-for-care-css.sh`.

## Share previews & SEO (every page)
Each page has, after `<title>`: description, author (AI with Fey), canonical, Open Graph,
Twitter card, and schema.org JSON-LD; image = `assets/share/<folder>.jpg` (1200x630).
- New experience: add the same block (copy one, change the text and URLs), add the URL
  to `sitemap.xml`, then run `node tools/make-share-images.js` (reads title, tag and
  one-liner from the portal door in `index.html`).
- Keep any text meant for Google visible on the page; hidden text breaks Google's rules.

## About note (the heart)
Every experience ends `<body>` with `<script src="../assets/about-note.js" data-door="<folder>" defer></script>`;
its text lives in `assets/about-note.js`, keyed by folder name. New experience: add both.

## Renamed
`harmonia/` → `card-for-care/`. `harmonia/index.html` only forwards old links; keep it. Its about-note key is `card-for-care`.
