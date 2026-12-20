// Draws the share card (public/og-image.png): the picture LinkedIn, Slack and
// WhatsApp show when the site's link is pasted. The words and numbers come from
// the content files, in the site's own type and colours, so the card says what
// the homepage says. Run it again after changing the hero:
//   node scripts/generate-og-image.mjs
// Add --icon to redraw the apple touch icon too (that one loads a web font).
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, '../public');

const read = (name) => JSON.parse(fs.readFileSync(path.resolve(__dirname, `../content/${name}.json`), 'utf8'));
const font = (file) => fs.readFileSync(path.resolve(__dirname, '../src/assets/fonts', file)).toString('base64');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function generateOGImage() {
  const profile = read('profile');
  const { hero } = read('home');
  const current = read('experience').roles.find((r) => !r.endYear);

  const stats = (items) => items.slice(0, 2).map(({ value, label }) => `
          <div class="stat"><div class="stat__value">${esc(value)}</div><div class="stat__label">${esc(label)}</div></div>`).join('');

  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 2, // High DPI for crisp rendering
  });

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    @font-face { font-family: 'Geist'; font-weight: 100 900; src: url(data:font/woff2;base64,${font('geist-latin-wght-normal.woff2')}) format('woff2-variations'); }
    @font-face { font-family: 'Geist Mono'; font-weight: 100 900; src: url(data:font/woff2;base64,${font('geist-mono-latin-wght-normal.woff2')}) format('woff2-variations'); }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1200px;
      height: 630px;
      padding: 54px 64px;
      display: flex;
      flex-direction: column;
      background: #090b0c;
      font-family: 'Geist', sans-serif;
      color: #eef1f0;
      -webkit-font-smoothing: antialiased;
    }
    .bar { display: flex; align-items: center; justify-content: space-between; font-size: 19px; color: #cdd3d1; }
    .status { display: flex; align-items: center; gap: 12px; }
    .dot { width: 10px; height: 10px; border-radius: 50%; background: #4fe3c1; }
    .site { font-family: 'Geist Mono', monospace; font-size: 17px; color: #98a19e; }
    h1 { margin-top: 30px; font-size: 122px; font-weight: 600; letter-spacing: -0.055em; line-height: 1; }
    .lead { margin-top: 22px; max-width: 980px; font-size: 26px; line-height: 1.38; letter-spacing: -0.01em; color: #98a19e; }
    .lead b { font-weight: 500; color: #eef1f0; }
    .proof { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: auto; }
    .cell { padding: 24px 28px 22px; border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 20px; background: #0f1213; }
    .cell__label { font-size: 16px; color: #98a19e; }
    .cell__title { margin-top: 4px; font-size: 23px; font-weight: 600; letter-spacing: -0.025em; }
    .stats { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 20px; }
    .stat__value { font-size: 38px; font-weight: 560; letter-spacing: -0.045em; line-height: 1.1; }
    .stat__label { margin-top: 3px; font-size: 16px; color: #98a19e; }
  </style>
</head>
<body>
  <div class="bar">
    <div class="status"><span class="dot"></span>${esc(hero.status)}</div>
    <div class="site">${esc(profile.portfolio.replace(/^https?:\/\//, ''))}</div>
  </div>

  <h1>${esc(profile.name)}</h1>
  <p class="lead"><b>${esc(hero.leadPrefix)}</b> ${esc(profile.tagline)}</p>

  <div class="proof">
    <div class="cell">
      <div class="cell__label">${esc(hero.now.label)}</div>
      <div class="cell__title">${esc(current.company)}, ${esc(hero.now.titleSuffix)}</div>
      <div class="stats">${stats(hero.now.stats)}
      </div>
    </div>
    <div class="cell">
      <div class="cell__label">${esc(hero.largest.label)}</div>
      <div class="cell__title">${esc(hero.largest.title)}</div>
      <div class="stats">${stats(hero.largest.stats)}
      </div>
    </div>
  </div>
</body>
</html>`;

  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);

  const ogPath = path.join(publicDir, 'og-image.png');
  await page.screenshot({ path: ogPath, type: 'png' });
  console.log(`Generated OG Image: ${ogPath}`);

  if (process.argv.includes('--icon')) {
    // Generate apple-touch-icon (180x180)
    const iconPage = await browser.newPage({
      viewport: { width: 180, height: 180 },
      deviceScaleFactor: 2,
    });

    const iconHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@800&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 180px;
      height: 180px;
      background: #0d1117;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 36px;
      border: 3px solid rgba(88, 166, 255, 0.3);
      overflow: hidden;
    }
    .monogram {
      font-family: 'JetBrains Mono', monospace;
      font-size: 80px;
      font-weight: 800;
      color: #58a6ff;
      letter-spacing: -2px;
      text-shadow: 0 0 20px rgba(88, 166, 255, 0.4);
    }
  </style>
</head>
<body>
  <div class="monogram">SB</div>
</body>
</html>`;

    await iconPage.setContent(iconHtml, { waitUntil: 'networkidle' });
    await iconPage.evaluate(() => document.fonts.ready);

    const iconPath = path.join(publicDir, 'apple-touch-icon.png');
    await iconPage.screenshot({ path: iconPath, type: 'png' });
    console.log(`Generated Apple Touch Icon: ${iconPath}`);
  }

  await browser.close();
}

generateOGImage().catch((err) => {
  console.error(err);
  process.exit(1);
});
