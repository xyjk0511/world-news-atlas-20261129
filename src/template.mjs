import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  EDITION_META,
  PALETTE,
  SPAIN_BAR,
  TAIWAN_BAR,
  UTC_TIMELINE,
  VISUAL_PANELS,
} from './stories.mjs';
import { buildWorldMapSvg } from './world-map.mjs';

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function loadImageDataUri(assetsDir, filename) {
  const pngName = filename.replace(/\.jpg$/i, '.png');
  const pngPath = join(assetsDir, pngName);
  try {
    const b64 = readFileSync(pngPath).toString('base64');
    return `data:image/png;base64,${b64}`;
  } catch {
    const filePath = join(assetsDir, filename);
    const b64 = readFileSync(filePath).toString('base64');
    return `data:image/jpeg;base64,${b64}`;
  }
}

function renderMiniBar(chartType) {
  if (chartType === 'spain') {
    const segs = SPAIN_BAR.segments
      .map((s) => `<span class="seg" style="width:${s.pct.toFixed(2)}%;background:${s.color}"></span>`)
      .join('');
    return `
      <div class="bar-row">
        <div class="true-bar">
          ${segs}
          <span class="true-tick" style="left:${SPAIN_BAR.majorityPct.toFixed(2)}%"></span>
        </div>
        <span class="bar-tag">176 MAJ.</span>
      </div>`;
  }
  if (chartType === 'taiwan') {
    const yesW = TAIWAN_BAR.yesPct.toFixed(2);
    const noW = (100 - TAIWAN_BAR.yesPct).toFixed(2);
    return `
      <div class="bar-row">
        <div class="true-bar">
          <span class="seg" style="width:${yesW}%;background:#0F766E"></span>
          <span class="seg" style="width:${noW}%;background:#94A3B8"></span>
          <span class="true-tick" style="left:50%"></span>
        </div>
        <span class="bar-tag">62% YES</span>
      </div>`;
  }
  return '';
}

function renderPanel(panel, assetsDir, mapSvg) {
  const mediaHtml = panel.isMap
    ? `<div class="panel-map">${mapSvg}</div>`
    : `<div class="panel-art"><img src="${loadImageDataUri(assetsDir, panel.imageFile)}" alt="${escapeHtml(panel.headline)}" /></div>`;
  const barHtml = renderMiniBar(panel.chart);
  return `
    <article class="visual-card" style="--accent:${panel.color}">
      <header class="card-bar">
        <span class="card-region">${escapeHtml(panel.region)}</span>
        <span class="card-num">${panel.id}</span>
      </header>
      ${mediaHtml}
      <div class="card-copy">
        <h2 class="card-title">${escapeHtml(panel.headline)}</h2>
        ${barHtml}
        <p class="card-line">${escapeHtml(panel.line1)}</p>
        <p class="card-line is-second">${escapeHtml(panel.line2)}</p>
      </div>
    </article>`;
}

