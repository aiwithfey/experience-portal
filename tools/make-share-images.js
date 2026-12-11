/* Builds the 1200x630 share images (og:image) for the portal and every
   experience, into assets/share/. Not loaded by the site.

   Run from the repo root:   node tools/make-share-images.js
   (needs Playwright + Chromium; serves the repo itself on a local port)

   Card text (tag, title, one-liner) is read from the portal's own doors in
   index.html, so a new door gets its card just by re-running this. */
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'share');
const PORT = 8799;
const SITE = 'feel.aigoddesses.community';
/* Experiences whose opening screen doesn't read well as a still (or needs a
   CDN this machine can't reach): show their portal door art instead. */
const USE_DOOR_ART = new Set(['mandala']);
const CREDIT = 'Art you can feel · by AI with Fey';

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.mp3': 'audio/mpeg', '.json': 'application/json' };
function serve() {
  return http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  }).listen(PORT);
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'assets/logo-mark.png')).toString('base64');

const FONTS = `<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500&family=Fragment+Mono&family=Libre+Baskerville:ital,wght@0,400;1,400&display=swap" rel="stylesheet">`;
const BASE_CSS = `*{box-sizing:border-box;margin:0;padding:0}
  body{width:1200px;height:630px;overflow:hidden;background:#f6f5f2;font-family:'DM Sans',sans-serif;color:#333;-webkit-font-smoothing:antialiased}
  .brand{display:flex;align-items:center;gap:12px;font-family:'Libre Baskerville',serif;color:#ab125e;font-size:22px}
  .brand img{width:40px;height:auto}
  .mono{font-family:'Fragment Mono',monospace;letter-spacing:.18em;text-transform:uppercase;color:#ab125e}`;

