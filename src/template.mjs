import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  DISPATCH_STORIES,
  EDITION_META,
  KEY_FIGURES,
  LEAD_STORIES,
  MAP_LEGEND,
  UTC_TIMELINE,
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

function renderLeadCard(story, assetsDir) {
  const src = loadImageDataUri(assetsDir, story.imageFile);
  return `
    <article class="lead-card" style="--accent:${story.color}">
      <header class="lead-bar">
        <span class="lead-region">${escapeHtml(story.region)}</span>
        <span class="lead-num">${story.id}</span>
      </header>
      <div class="lead-art">
        <img src="${src}" alt="${escapeHtml(story.headline)}" />
      </div>
      <div class="lead-copy">
        <h2 class="lead-title">${escapeHtml(story.headline)}</h2>
        <p class="lead-summary">${escapeHtml(story.summary)}</p>
      </div>
    </article>`;
}

function renderDispatchItem(story) {
  return `
    <article class="dispatch-item" style="--accent:${story.color}">
      <span class="d-pin">${story.id}</span>
      <div class="d-body">
        <div class="d-head">
          <span class="d-place">${escapeHtml(story.place)}</span>
          <span class="d-title">${escapeHtml(story.headline)}</span>
        </div>
        <p class="d-detail">${escapeHtml(story.detail)}</p>
      </div>
    </article>`;
}

