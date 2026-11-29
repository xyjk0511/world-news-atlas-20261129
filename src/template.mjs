import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  DIPLOMACY_SPOTLIGHT,
  EDITION_META,
  HERO_CARDS,
  KEY_METRICS,
  REGIONS,
  SCIENCE_SPORT_PANEL,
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
  const filePath = join(assetsDir, filename);
  const b64 = readFileSync(filePath).toString('base64');
  return `data:image/jpeg;base64,${b64}`;
}

function renderPinChips(pins) {
  return pins
    .map(
      (p) =>
        `<span class="card-pin-dot" style="background:${p.color}">${p.id}</span>`
    )
    .join('');
}

function renderHeroCard(card, assetsDir, extraClass = '') {
  const src = loadImageDataUri(assetsDir, card.imageFile);
  return `
    <article class="hero-card ${extraClass}" style="--accent:${card.color}">
      <header class="card-strip">
        <span class="strip-region">${escapeHtml(card.region)}</span>
        <span class="strip-pins">${renderPinChips(card.pins)}</span>
      </header>
      <div class="hero-art">
        <img src="${src}" alt="${escapeHtml(card.region)}" />
      </div>
      <div class="hero-copy">
        <h2 class="hero-title">${escapeHtml(card.headline)}</h2>
        <p class="hero-summary">${escapeHtml(card.summary)}</p>
      </div>
    </article>`;
}

function renderMetricsRibbon() {
  const items = KEY_METRICS.map(
    (m) => `
      <div class="metric-tile" style="--mcolor:${m.color}">
        <span class="metric-val">${escapeHtml(m.value)}</span>
        <span class="metric-lbl">${escapeHtml(m.label)}</span>
      </div>`
  ).join('');
  return `
    <section class="metrics-ribbon" aria-label="Key numbers of 29 November 2026">
      <div class="metrics-tag">BY THE NUMBERS</div>
      <div class="metrics-grid">${items}</div>
    </section>`;
}

function renderRegionCard(region) {
  const items = region.stories
    .map(
      (story) => `
      <li class="story-item">
        <span class="pin-badge" style="background:${region.color}">${story.id}</span>
        <div class="story-text">
          <span class="story-place" style="color:${region.color}">${escapeHtml(story.place)}</span>
          <span class="story-sep">·</span>
          <strong class="story-lead">${escapeHtml(story.lead)}</strong>
          <span class="story-body">${escapeHtml(story.body)}</span>
        </div>
      </li>`
    )
    .join('');

  return `
    <section class="region-card" style="--accent:${region.color}; --tint:${region.bgTint}">
      <header class="region-header">
        <span class="region-title">${escapeHtml(region.title)}</span>
        <span class="region-range">PINS ${escapeHtml(region.pinRange)}</span>
      </header>
      <ul class="story-list">${items}</ul>
    </section>`;
}

function renderScienceSportPanel() {
  const items = SCIENCE_SPORT_PANEL.stories
    .map(
      (story) => `
      <li class="dark-item">
        <span class="dark-pin">${story.id}</span>
        <div class="dark-text">
          <strong class="dark-lead">${escapeHtml(story.lead)}</strong>
          <span class="dark-body">${escapeHtml(story.body)}</span>
        </div>
      </li>`
    )
    .join('');

  return `
    <section class="dark-panel">
      <header class="dark-header">
        <span class="dark-title">${escapeHtml(SCIENCE_SPORT_PANEL.title)}</span>
        <span class="dark-range">PINS ${escapeHtml(SCIENCE_SPORT_PANEL.pinRange)}</span>
      </header>
      <ul class="dark-list">${items}</ul>
    </section>`;
}