function cardHtml(d, visual) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8">${FONTS}<style>${BASE_CSS}
  .vis{position:absolute;left:0;top:0;width:740px;height:630px;overflow:hidden;background:${d.bg || '#fde6ee'}}
  .vis img{width:100%;height:100%;object-fit:cover;display:block}
  .vis.door{display:flex;align-items:center;justify-content:center}
  .vis.door img{width:auto;height:560px;object-fit:contain}
  .panel{position:absolute;right:0;top:0;width:460px;height:630px;padding:54px 52px 50px;display:flex;flex-direction:column}
  .tag{font-size:15px;margin-top:auto}
  h1{font-family:'Libre Baskerville',serif;font-weight:400;font-size:${d.title.length > 16 ? 46 : 54}px;line-height:1.12;color:#212121;margin:18px 0 20px;letter-spacing:-.01em}
  p{font-size:25px;line-height:1.42;color:#555}
  .credit{margin-top:auto;font-family:'Libre Baskerville',serif;font-style:italic;font-size:21px;color:#ab125e}
  .site{margin-top:10px;font-size:13px;color:#999}
  </style></head><body>
  <div class="vis ${visual.door ? 'door' : ''}"><img src="${visual.src}"></div>
  <div class="panel">
    <div class="brand"><img src="${logo}">Experience Portal</div>
    <div class="tag mono">${esc(d.tag)}</div>
    <h1>${esc(d.title)}</h1>
    <p>${esc(d.desc)}</p>
    <div class="credit">${CREDIT}</div>
    <div class="site mono">${SITE}</div>
  </div></body></html>`;
}

function portalHtml(doors) {
  const imgs = doors.map((s, i) => `<img src="${s}" style="left:${i * 126}px;top:${[70, 20, 90, 40][i]}px">`).join('');
  return `<!DOCTYPE html><html><head><meta charset="utf-8">${FONTS}<style>${BASE_CSS}
  .left{position:absolute;left:70px;top:0;height:630px;width:520px;display:flex;flex-direction:column;justify-content:center}
  .eye{font-size:15px;margin-bottom:22px}
  h1{font-family:'Libre Baskerville',serif;font-weight:400;font-size:76px;line-height:1.05;color:#212121}
  h1 em{color:#ab125e}
  p{font-size:25px;line-height:1.45;color:#555;margin-top:26px;max-width:470px}
  .credit{position:absolute;left:70px;bottom:72px;font-family:'Libre Baskerville',serif;font-style:italic;font-size:22px;color:#ab125e}
  .site{position:absolute;left:70px;bottom:46px;font-size:13px;color:#999}
  .doors{position:absolute;left:600px;top:70px;width:560px;height:540px}
  .doors img{position:absolute;width:172px;border-radius:86px 86px 18px 18px;filter:drop-shadow(0 14px 24px rgba(110,14,61,.18))}
  .brand{position:absolute;left:70px;top:46px}
  </style></head><body>
  <div class="brand"><img src="${logo}">Experience Portal</div>
  <div class="left"><div class="eye mono">✦ AI Goddesses</div>
    <h1>Experience<br><em>Portal</em></h1>
    <p>Little interactive experiences. Open a door and play — most take a few minutes.</p></div>
  <div class="doors">${imgs}</div>
  <div class="credit">${CREDIT}</div>
  <div class="site mono">${SITE}</div></body></html>`;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const server = serve();
  const browser = await chromium.launch();
  const local = `http://localhost:${PORT}/`;

  /* 1. read the doors and capture each door's art (body hidden) */
  const portal = await browser.newPage({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 2 });
  await portal.goto(local, { waitUntil: 'load' });
  await portal.addStyleTag({ content: `#loader{display:none!important}
    .doors{flex-wrap:wrap!important;overflow:visible!important}
    .door-body,.door-frame{visibility:hidden!important}` });
  await portal.waitForTimeout(3000);
  const doors = await portal.$$eval('a.door', (as) => as.map((a) => ({
    key: a.dataset.key,
    slug: a.getAttribute('href').replace(/\/$/, ''),
    tag: a.querySelector('.door-tag').textContent.trim(),
    title: a.querySelector('.door-title').textContent.trim(),
    desc: a.querySelector('.door-desc').textContent.trim(),
    bg: getComputedStyle(a).backgroundColor,
  })));
  const doorShots = {};
  for (const d of doors) {
    const el = await portal.$(`a.door[data-key="${d.key}"]`);
    await el.scrollIntoViewIfNeeded();
    await portal.waitForTimeout(600);
    doorShots[d.key] = 'data:image/png;base64,' + (await el.screenshot({ omitBackground: true })).toString('base64');
  }
  await portal.close();

  /* 2. one card per experience */
  const card = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const d of doors) {
    let visual;
    if (USE_DOOR_ART.has(d.key)) {
      visual = { src: doorShots[d.key], door: true };
      d.bg = '#fde6ee';
    } else {
      const ex = await browser.newPage({ viewport: { width: 740, height: 630 }, deviceScaleFactor: 2 });
      await ex.goto(local + d.slug + '/', { waitUntil: 'load' });
      await ex.waitForTimeout(4500);
      visual = { src: 'data:image/png;base64,' + (await ex.screenshot()).toString('base64') };
      await ex.close();
    }
    await card.setContent(cardHtml(d, visual), { waitUntil: 'networkidle' });
    await card.evaluate(() => document.fonts.ready);
    await card.screenshot({ path: path.join(OUT, d.slug + '.jpg'), type: 'jpeg', quality: 86 });
    console.log('✓', d.slug);
  }

  /* 3. the portal itself */
  const pick = ['river', 'care', 'mandala', 'palm'].map((k) => doorShots[k]).filter(Boolean);
  await card.setContent(portalHtml(pick), { waitUntil: 'networkidle' });
  await card.evaluate(() => document.fonts.ready);
  await card.screenshot({ path: path.join(OUT, 'portal.jpg'), type: 'jpeg', quality: 86 });
  console.log('✓ portal');

  await browser.close();
  server.close();
})();
