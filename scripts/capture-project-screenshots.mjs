import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import http from 'node:http';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, '../public/images/projects');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Simple static file server helper
function serveStatic(rootPath, port) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let filePath = path.join(rootPath, req.url === '/' ? 'index.html' : req.url.split('?')[0]);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      }

      if (!fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      const contentTypes = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.svg': 'image/svg+xml',
      };

      res.writeHead(200, { 'Content-Type': contentTypes[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });

    server.listen(port, () => resolve(server));
  });
}

async function capture() {
  console.log('Launching Chromium for project screenshot captures...');
  const executablePath = '/Users/suresh-3x/Library/Caches/ms-playwright/chromium-1200/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
  const browser = await chromium.launch({
    executablePath: fs.existsSync(executablePath) ? executablePath : undefined,
    headless: true,
  });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2, // High DPI
  });
  const page = await context.newPage();

  // 1. Revamp Engine (already running on port 8085)
  console.log('Capturing Revamp Engine from http://127.0.0.1:8085...');
  try {
    await page.goto('http://127.0.0.1:8085', { waitUntil: 'networkidle', timeout: 8000 });
    await page.screenshot({ path: path.join(outDir, 'revamp-engine.png'), fullPage: false });
    console.log('Captured revamp-engine.png');
  } catch (err) {
    console.warn('Could not capture running revamp engine:', err.message);
  }

  // 2. APEX OHOL v8 (from /Users/suresh-3x/apex-ohol/frontend)
  console.log('Capturing APEX OHOL v8 from local frontend...');
  const apexDir = '/Users/suresh-3x/apex-ohol/frontend';
  if (fs.existsSync(apexDir)) {
    const apexServer = await serveStatic(apexDir, 8091);
    try {
      await page.goto('http://127.0.0.1:8091', { waitUntil: 'load', timeout: 8000 });
      await page.waitForTimeout(1000);
      await page.screenshot({ path: path.join(outDir, 'apex-ohol.png'), fullPage: false });
      console.log('Captured apex-ohol.png');
    } catch (err) {
      console.warn('Error capturing apex-ohol:', err.message);
    }
    apexServer.close();
  }

  // Every image this script writes is a capture of the running system.
  // Projects with no real screenshot use a diagram cover (public/images/projects/*-cover.svg);
  // do not draw mock-ups here.

  await browser.close();
  console.log('Screenshots written to public/images/projects.');
}

capture().catch((err) => {
  console.error('Fatal error capturing screenshots:', err);
  process.exit(1);
});
