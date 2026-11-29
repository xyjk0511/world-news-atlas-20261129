import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  DISPATCH_STORIES,
  EDITION_META,
  KEY_FIGURES,
  LEAD_STORIES,
  MAP_LEGEND,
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
  const dispatchesHtml = DISPATCH_STORIES.map(renderDispatchItem).join('');
  const mapSvg = buildWorldMapSvg(364, 212);
  const legendHtml = MAP_LEGEND.map(
    (item) =>
      `<span class="legend-chip"><i style="background:${item.color}"></i>${escapeHtml(item.label)}</span>`
  ).join('');
  const kpiHtml = KEY_FIGURES.map(
    (k) => `
      <div class="kpi-box" style="--kcolor:${k.color}">
        <div class="kpi-val">${escapeHtml(k.val)}</div>
        <div class="kpi-lbl">${escapeHtml(k.lbl)}</div>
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
    padding: 8px 9px 7px;
    display: flex;
    flex-direction: column;
    gap: 7px;
    background: #F4EFE4;
    border: 1px solid #C8BFA8;
  }

  /* Band 1: Bold Masthead */
  .masthead {
    height: 76px;
    flex: 0 0 76px;
    background: #101E33;
    border-top: 4px solid #C83E2B;
    border-bottom: 2.5px solid #D99B26;
    padding: 0 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .brand-title {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 40px;
    font-weight: 700;
    letter-spacing: 0.04em;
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
    padding: 8px 15px 6px 13px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 27px;
    font-weight: 700;
    letter-spacing: 0.04em;
    line-height: 1;
  }

  /* Band 2: 6 Large Illustrated Lead Cards (2x3) */
  .lead-grid {
    height: 468px;
    flex: 0 0 468px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 7px;
  }
  .lead-card {
    background: #FFFFFF;
    border: 1.2px solid #C6BCA7;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .lead-bar {
    height: 22px;
    flex: 0 0 22px;
    background: var(--accent);
    color: #FFFFFF;
    padding: 0 9px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .lead-region {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.4px;
    font-weight: 700;
    letter-spacing: 0.07em;
  }
  .lead-num {
    width: 17px;
    height: 17px;
    border-radius: 50%;
    background: #101E33;
    border: 1.4px solid #FFFFFF;
    color: #FFFFFF;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.2px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .lead-art {
    height: 132px;
    flex: 0 0 132px;
    overflow: hidden;
    background: #14253D;
  }
  .lead-art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .lead-copy {
    flex: 1;
    padding: 6px 9px 5px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
    overflow: hidden;
  }
  .lead-title {
    font-family: Georgia, Cambria, serif;
    font-size: 17.4px;
    font-weight: 700;
    letter-spacing: -0.015em;
    line-height: 1.1;
    color: #0D1B2E;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .lead-summary {
    font-size: 12.1px;
    font-weight: 600;
    line-height: 1.24;
    color: #1F2F42;
  }

  /* Band 3: Bottom Atlas + KPI Grid (left) & 14 Crisp Dispatches (right) */
  .lower-band {
    flex: 1;
    display: grid;
    grid-template-columns: 366px 1fr;
    gap: 7px;
    overflow: hidden;
  }
  .left-col {
    display: flex;
    flex-direction: column;
    gap: 7px;
    overflow: hidden;
  }
  .map-box {
    background: #101E33;
    border: 1.5px solid #101E33;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .map-head {
    height: 21px;
    flex: 0 0 21px;
    padding: 0 9px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.6px;
    font-weight: 700;
    letter-spacing: 0.07em;
    color: #FBF8F1;
  }
  .map-head .gold { color: #F0C35A; }
  .map-body {
    height: 212px;
    flex: 0 0 212px;
    line-height: 0;
    overflow: hidden;
  }
  .map-body svg { display: block; width: 364px; height: 212px; }
  .map-legend {
    height: 21px;
    flex: 0 0 21px;
    background: #101E33;
    padding: 0 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .legend-chip {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9.6px;
    font-weight: 700;
    color: #E3EAF2;
  }
  .legend-chip i {
    width: 7.5px;
    height: 7.5px;
    border-radius: 50%;
    display: inline-block;
  }

  .kpi-grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 6px;
  }
  .kpi-box {
    background: #FFFFFF;
    border: 1.2px solid #C6BCA7;
    border-top: 3.5px solid var(--kcolor);
    padding: 6px 9px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2px;
    overflow: hidden;
  }
  .kpi-val {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 24px;
    font-weight: 700;
    line-height: 1;
    color: var(--kcolor);
  }
  .kpi-lbl {
    font-size: 11.4px;
    font-weight: 700;
    line-height: 1.18;
    color: #1F2F42;
  }

  /* Right Column: 14 Crisp 2-Line Global Dispatches (2 cols x 7 rows) */
  .dispatch-panel {
    background: #FFFFFF;
    border: 1.2px solid #C6BCA7;
    border-top: 3.5px solid #101E33;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .dispatch-header {
    height: 22px;
    flex: 0 0 22px;
    background: #EDE7D9;
    border-bottom: 1px solid #D2C8B3;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #101E33;
  }
  .dispatch-grid {
    flex: 1;
    padding: 5px 8px;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(7, 1fr);
    column-gap: 9px;
    row-gap: 4px;
    overflow: hidden;
  }
  .dispatch-item {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    border-bottom: 1px dotted #DBD2C0;
    padding-bottom: 2px;
    overflow: hidden;
  }
  .dispatch-item:nth-last-child(-n+2) {
    border-bottom: none;
    padding-bottom: 0;
  }
  .d-pin {
    flex: 0 0 19px;
    height: 19px;
    border-radius: 50%;
    background: var(--accent);
    color: #FFFFFF;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.4px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-top: 2px;
  }
  .d-body {
    flex: 1;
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
    text-overflow: ellipsis;
  }
  .d-place {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.2px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: var(--accent);
    flex-shrink: 0;
  }
  .d-title {
    font-family: Georgia, Cambria, serif;
    font-size: 13px;
    font-weight: 700;
    color: #0D1B2E;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .d-detail {
    font-size: 11.1px;
    font-weight: 600;
    line-height: 1.2;
    color: #2A3A4D;
  }

  /* Band 4: Clean Wire Colophon */
  .footer {
    height: 16px;
    flex: 0 0 16px;
    border-top: 1px solid #C8BFA8;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: #364556;
  }
</style>
</head>
<body>
  <main class="page">
    <header class="masthead">
      <div class="brand-left">
        <h1 class="brand-title">${escapeHtml(EDITION_META.masthead)}</h1>
        <div class="brand-sub">${escapeHtml(EDITION_META.subLabel)}</div>
      </div>
      <div class="date-pill">${escapeHtml(EDITION_META.dateLabel)}</div>
    </header>

    <section class="lead-grid">${leadsHtml}</section>

    <section class="lower-band">
      <div class="left-col">
        <div class="map-box">
          <div class="map-head">
            <span>GLOBAL DISPATCH MAP</span>
            <span class="gold">20 LOCATIONS · 6 CONTINENTS</span>
          </div>
          <div class="map-body">${mapSvg}</div>
          <div class="map-legend">${legendHtml}</div>
        </div>
        <div class="kpi-grid">${kpiHtml}</div>
      </div>

      <section class="dispatch-panel">
        <header class="dispatch-header">
          <span>AROUND THE WORLD · CONFIRMED &amp; LIVE DISPATCHES</span>
          <span>PINS 7–20</span>
        </header>
        <div class="dispatch-grid">${dispatchesHtml}</div>
      </section>
    </section>

    <footer class="footer">${escapeHtml(EDITION_META.footerLine)}</footer>
  </main>
</body>
</html>`;
}
