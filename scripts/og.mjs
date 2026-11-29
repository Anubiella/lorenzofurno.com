// Generates the social share image (public/og.png, 2400x1260: 1200x630 at 2x) from the site's own
// copy, fonts and palette, by rendering a small HTML page in headless Chrome.
//
//   npm run og
//
// Needs a local Chrome/Chromium. Set CHROME_PATH if it is not in a usual place.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { hero, site } from '../src/data/site.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = `${root}public/og.png`;
// Laid out at 1200x630 CSS px, rendered at 2x (2400x1260): social sites scale it down
// instead of up, so the type stays sharp on high-density screens after recompression.
const SCALE = 2;

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].find((p) => p && existsSync(p));

if (!chrome) {
  console.error('og: no Chrome found. Set CHROME_PATH to a Chrome or Chromium binary.');
  process.exit(1);
}

// fonts inlined as data URIs, so the render does not depend on file access
const font = (rel) =>
  `url(data:font/woff2;base64,${readFileSync(`${root}node_modules/${rel}`).toString('base64')}) format('woff2')`;

const [a, b, c, d] = hero.lines;
const domain = new URL(site.url).hostname;

const html = /* html */ `<!doctype html>
<html><head><meta charset="utf-8"><style>
  @font-face { font-family: 'IS'; font-weight: 400 700; font-stretch: 75% 100%;
    src: ${font('@fontsource-variable/instrument-sans/files/instrument-sans-latin-standard-normal.woff2')}; }
  @font-face { font-family: 'DM'; font-weight: 400;
    src: ${font('@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2')}; }

  :root { --sand: #e6dbc7; --cobalt: #062b8a; --deep: #03174f; }
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; }
  body { position: relative; overflow: hidden; background: var(--sand); color: var(--cobalt);
    font-family: 'IS', sans-serif; -webkit-font-smoothing: antialiased; }

  .top { position: absolute; top: 58px; left: 72px; right: 72px; display: flex; justify-content: space-between;
    font: 400 17px/1 'DM', monospace; letter-spacing: 0.06em; text-transform: uppercase; }

  .title { position: absolute; top: 100px; left: 72px; font-size: 96px; line-height: 0.9;
    letter-spacing: -0.036em; font-weight: 400; font-stretch: 100%; white-space: nowrap; }
  .title > span { display: block; }
  .slab { display: inline-block; background: linear-gradient(var(--cobalt), var(--cobalt)) no-repeat;
    background-size: 100% 0.86em; background-position: 0 0.17em; color: var(--sand);
    padding: 0 0.08em 0 0.05em; margin-left: -0.05em; }
  .deep { padding-left: 106px; font-weight: 650; font-stretch: 75%; letter-spacing: -0.03em; }

  /* the hero's layer lines, then the waterline: sand above, cobalt below */
  .strata { position: absolute; left: 0; right: 0; bottom: 112px; display: flex; flex-direction: column; }
  .strata i { display: block; border-top: 1px solid var(--cobalt); }
  .band { position: absolute; left: 0; right: 0; bottom: 0; height: 112px;
    background: linear-gradient(to bottom, var(--cobalt), var(--deep)); color: var(--sand);
    display: flex; align-items: center; justify-content: space-between; padding: 0 72px; }
  .domain { font-size: 40px; font-weight: 560; font-stretch: 84%; letter-spacing: -0.03em; }
  .line { font: 400 17px/1.4 'DM', monospace; letter-spacing: 0.06em; text-transform: uppercase; opacity: 0.85; }
</style></head>
<body>
  <div class="top"><span>${site.name} · ${site.role}</span><span>000 m · Surface</span></div>
  <h1 class="title">
    <span>${a}</span>
    <span><span class="slab">${b}</span></span>
    <span class="deep">${c}</span>
    <span class="deep">${d}</span>
  </h1>
  <div class="strata">${[0.12, 0.2, 0.3, 0.42, 0.56]
    .map((o, i) => `<i style="opacity:${o};margin-top:${3 + i * 2}px"></i>`)
    .join('')}</div>
  <div class="band"><span class="domain">${domain}</span><span class="line">From the interface down to the database</span></div>
</body></html>`;

const browser = await puppeteer.launch({ executablePath: chrome, headless: true });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: SCALE });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, type: 'png' });
  console.log(`og: wrote ${out}`);
} finally {
  await browser.close();
}