export function buildInfographicHtml(assetsDir) {
  const leadsHtml = LEAD_STORIES.map((s) => renderLeadCard(s, assetsDir)).join('');
  const timelineHtml = UTC_TIMELINE.map(
    (t) =>
      `<div class="utc-item"><span class="utc-time">${escapeHtml(t.time)}</span><span class="utc-lbl">${escapeHtml(t.label)}</span></div>`
  ).join('');
  const dispatchesHtml = DISPATCH_STORIES.map(renderDispatchItem).join('');
  const mapSvg = buildWorldMapSvg(364, 196);
  const legendHtml = MAP_LEGEND.map(
    (item) =>
      `<span class="legend-chip"><i style="background:${item.color}"></i>${escapeHtml(item.label)}</span>`
  ).join('');
  const kpiHtml = KEY_FIGURES.map(
    (k) => `
      <div class="kpi-box" style="--kcolor:${k.color}">
        <div class="kpi-val">${escapeHtml(k.val)}</div>
        <div class="kpi-lbl">${escapeHtml(k.lbl)}</div>
        <div class="kpi-bar"><i style="width:${k.pct}%;background:${k.color}"></i></div>
      </div>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(EDITION_META.masthead)} — ${escapeHtml(EDITION_META.dateLabel)}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F4EFE4;
    color: #0E1B2D;
    font-family: 'Segoe UI', Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 7px 9px 6px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    background: #F4EFE4;
    border: 1px solid #C8BFA8;
  }

  /* Band 1: Bold Masthead */
  .masthead {
    height: 68px;
    flex: 0 0 68px;
    background: #101E33;
    border-top: 4px solid #C83E2B;
    border-bottom: 2px solid #D99B26;
    padding: 0 15px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .brand-title {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 36px;
    font-weight: 700;
    letter-spacing: 0.03em;
    color: #FBF8F1;
    line-height: 1;
  }
  .brand-sub {
    margin-top: 3px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.4px;
    font-weight: 600;
    letter-spacing: 0.06em;
    color: #ECC56B;
  }
  .date-pill {
    background: #C83E2B;
    color: #FFFFFF;
    border-left: 5px solid #F0C35A;
    padding: 7px 14px 5px 12px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 25.5px;
    font-weight: 700;
    letter-spacing: 0.04em;
    line-height: 1;
    white-space: nowrap;
  }

  /* Band 2: Bold 300px-Legible Sunday UTC Chronology Strip */
  .utc-strip {
    height: 31px;
    flex: 0 0 31px;
    background: #1A2C44;
    border: 1px solid #101E33;
    padding: 0 10px;
    display: flex;
    align-items: center;
    gap: 9px;
  }
  .utc-badge {
    flex: 0 0 auto;
    background: #D99B26;
    color: #101E33;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.8px;
    font-weight: 700;
    letter-spacing: 0.06em;
    padding: 2px 7px;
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
  .utc-item {
    display: flex;
    align-items: baseline;
    gap: 4px;
    white-space: nowrap;
  }
  .utc-time {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.4px;
    font-weight: 700;
    color: #F2C96B;
  }
  .utc-lbl {
    font-size: 11px;
    font-weight: 600;
    color: #F7FAFD;
  }

  /* Band 3: 6 Large Illustrated Lead Cards (2x3) */
  .lead-grid {
    height: 432px;
    flex: 0 0 432px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 6px;
  }
  .lead-card {
    background: #FFFFFF;
    border: 1.2px solid #C6BCA7;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .lead-bar {
    height: 21px;
    flex: 0 0 21px;
    background: var(--accent);
    color: #FFFFFF;
    padding: 0 9px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .lead-region {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.2px;
    font-weight: 700;
    letter-spacing: 0.07em;
  }
  .lead-num {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.25);
    color: #FFFFFF;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.6px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .lead-art {
    height: 120px;
    flex: 0 0 120px;
    overflow: hidden;
    background: #E8E1D1;
    border-bottom: 1px solid #DDD4C1;
  }
  .lead-art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .lead-copy {
    flex: 1 1 auto;
    padding: 5px 10px 5px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
    background: #FFFFFF;
  }
  .lead-title {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 17px;
    font-weight: 700;
    line-height: 1.12;
    color: #0B192C;
    white-space: nowrap;
    overflow: hidden;
  }
  .lead-summary {
    font-size: 11.9px;
    font-weight: 500;
    line-height: 1.24;
    color: #1A2B40;
  }

  /* Band 4: Bottom 2-Column Powerhouse (Map+KPIs | 16 Crisp Dispatches) */
  .lower-band {
    flex: 1 1 auto;
    min-height: 0;
    display: grid;
    grid-template-columns: 366px 1fr;
    gap: 7px;
  }
  .left-col {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
  }
  .map-box {
    flex: 0 0 236px;
    background: #FFFFFF;
    border: 1.2px solid #C6BCA7;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .panel-hdr {
    height: 21px;
    flex: 0 0 21px;
    background: #101E33;
    color: #FBF8F1;
    padding: 0 9px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
  }
  .panel-sub {
    color: #ECC56B;
    font-size: 10px;
  }
  .map-wrap {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #CDE0EC;
  }
  .map-wrap svg { display: block; width: 364px; height: 196px; }
  .map-legend {
    height: 19px;
    flex: 0 0 19px;
    background: #F7F3EA;
    border-top: 1px solid #DDD5C4;
    padding: 0 7px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .legend-chip {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9.8px;
    font-weight: 700;
    color: #162438;
  }
  .legend-chip i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    display: inline-block;
  }

  /* 4 Big 300px-Legible Continental KPI Cards with Data Bars */
  .kpi-grid {
    flex: 1 1 auto;
    min-height: 0;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    gap: 6px;
  }
  .kpi-box {
    background: #FFFFFF;
    border: 1.2px solid #C6BCA7;
    border-top: 3.5px solid var(--kcolor);
    padding: 7px 9px 6px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }
  .kpi-val {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 23px;
    font-weight: 700;
    line-height: 1;
    color: var(--kcolor);
    letter-spacing: 0.01em;
  }
  .kpi-lbl {
    font-size: 11px;
    font-weight: 600;
    line-height: 1.2;
    color: #18293E;
  }
  .kpi-bar {
    height: 6px;
    background: #EAE4D7;
    border-radius: 2px;
    overflow: hidden;
  }
  .kpi-bar i {
    display: block;
    height: 100%;
    border-radius: 2px;
  }

  /* Right Column: 16 Spacious High-Contrast Dispatches (2x8) */
  .dispatch-panel {
    background: #FFFFFF;
    border: 1.2px solid #C6BCA7;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-height: 0;
  }
  .dispatch-grid {
    flex: 1 1 auto;
    min-height: 0;
    padding: 5px 10px 5px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: repeat(8, 1fr);
    column-gap: 12px;
    row-gap: 2px;
  }
  .dispatch-item {
    display: flex;
    align-items: center;
    gap: 6px;
    border-bottom: 1px solid #EAE4D7;
    padding: 2px 0;
    min-width: 0;
    overflow: hidden;
  }
  .dispatch-item:nth-last-child(-n+2) {
    border-bottom: none;
  }
  .d-pin {
    flex: 0 0 18px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--accent);
    color: #FFFFFF;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .d-body {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .d-head {
    display: flex;
    align-items: baseline;
    gap: 5px;
    white-space: nowrap;
    overflow: hidden;
  }
  .d-place {
    flex: 0 0 auto;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.2px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: var(--accent);
  }
  .d-title {
    flex: 1 1 auto;
    min-width: 0;
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 12.6px;
    font-weight: 700;
    color: #0B192C;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .d-detail {
    font-size: 11px;
    font-weight: 500;
    line-height: 1.18;
    color: #1D2D40;
  }

  /* Band 5: Clean Wire-Sources Footer */
  .footer {
    height: 19px;
    flex: 0 0 19px;
    border-top: 1.2px solid #BFB59F;
    padding: 3px 2px 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9.8px;
    font-weight: 600;
    letter-spacing: 0.05em;
    color: #2B3B4E;
  }
  .footer-right {
    color: #101E33;
    font-weight: 700;
  }
</style>
</head>
<body>
  <main class="page">
    <header class="masthead">
      <div class="brand-left">
        <h1 class="brand-title">${escapeHtml(EDITION_META.masthead)}</h1>
        <p class="brand-sub">${escapeHtml(EDITION_META.subLabel)}</p>
      </div>
      <div class="date-pill">${escapeHtml(EDITION_META.dateLabel)}</div>
    </header>

    <section class="utc-strip" aria-label="Sunday 29 November UTC chronology">
      <span class="utc-badge">29 NOV UTC</span>
      <div class="utc-track">${timelineHtml}</div>
    </section>

    <section class="lead-grid" aria-label="Six illustrated global lead stories">
      ${leadsHtml}
    </section>

    <section class="lower-band" aria-label="World dispatch map, key figures, and 16 global dispatches">
      <div class="left-col">
        <div class="map-box">
          <div class="panel-hdr">
            <span>GLOBAL DISPATCH MAP</span>
            <span class="panel-sub">22 SETTLED STORIES</span>
          </div>
          <div class="map-wrap">${mapSvg}</div>
          <div class="map-legend">${legendHtml}</div>
        </div>
        <div class="kpi-grid">${kpiHtml}</div>
      </div>

      <div class="dispatch-panel">
        <div class="panel-hdr">
          <span>GLOBAL DISPATCHES · ALL 6 CONTINENTS</span>
          <span class="panel-sub">PINS 7–22 · CONFIRMED 29 NOV</span>
        </div>
        <div class="dispatch-grid">${dispatchesHtml}</div>
      </div>
    </section>

    <footer class="footer">
      <span>${escapeHtml(EDITION_META.footerLine)}</span>
      <span class="footer-right">EDITION: 29 NOVEMBER 2026</span>
    </footer>
  </main>
</body>
</html>`;
}