export function buildInfographicHtml(assetsDir) {
  const heroHtml = HERO_CARDS.map((card) => renderHeroCard(card, assetsDir)).join('');
  const diplomacyHtml = renderHeroCard(DIPLOMACY_SPOTLIGHT, assetsDir, 'diplomacy-card');
  const mapSvg = buildWorldMapSvg(498, 162);
  const row1Html = REGIONS.slice(0, 3).map(renderRegionCard).join('');
  const row2Html = REGIONS.slice(3, 6).map(renderRegionCard).join('');

  const legendItems = [
    ...REGIONS.map((r) => ({ label: r.shortLabel, color: r.color })),
    { label: 'SPORT/SCI', color: '#14253D', border: '#D99B26' },
  ]
    .map(
      (item) =>
        `<span class="legend-chip"><i style="background:${item.color};${item.border ? `box-shadow:0 0 0 1px ${item.border};` : ''}"></i>${escapeHtml(item.label)}</span>`
    )
    .join('');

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
    background: #F6F2E9;
    color: #142234;
    font-family: 'Segoe UI', Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 7px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    background: #F6F2E9;
    border: 1px solid #CFC6B2;
  }

  /* Band 1: Masthead */
  .masthead {
    height: 60px;
    flex: 0 0 60px;
    background: #112035;
    border-top: 3px solid #C83E2B;
    border-bottom: 2px solid #D99B26;
    padding: 0 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .brand-left {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .brand-title {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 30px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: #FBF8F1;
    line-height: 1;
  }
  .brand-sub {
    margin-top: 3px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9.6px;
    font-weight: 600;
    letter-spacing: 0.14em;
    color: #E8C067;
    text-transform: uppercase;
  }
  .brand-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
  }
  .date-pill {
    background: #C83E2B;
    color: #FFFFFF;
    border-left: 4px solid #F0C35A;
    padding: 4px 12px 3px 10px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 21px;
    font-weight: 700;
    letter-spacing: 0.05em;
    line-height: 1.05;
  }
  .stats-line {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9.4px;
    font-weight: 600;
    letter-spacing: 0.11em;
    color: #C9D6E3;
  }

  /* Band 2: Top 4 Hero Visual Cards (Unobstructed Artwork + Color-Indexed Top Bar) */
  .hero-strip {
    height: 186px;
    flex: 0 0 186px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
  }
  .hero-card {
    background: #FFFDF8;
    border: 1px solid #D5CCB9;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .card-strip {
    height: 18px;
    flex: 0 0 18px;
    background: var(--accent);
    color: #FFFFFF;
    padding: 0 6px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .strip-region {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 8.8px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #FFFFFF;
  }
  .strip-pins {
    display: inline-flex;
    align-items: center;
    gap: 3px;
  }
  .card-pin-dot {
    min-width: 13px;
    height: 13px;
    padding: 0 2px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.9);
    color: #FFFFFF;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 7.4px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
  }
  .hero-art {
    height: 94px;
    flex: 0 0 94px;
    overflow: hidden;
    background: #14253D;
  }
  .hero-art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .hero-copy {
    flex: 1;
    padding: 5px 7px 4px;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 3px;
    overflow: hidden;
  }
  .hero-title {
    font-family: Georgia, Cambria, serif;
    font-size: 11.2px;
    font-weight: 700;
    line-height: 1.15;
    color: #112035;
  }
  .hero-summary {
    font-size: 8.85px;
    line-height: 1.2;
    color: #364556;
  }

  /* Band 3: Middle Atlas + Diplomacy Card + Dark Sport/Science Box */
  .middle-band {
    height: 200px;
    flex: 0 0 200px;
    display: grid;
    grid-template-columns: 498px 246px 254px;
    gap: 6px;
  }
  .map-panel {
    background: #FFFDF8;
    border: 1px solid #C8BFA8;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .map-bar {
    height: 18px;
    flex: 0 0 18px;
    background: #14253D;
    color: #FBF8F1;
    padding: 0 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.08em;
  }
  .map-bar .gold { color: #F0C35A; }
  .map-frame {
    height: 162px;
    flex: 0 0 162px;
    overflow: hidden;
    line-height: 0;
  }
  .map-frame svg { display: block; width: 498px; height: 162px; }
  .map-legend {
    height: 18px;
    flex: 0 0 18px;
    background: #EFEAE0;
    border-top: 1px solid #D5CCB9;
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
    font-size: 7.9px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: #243447;
    white-space: nowrap;
  }
  .legend-chip i {
    width: 6.5px;
    height: 6.5px;
    border-radius: 50%;
    display: inline-block;
  }

  .diplomacy-card .hero-art {
    height: 102px;
    flex: 0 0 102px;
  }

  .dark-panel {
    background: #14253D;
    border: 1px solid #0E1A2B;
    border-top: 3px solid #D99B26;
    color: #F4F1EA;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .dark-header {
    height: 20px;
    flex: 0 0 20px;
    padding: 0 8px;
    border-bottom: 1px solid rgba(217, 155, 38, 0.35);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9.4px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #F4CE6A;
  }
  .dark-range {
    font-size: 8.2px;
    color: #B7C7D8;
  }
  .dark-list {
    list-style: none;
    flex: 1;
    padding: 5px 7px 6px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2px;
  }
  .dark-item {
    display: flex;
    align-items: flex-start;
    gap: 5px;
  }
  .dark-pin {
    flex: 0 0 15px;
    height: 15px;
    border-radius: 50%;
    background: #D99B26;
    color: #112035;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 8.2px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 1px;
  }
  .dark-text {
    font-size: 8.55px;
    line-height: 1.22;
    color: #D7E1EC;
  }
  .dark-lead {
    color: #FFFDF7;
    font-weight: 700;
  }

  /* Band 4: BY THE NUMBERS Editorial Data Ribbon */
  .metrics-ribbon {
    height: 28px;
    flex: 0 0 28px;
    background: #EFE9DC;
    border: 1px solid #CFC5B0;
    border-left: 4px solid #C83E2B;
    display: flex;
    align-items: stretch;
    overflow: hidden;
  }
  .metrics-tag {
    flex: 0 0 88px;
    background: #14253D;
    color: #F4CE6A;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 8.5px;
    font-weight: 700;
    letter-spacing: 0.08em;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
  }
  .metrics-grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
  }
  .metric-tile {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 1px 8px;
    border-left: 1px solid #D4CBB7;
  }
  .metric-tile:first-child { border-left: none; }
  .metric-val {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.4px;
    font-weight: 700;
    line-height: 1;
    color: var(--mcolor);
    letter-spacing: 0.02em;
  }
  .metric-lbl {
    font-size: 7.7px;
    font-weight: 600;
    color: #364556;
    line-height: 1.1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Band 5 & 6: 6 Regional News Cards */
  .matrix-row-1 {
    height: 263px;
    flex: 0 0 263px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
  }
  .matrix-row-2 {
    height: 230px;
    flex: 0 0 230px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
  }
  .region-card {
    background: #FFFDF8;
    border: 1px solid #D5CCB9;
    border-top: 3px solid var(--accent);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .region-header {
    height: 20px;
    flex: 0 0 20px;
    background: var(--tint);
    border-bottom: 1px solid #DDD5C4;
    padding: 0 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .region-title {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.6px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--accent);
  }
  .region-range {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 8.3px;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: #5A6878;
  }
  .story-list {
    list-style: none;
    flex: 1;
    padding: 4px 7px 4px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2px;
  }
  .story-item {
    display: flex;
    align-items: flex-start;
    gap: 5px;
    padding-bottom: 2px;
    border-bottom: 1px dotted #E2DACB;
  }
  .story-item:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
  .pin-badge {
    flex: 0 0 14px;
    height: 14px;
    border-radius: 50%;
    color: #FFFFFF;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 8px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 1px;
  }
  .story-text {
    font-size: 8.95px;
    line-height: 1.21;
    color: #2A3848;
  }
  .story-place {
    font-weight: 700;
    text-transform: uppercase;
    font-size: 8.2px;
    letter-spacing: 0.03em;
  }
  .story-sep {
    color: #8A96A3;
    margin: 0 1px;
  }
  .story-lead {
    color: #101E30;
    font-weight: 700;
  }

  /* Band 7: Footer */
  .footer {
    height: 13px;
    flex: 0 0 13px;
    border-top: 1px solid #CFC6B2;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 8px;
    font-weight: 600;
    letter-spacing: 0.08em;
    color: #4D5B6B;
  }
</style>
</head>
<body>
  <main class="page">
    <header class="masthead">
      <div class="brand-left">
        <h1 class="brand-title">${escapeHtml(EDITION_META.masthead)}</h1>
        <div class="brand-sub">${escapeHtml(EDITION_META.editionTag)} · WORLD NEWS ATLAS &amp; DAILY DISPATCH</div>
      </div>
      <div class="brand-right">
        <div class="date-pill">${escapeHtml(EDITION_META.dateLabel)}</div>
        <div class="stats-line">${escapeHtml(EDITION_META.storyCountLabel)}</div>
      </div>
    </header>

    <section class="hero-strip">${heroHtml}</section>

    <section class="middle-band">
      <div class="map-panel">
        <div class="map-bar">
          <span>GLOBAL DISPATCH MAP · 38 GEOLOCATED EVENTS</span>
          <span class="gold">29 NOV 2026</span>
        </div>
        <div class="map-frame">${mapSvg}</div>
        <div class="map-legend">${legendItems}</div>
      </div>

      ${diplomacyHtml}
      ${renderScienceSportPanel()}
    </section>

    ${renderMetricsRibbon()}

    <section class="matrix-row-1">${row1Html}</section>
    <section class="matrix-row-2">${row2Html}</section>

    <footer class="footer">${escapeHtml(EDITION_META.footerLine)}</footer>
  </main>
</body>
</html>`;
}
