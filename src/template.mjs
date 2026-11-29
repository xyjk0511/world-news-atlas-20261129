import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  DATA_BARS,
  DISPATCH_COLUMNS,
  EDITION_META,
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

function renderTopLeadCard(story, assetsDir) {
  const src = loadImageDataUri(assetsDir, story.imageFile);
  return `
    <article class="lead-card" style="--accent:${story.color}">
      <header class="card-bar">
        <span class="card-region">${escapeHtml(story.region)}</span>
        <span class="card-num">${story.id}</span>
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

function renderSideLeadCard(story, assetsDir) {
  const src = loadImageDataUri(assetsDir, story.imageFile);
  return `
    <article class="side-card" style="--accent:${story.color}">
      <header class="card-bar">
        <span class="card-region">${escapeHtml(story.region)}</span>
        <span class="card-num">${story.id}</span>
      </header>
      <div class="side-art">
        <img src="${src}" alt="${escapeHtml(story.headline)}" />
      </div>
      <div class="side-copy">
        <h2 class="side-title">${escapeHtml(story.headline)}</h2>
        <p class="side-summary">${escapeHtml(story.summary)}</p>
      </div>
    </article>`;
}

function renderDataBars() {
  return DATA_BARS.map(
    (b) => `
      <div class="bar-row">
        <div class="bar-top">
          <span class="bar-lbl">${escapeHtml(b.label)}</span>
          <span class="bar-val" style="color:${b.color}">${escapeHtml(b.valueText)}</span>
        </div>
        <div class="bar-track">
          <div class="bar-half"></div>
          <div class="bar-fill" style="width:${b.pct}%;background:${b.color}"></div>
        </div>
      </div>`
  ).join('');
}

function renderDispatchColumn(sections) {
  const sectionsHtml = sections
    .map(
      (sec) => `
      <section class="region-group">
        <div class="region-hdr" style="background:${sec.color}">
          <span>${escapeHtml(sec.title)}</span>
          <span class="region-cnt">${sec.items.length}</span>
        </div>
        <div class="region-list">
          ${sec.items
            .map(
              (item) => `
            <article class="dispatch-item" style="--accent:${item.color}">
              <span class="d-pin">${item.id}</span>
              <div class="d-body">
                <div class="d-head">
                  <span class="d-place">${escapeHtml(item.place)}</span>
                  <span class="d-title">${escapeHtml(item.headline)}</span>
                </div>
                <p class="d-detail">${escapeHtml(item.detail)}</p>
              </div>
            </article>`
            )
            .join('')}
        </div>
      </section>`
    )
    .join('');

  return `<div class="dispatch-col">${sectionsHtml}</div>`;
}

export function buildInfographicHtml(assetsDir) {
  const topLeads = LEAD_STORIES.filter((s) => s.slot === 'top')
    .map((s) => renderTopLeadCard(s, assetsDir))
    .join('');
  const sideLeads = LEAD_STORIES.filter((s) => s.slot === 'side')
    .map((s) => renderSideLeadCard(s, assetsDir))
    .join('');
  const timelineHtml = UTC_TIMELINE.map(
    (t) => `<div class="utc-item"><span class="utc-time">${escapeHtml(t.time)}</span><span class="utc-lbl">${escapeHtml(t.label)}</span></div>`
  ).join('');
  const mapSvg = buildWorldMapSvg(390, 149);
  const legendHtml = MAP_LEGEND.map(
    (item) =>
      `<span class="legend-chip"><i style="background:${item.color}"></i>${escapeHtml(item.label)}</span>`
  ).join('');
  const columnsHtml = DISPATCH_COLUMNS.map(renderDispatchColumn).join('');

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
    color: #0D1B2A;
    font-family: 'Segoe UI', Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 7px 8px 6px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    background: #F4EFE4;
    border: 1px solid #C8BFA8;
  }

  /* Band 1: Masthead */
  .masthead {
    height: 64px;
    flex: 0 0 64px;
    background: #101E33;
    border-top: 3.5px solid #C83E2B;
    border-bottom: 2px solid #D99B26;
    padding: 0 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .brand-title {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 33px;
    font-weight: 700;
    letter-spacing: 0.03em;
    color: #FBF8F1;
    line-height: 1;
  }
  .brand-sub {
    margin-top: 3px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.055em;
    color: #ECC56B;
  }
  .date-pill {
    background: #C83E2B;
    color: #FFFFFF;
    border-left: 5px solid #F0C35A;
    padding: 7px 14px 5px 12px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 24px;
    font-weight: 700;
    letter-spacing: 0.04em;
    line-height: 1;
    white-space: nowrap;
  }

  /* Band 2: 24-Hour Sunday UTC Chronology Strip */
  .utc-strip {
    height: 30px;
    flex: 0 0 30px;
    background: #1A2C44;
    border: 1px solid #101E33;
    padding: 0 8px;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .utc-badge {
    flex: 0 0 auto;
    background: #D99B26;
    color: #101E33;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.06em;
    padding: 2px 6px;
    border-radius: 2px;
  }
  .utc-track {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
    min-width: 0;
  }
  .utc-item {
    display: flex;
    align-items: baseline;
    gap: 3px;
    white-space: nowrap;
  }
  .utc-time {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.2px;
    font-weight: 700;
    color: #F2C96B;
  }
  .utc-lbl {
    font-size: 9.8px;
    font-weight: 600;
    color: #F4F7FA;
  }

  /* Band 3: 4 Illustrated Lead Cards */
  .top-leads {
    height: 176px;
    flex: 0 0 176px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
  }
  .lead-card, .side-card {
    background: #FFFFFF;
    border: 1.1px solid #C6BCA7;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .card-bar {
    height: 19px;
    flex: 0 0 19px;
    background: var(--accent);
    color: #FFFFFF;
    padding: 0 7px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .card-region {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.06em;
    white-space: nowrap;
  }
  .card-num {
    width: 15px;
    height: 15px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.24);
    color: #FFFFFF;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .lead-art {
    height: 82px;
    flex: 0 0 82px;
    overflow: hidden;
    background: #E8E1D1;
    border-bottom: 1px solid #DDD4C1;
  }
  .lead-art img, .side-art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .lead-copy {
    flex: 1 1 auto;
    padding: 5px 8px 5px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
    background: #FFFFFF;
  }
  .lead-title {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 14px;
    font-weight: 700;
    line-height: 1.12;
    color: #0B192C;
    white-space: nowrap;
    overflow: hidden;
  }
  .lead-summary {
    font-size: 10.7px;
    font-weight: 500;
    line-height: 1.24;
    color: #1C2D42;
  }

  /* Band 4: Middle Row (Map + SVG Data Bars + 2 Side Illustrated Cards) */
  .mid-row {
    height: 188px;
    flex: 0 0 188px;
    display: grid;
    grid-template-columns: 392px 286px 1fr;
    gap: 6px;
  }
  .map-box, .data-box {
    background: #FFFFFF;
    border: 1.1px solid #C6BCA7;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .panel-hdr {
    height: 19px;
    flex: 0 0 19px;
    background: #101E33;
    color: #FBF8F1;
    padding: 0 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.07em;
  }
  .panel-sub {
    color: #ECC56B;
    font-size: 9.4px;
  }
  .map-wrap {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #CDE0EC;
  }
  .map-wrap svg { display: block; width: 390px; height: 149px; }
  .map-legend {
    height: 18px;
    flex: 0 0 18px;
    background: #F7F3EA;
    border-top: 1px solid #DDD5C4;
    padding: 0 6px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .legend-chip {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9.2px;
    font-weight: 700;
    color: #162438;
  }
  .legend-chip i {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    display: inline-block;
  }

  /* SVG-style Data Bars Panel */
  .bars-wrap {
    flex: 1 1 auto;
    padding: 6px 9px 6px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: #FDFBF7;
  }
  .bar-row {
    display: flex;
    flex-direction: column;
    gap: 2.5px;
  }
  .bar-top {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 6px;
  }
  .bar-lbl {
    font-size: 10.6px;
    font-weight: 700;
    color: #142338;
    white-space: nowrap;
  }
  .bar-val {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11px;
    font-weight: 700;
    white-space: nowrap;
  }
  .bar-track {
    position: relative;
    height: 9px;
    background: #E8E2D4;
    border-radius: 2px;
    overflow: hidden;
  }
  .bar-half {
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 1px;
    background: #8B96A3;
    z-index: 2;
  }
  .bar-fill {
    position: relative;
    height: 100%;
    border-radius: 2px 0 0 2px;
    z-index: 1;
  }
  .bars-foot {
    border-top: 1px solid #DDD5C4;
    padding-top: 3px;
    display: flex;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9.6px;
    font-weight: 700;
    color: #32445A;
  }

  /* Side 2 Illustrated Cards */
  .side-leads {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
  }
  .side-art {
    height: 76px;
    flex: 0 0 76px;
    overflow: hidden;
    background: #E8E1D1;
    border-bottom: 1px solid #DDD4C1;
  }
  .side-copy {
    flex: 1 1 auto;
    padding: 5px 6px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
  }
  .side-title {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 13px;
    font-weight: 700;
    line-height: 1.12;
    color: #0B192C;
    white-space: nowrap;
    overflow: hidden;
  }
  .side-summary {
    font-size: 10.2px;
    font-weight: 500;
    line-height: 1.22;
    color: #1C2D42;
  }

  /* Band 5: 3-Column Global Dispatch Matrix (26 Dispatches, Pins 7-32) */
  .matrix {
    flex: 1 1 auto;
    min-height: 0;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
  }
  .dispatch-col {
    background: #FFFFFF;
    border: 1.1px solid #C6BCA7;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .region-group {
    display: flex;
    flex-direction: column;
  }
  .region-hdr {
    height: 17px;
    flex: 0 0 17px;
    color: #FFFFFF;
    padding: 0 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.2px;
    font-weight: 700;
    letter-spacing: 0.08em;
  }
  .region-cnt {
    font-size: 9.5px;
    opacity: 0.9;
  }
  .region-list {
    display: flex;
    flex-direction: column;
    padding: 1px 7px 2px;
  }
  .dispatch-item {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    padding: 2.6px 0;
    border-bottom: 1px solid #EAE4D7;
  }
  .dispatch-item:last-child { border-bottom: none; }
  .d-pin {
    flex: 0 0 17px;
    width: 17px;
    height: 17px;
    margin-top: 1px;
    border-radius: 50%;
    background: var(--accent);
    color: #FFFFFF;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9.4px;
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
    gap: 1.5px;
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
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: var(--accent);
  }
  .d-title {
    flex: 1 1 auto;
    min-width: 0;
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 11.9px;
    font-weight: 700;
    color: #0B192C;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .d-detail {
    font-size: 10.3px;
    font-weight: 500;
    line-height: 1.15;
    color: #1D2D40;
  }

  /* Band 6: Clean Wire-Sources Footer */
  .footer {
    height: 20px;
    flex: 0 0 20px;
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

    <section class="utc-strip" aria-label="24-hour Sunday UTC chronology">
      <span class="utc-badge">29 NOV UTC</span>
      <div class="utc-track">${timelineHtml}</div>
    </section>

    <section class="top-leads" aria-label="Top illustrated world stories">
      ${topLeads}
    </section>

    <section class="mid-row" aria-label="Global map, data bars, and regional features">
      <div class="map-box">
        <div class="panel-hdr">
          <span>GLOBAL DISPATCH MAP</span>
          <span class="panel-sub">34 GEOLOCATED STORIES · 6 CONTINENTS</span>
        </div>
        <div class="map-wrap">${mapSvg}</div>
        <div class="map-legend">${legendHtml}</div>
      </div>

      <div class="data-box">
        <div class="panel-hdr">
          <span>29 NOV BY THE NUMBERS</span>
          <span class="panel-sub">50% LINE</span>
        </div>
        <div class="bars-wrap">
          ${renderDataBars()}
          <div class="bars-foot">
            <span>OPEC+: Q1 2027 HOLD</span>
            <span>DRC EBOLA: 12,000+</span>
          </div>
        </div>
      </div>

      <div class="side-leads">
        ${sideLeads}
      </div>
    </section>

    <section class="matrix" aria-label="26 regional world dispatches">
      ${columnsHtml}
    </section>

    <footer class="footer">
      <span>${escapeHtml(EDITION_META.footerLine)}</span>
      <span class="footer-right">EDITION: 29 NOVEMBER 2026</span>
    </footer>
  </main>
</body>
</html>`;
}
