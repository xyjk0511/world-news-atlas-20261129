import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildInfographicHtml } from './template.mjs';

const require = createRequire(import.meta.url);

function loadPlaywright() {
  const candidates = [
    'playwright',
    'C:/Users/55093/node_modules/playwright',
    'playwright-core',
    'C:/Users/55093/node_modules/playwright-core',
  ];
  for (const mod of candidates) {
    try {
      return require(mod);
    } catch {
      // try next candidate
    }
  }
  throw new Error('Playwright module not found');
}

function findChromeExecutable() {
  const paths = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ];
  return paths.find((p) => existsSync(p));
}

async function runDomAudit(page) {
  return page.evaluate(() => {
    const selectors = [
      '.page',
      '.masthead',
      '.utc-strip',
      '.lead-card',
      '.lead-copy',
      '.lead-title',
      '.side-card',
      '.side-copy',
      '.side-title',
      '.data-box',
      '.dispatch-col',
      '.dispatch-item',
      '.d-head',
      '.d-title',
      '.d-detail',
      '.footer',
    ];
    const clipped = [];
    for (const sel of selectors) {
      const nodes = document.querySelectorAll(sel);
      nodes.forEach((el, idx) => {
        const overflowY = el.scrollHeight - el.clientHeight;
        const overflowX = el.scrollWidth - el.clientWidth;
        if (overflowY > 1 || overflowX > 1) {
          clipped.push({
            selector: `${sel}[${idx}]`,
            overflowX,
            overflowY,
            scrollH: el.scrollHeight,
            clientH: el.clientHeight,
            text: (el.textContent ?? '').trim().slice(0, 60),
          });
        }
      });
    }

    const pageRect = document.querySelector('.page').getBoundingClientRect();
    const outOfBounds = [];
    document.querySelectorAll('.lead-card, .map-box, .kpi-box, .dispatch-panel, .footer').forEach((el, idx) => {
      const r = el.getBoundingClientRect();
      if (r.right > pageRect.right + 0.5 || r.bottom > pageRect.bottom + 0.5) {
        outOfBounds.push({
          idx,
          cls: el.className,
          right: Math.round(r.right),
          bottom: Math.round(r.bottom),
        });
      }
    });

    return { clipped, outOfBounds };
  });
}

async function main() {
  const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const cleanAssets = resolve(rootDir, '..', 'assets_clean');
  const assetsDir = existsSync(cleanAssets) ? cleanAssets : resolve(rootDir, '..', 'assets');
  const scratchDir = resolve(rootDir, '..', 'preview');
  const outputPath = resolve(rootDir, 'entry.png');
  const htmlPath = resolve(scratchDir, 'infographic.html');

  mkdirSync(scratchDir, { recursive: true });
  const html = buildInfographicHtml(assetsDir);
  writeFileSync(htmlPath, html, 'utf8');

  const { chromium } = loadPlaywright();
  const executablePath = findChromeExecutable();

  const browser = await chromium.launch({
    headless: true,
    executablePath,
    args: [
      '--disable-gpu',
      '--no-sandbox',
      '--font-render-hinting=none',
      '--disable-dev-shm-usage',
      '--num-raster-threads=2',
      '--renderer-process-limit=2',
    ],
  });

  try {
    const context = await browser.newContext({
      viewport: { width: 1024, height: 1024 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);

    const audit = await runDomAudit(page);
    console.log('DOM Audit:', JSON.stringify(audit, null, 2));

    await page.screenshot({
      path: outputPath,
      type: 'png',
      clip: { x: 0, y: 0, width: 1024, height: 1024 },
      animations: 'disabled',
    });

    const bytes = statSync(outputPath).size;
    const sha256 = createHash('sha256').update(readFileSync(outputPath)).digest('hex');
    console.log(`Rendered ${outputPath}: ${bytes} bytes (${(bytes / 1024).toFixed(1)} KiB), sha256=${sha256}`);

    if (audit.clipped.length > 0 || audit.outOfBounds.length > 0) {
      process.exitCode = 2;
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
