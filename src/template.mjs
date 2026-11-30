import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  DISPATCH_STORIES,
  EDITION_META,
  LEAD_STORIES,
  MAP_LEGEND,
  PALETTE,
  SPAIN_SEATS,
  TAIWAN_TALLY,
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
      <span class="d-dot"></span>
      <span class="d-place">${escapeHtml(story.place)}</span>
      <span class="d-title">${escapeHtml(story.text)}</span>
    </article>`;
}

export function buildInfographicHtml(assetsDir) {
  const leadsHtml = LEAD_STORIES.map((s) => renderLeadCard(s, assetsDir)).join('');
  const timelineHtml = UTC_TIMELINE.map(
    (t) =>
      `<div class="utc-item"><span class="utc-time">${escapeHtml(t.time)}</span><span class="utc-lbl">${escapeHtml(t.label)}</span></div>`
  ).join('');
  const dispatchesHtml = DISPATCH_STORIES.map(renderDispatchItem).join('');
  const mapSvg = buildWorldMapSvg(386, 208);
  const legendHtml = MAP_LEGEND.map(
    (item) =>
      `<span class="legend-chip"><i style="background:${item.color}"></i>${escapeHtml(item.label)}</span>`
  ).join('');

  const spainBarHtml = SPAIN_SEATS.segments
    .map(
      (seg) =>
        `<span class="seg" style="width:${((seg.seats / SPAIN_SEATS.total) * 100).toFixed(2)}%;background:${seg.color}"></span>`
    )
    .join('');
  const spainMajLeft = ((SPAIN_SEATS.majority / SPAIN_SEATS.total) * 100).toFixed(2);
  const taiwanYesWidth = TAIWAN_TALLY.yesPct.toFixed(2);
  const taiwanYesRound = Math.round(TAIWAN_TALLY.yesPct);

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
    font-size: 11.8px;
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

  /* Band 2: Bold 29 NOV UTC Chronology Strip (30px) */
  .utc-strip {
    height: 30px;
    flex: 0 0 30px;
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

  /* Band 3: 6 MASSIVE Illustrated Lead Cards (3x2 = 468px, ZERO fine print!) */
  .lead-grid {
    height: 468px;
    flex: 0 0 468px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 7px;
  }
  .lead-card {
    background: ${PALETTE.card};
    border: 1.2px solid ${PALETTE.border};
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .lead-bar {
    height: 24px;
    flex: 0 0 24px;
    background: var(--accent);
    color: #FFFFFF;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .lead-region {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.07em;
  }
  .lead-num {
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
  .lead-art {
    height: 140px;
    flex: 0 0 140px;
    overflow: hidden;
    background: #E2E8F0;
    border-bottom: 1px solid ${PALETTE.border};
  }
  .lead-art img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .lead-copy {
    flex: 1 1 auto;
    padding: 5px 10px 5px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
    background: ${PALETTE.card};
  }
  .lead-title {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 19.2px;
    font-weight: 700;
    line-height: 1.08;
    color: ${PALETTE.ink};
    white-space: nowrap;
    overflow: hidden;
  }
  .lead-summary {
    font-size: 13.8px;
    font-weight: 700;
    line-height: 1.18;
    color: #16263A;
  }

  /* Band 4: Lower Visual Powerhouse (Map + 2 Big True Charts | 11 ULTRA-BOLD 15px Dispatches) */
  .lower-band {
    flex: 1 1 auto;
    min-height: 0;
    display: grid;
    grid-template-columns: 390px 1fr;
    gap: 7px;
  }
  .left-col {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
  }
  .map-box {
    flex: 0 0 256px;
    background: ${PALETTE.card};
    border: 1.2px solid ${PALETTE.border};
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .panel-hdr {
    height: 24px;
    flex: 0 0 24px;
    background: ${PALETTE.navy};
    color: #FFFFFF;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
  }
  .panel-sub { color: ${PALETTE.gold}; font-size: 11px; }
  .map-wrap {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${PALETTE.sea};
  }
  .map-wrap svg { display: block; width: 386px; height: 208px; }
  .map-legend {
    height: 21px;
    flex: 0 0 21px;
    background: ${PALETTE.rowAlt};
    border-top: 1px solid ${PALETTE.border};
    padding: 0 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .legend-chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.6px;
    font-weight: 700;
    color: ${PALETTE.ink};
  }
  .legend-chip i { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }

  /* Two Large, Ultra-Legible True Proportional Vote Charts */
  .kpi-grid {
    flex: 1 1 auto;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 6px;
  }
  .kpi-box {
    background: ${PALETTE.card};
    border: 1.2px solid ${PALETTE.border};
    border-top: 3.5px solid var(--kcolor);
    padding: 8px 10px 7px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .kpi-top { display: flex; align-items: baseline; justify-content: space-between; gap: 4px; }
  .kpi-val {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 31px;
    font-weight: 700;
    line-height: 0.9;
    color: var(--kcolor);
  }
  .kpi-tag {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.6px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: ${PALETTE.muted};
  }
  .kpi-lbl {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 12.2px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: ${PALETTE.ink};
  }
  .true-bar {
    height: 12px;
    width: 100%;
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
    width: 2.2px;
    background: #FFFFFF;
    box-shadow: 0 0 0 0.7px #081220;
  }
  .kpi-sub {
    font-size: 11.8px;
    font-weight: 700;
    color: ${PALETTE.ink};
    line-height: 1.1;
    white-space: nowrap;
  }

  /* Pure White ULTRA-BOLD 11-Row Dispatch Ledger (15.0px BOLD!) */
  .dispatch-panel {
    background: ${PALETTE.card};
    border: 1.2px solid ${PALETTE.border};
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-width: 0;
  }
  .dispatch-list {
    flex: 1 1 auto;
    display: grid;
    grid-template-rows: repeat(11, 1fr);
    min-width: 0;
  }
  .dispatch-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 10px;
    border-bottom: 1px solid #E2E8F0;
    min-width: 0;
    overflow: hidden;
    background: ${PALETTE.card};
  }
  .dispatch-item:nth-child(even) { background: ${PALETTE.rowAlt}; }
  .dispatch-item:last-child { border-bottom: none; }
  .d-dot {
    flex: 0 0 8px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
  }
  .d-place {
    flex: 0 0 92px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 12.6px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: var(--accent);
    white-space: nowrap;
  }
  .d-title {
    flex: 1 1 auto;
    min-width: 0;
    font-family: 'Segoe UI', Arial, sans-serif;
    font-size: 15px;
    font-weight: 700;
    color: ${PALETTE.ink};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Band 5: Crisp Editorial Footer (19px) */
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

    <section class="lead-grid" aria-label="Six large illustrated global lead stories">
      ${leadsHtml}
    </section>

    <section class="lower-band" aria-label="World dispatch map, verified charts, and 11 ultra-bold dispatches">
      <div class="left-col">
        <div class="map-box">
          <div class="panel-hdr">
            <span>GLOBAL DISPATCH MAP</span>
            <span class="panel-sub">ALL 6 CONTINENTS</span>
          </div>
          <div class="map-wrap">${mapSvg}</div>
          <div class="map-legend">${legendHtml}</div>
        </div>

        <div class="kpi-grid">
          <div class="kpi-box" style="--kcolor:#1B4D7E">
            <div class="kpi-top">
              <span class="kpi-val">186/350</span>
              <span class="kpi-tag">176 MAJ.</span>
            </div>
            <div class="kpi-lbl">SPAIN RIGHT BLOC</div>
            <div class="true-bar">
              ${spainBarHtml}
              <span class="true-tick" style="left:${spainMajLeft}%"></span>
            </div>
            <div class="kpi-sub">PP 132 · Vox 52 · PSOE 116</div>
          </div>

          <div class="kpi-box" style="--kcolor:#0F766E">
            <div class="kpi-top">
              <span class="kpi-val">${taiwanYesRound}% YES</span>
              <span class="kpi-tag">FINAL</span>
            </div>
            <div class="kpi-lbl">TAIWAN NUCLEAR</div>
            <div class="true-bar">
              <span class="seg" style="width:${taiwanYesWidth}%;background:#0F766E"></span>
              <span class="seg" style="width:${(100 - TAIWAN_TALLY.yesPct).toFixed(2)}%;background:#94A3B8"></span>
              <span class="true-tick" style="left:50%"></span>
            </div>
            <div class="kpi-sub">7.4M Yes · 4.6M No</div>
          </div>
        </div>
      </div>

      <div class="dispatch-panel">
        <div class="panel-hdr">
          <span>WORLD DISPATCHES · ALL 6 CONTINENTS</span>
          <span class="panel-sub">11 KEY BRIEFS · 29 NOV</span>
        </div>
        <div class="dispatch-list">${dispatchesHtml}</div>
      </div>
    </section>

    <footer class="footer">
      <span>${escapeHtml(EDITION_META.footerSources)}</span>
      <span class="footer-right">${escapeHtml(EDITION_META.verifiedAt)}</span>
    </footer>
  </main>
</body>
</html>`;
}