export function buildInfographicHtml(assetsDir) {
  const mapSvg = buildWorldMapSvg(326, 152);
  const panelsHtml = VISUAL_PANELS.map((p) => renderPanel(p, assetsDir, mapSvg)).join('');
  const timelineHtml = UTC_TIMELINE.map(
    (t) =>
      `<div class="utc-item"><span class="utc-time">${escapeHtml(t.time)}</span><span class="utc-lbl">${escapeHtml(t.label)}</span></div>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(EDITION_META.masthead)}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: ${PALETTE.canvas};
    color: ${PALETTE.ink};
    font-family: 'Segoe UI', Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 8px 10px 7px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    background: ${PALETTE.canvas};
  }

  /* Band 1: Triple-Locked Date Masthead (70px) */
  .masthead {
    height: 70px;
    flex: 0 0 70px;
    background: ${PALETTE.navy};
    border-top: 4px solid ${PALETTE.crimson};
    border-bottom: 2px solid ${PALETTE.gold};
    padding: 0 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .brand-left { display: flex; flex-direction: column; gap: 3px; }
  .brand-title {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 38px;
    font-weight: 700;
    letter-spacing: 0.02em;
    color: #FFFFFF;
    line-height: 1;
  }
  .brand-sub {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: ${PALETTE.gold};
  }
  .date-badge {
    display: flex;
    align-items: center;
    gap: 10px;
    background: ${PALETTE.crimson};
    color: #FFFFFF;
    border-left: 5px solid ${PALETTE.gold};
    padding: 5px 14px 4px 12px;
  }
  .date-num {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 48px;
    font-weight: 700;
    line-height: 0.84;
    color: #FFFFFF;
    letter-spacing: -0.02em;
  }
  .date-stack { display: flex; flex-direction: column; gap: 2px; }
  .date-day {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.09em;
    color: ${PALETTE.gold};
    line-height: 1;
  }
  .date-month {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: #FFFFFF;
    line-height: 1;
  }

  /* Band 2: Bold 29 NOV UTC Chronology Strip (28px) */
  .utc-strip {
    height: 28px;
    flex: 0 0 28px;
    background: ${PALETTE.navyMid};
    padding: 0 10px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .utc-badge {
    flex: 0 0 auto;
    background: ${PALETTE.gold};
    color: ${PALETTE.navy};
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.4px;
    font-weight: 700;
    letter-spacing: 0.06em;
    padding: 2px 8px;
    border-radius: 2px;
  }
  .utc-track {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    min-width: 0;
  }
  .utc-item { display: flex; align-items: baseline; gap: 4px; white-space: nowrap; }
  .utc-time {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 12.6px;
    font-weight: 700;
    color: ${PALETTE.gold};
  }
  .utc-lbl { font-size: 12.2px; font-weight: 700; color: #FFFFFF; }

  /* Band 3: 3x3 PURE VISUAL POSTER GRID (874px -> 9 massive 329x286px panels, ZERO tiny lists!) */
  .poster-grid {
    flex: 1 1 auto;
    min-height: 0;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: 7px;
  }
  .visual-card {
    background: ${PALETTE.card};
    border: 1.2px solid ${PALETTE.border};
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .card-bar {
    height: 24px;
    flex: 0 0 24px;
    background: var(--accent);
    color: #FFFFFF;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .card-region {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 12.2px;
    font-weight: 700;
    letter-spacing: 0.07em;
  }
  .card-num {
    width: 17px;
    height: 17px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.25);
    color: #FFFFFF;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.4px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .panel-art {
    height: 150px;
    flex: 0 0 150px;
    overflow: hidden;
    background: #E2E8F0;
    border-bottom: 1px solid ${PALETTE.border};
  }
  .panel-art img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .panel-map {
    height: 150px;
    flex: 0 0 150px;
    overflow: hidden;
    background: ${PALETTE.sea};
    border-bottom: 1px solid ${PALETTE.border};
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .panel-map svg { display: block; width: 100%; height: 150px; }

  .card-copy {
    flex: 1 1 auto;
    padding: 6px 10px 6px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2px;
    background: ${PALETTE.card};
    min-height: 0;
    overflow: hidden;
  }
  .card-title {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 19.6px;
    font-weight: 700;
    line-height: 1.06;
    color: ${PALETTE.ink};
    white-space: nowrap;
    overflow: hidden;
  }
  .bar-row {
    display: flex;
    align-items: center;
    gap: 7px;
  }
  .true-bar {
    flex: 1 1 auto;
    height: 8px;
    display: flex;
    position: relative;
    background: #DCE3EC;
    overflow: hidden;
  }
  .true-bar .seg { height: 100%; display: block; }
  .true-tick {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 2px;
    background: #FFFFFF;
    box-shadow: 0 0 0 0.6px #081220;
  }
  .bar-tag {
    flex: 0 0 auto;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11px;
    font-weight: 700;
    color: var(--accent);
    white-space: nowrap;
  }
  .card-line {
    font-size: 13.8px;
    font-weight: 700;
    line-height: 1.18;
    color: ${PALETTE.body};
    white-space: nowrap;
    overflow: hidden;
  }
  .card-line.is-second {
    padding-top: 3px;
    border-top: 1px solid #E2E8F0;
    color: #1E293B;
  }

  /* Band 4: Crisp Editorial Footer (19px) */
  .footer {
    height: 19px;
    flex: 0 0 19px;
    border-top: 1.2px solid ${PALETTE.border};
    padding: 2px 2px 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.6px;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: ${PALETTE.muted};
  }
  .footer-right { color: ${PALETTE.ink}; font-weight: 700; }
</style>
</head>
<body>
  <main class="page">
    <header class="masthead">
      <div class="brand-left">
        <h1 class="brand-title">${escapeHtml(EDITION_META.masthead)}</h1>
        <p class="brand-sub">${escapeHtml(EDITION_META.subLabel)}</p>
      </div>
      <div class="date-badge">
        <span class="date-num">${escapeHtml(EDITION_META.dayNumber)}</span>
        <div class="date-stack">
          <span class="date-day">${escapeHtml(EDITION_META.weekday)}</span>
          <span class="date-month">${escapeHtml(EDITION_META.monthYear)}</span>
        </div>
      </div>
    </header>

    <section class="utc-strip" aria-label="Sunday 29 November UTC chronology">
      <span class="utc-badge">29 NOV UTC</span>
      <div class="utc-track">${timelineHtml}</div>
    </section>

    <section class="poster-grid" aria-label="Nine visual editorial panels covering 25 verified world stories across six continents">
      ${panelsHtml}
    </section>

    <footer class="footer">
      <span>${escapeHtml(EDITION_META.footerSources)}</span>
      <span class="footer-right">${escapeHtml(EDITION_META.verifiedAt)}</span>
    </footer>
  </main>
</body>
</html>`;
}
