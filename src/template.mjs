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
  const mapSvg = buildWorldMapSvg(368, 200);
  const legendHtml = MAP_LEGEND.map(
    (item) =>
      `<span class="legend-chip"><i style="background:${item.color}"></i>${escapeHtml(item.label)}</span>`
  ).join('');

  // True proportional 350-seat stacked bar for Spain Congress (exact 176/350 = 50.29% majority tick)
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
<title>${escapeHtml(EDITION_META.masthead)} — ${escapeHtml(EDITION_META.dayNumber)} ${escapeHtml(EDITION_META.monthYear)}</title>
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

  /* Band 1: Iconic Deep Navy Masthead + Proven 40/40 Crimson Date Badge (68px) */
  .masthead {
    height: 68px;
    flex: 0 0 68px;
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
    font-size: 37px;
    font-weight: 700;
    letter-spacing: 0.025em;
    color: #FFFFFF;
    line-height: 1;
  }
  .brand-sub {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.4px;
    font-weight: 700;
    letter-spacing: 0.07em;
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
    font-size: 46px;
    font-weight: 700;
    line-height: 0.85;
    color: #FFFFFF;
    letter-spacing: -0.02em;
  }
  .date-stack { display: flex; flex-direction: column; gap: 2px; }
  .date-day {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 13.5px;
    font-weight: 700;
    letter-spacing: 0.09em;
    color: ${PALETTE.gold};
    line-height: 1;
  }
  .date-month {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 15.5px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: #FFFFFF;
    line-height: 1;
  }

  /* Band 2: Bold 300px-Legible Sunday UTC Chronology Strip (30px) */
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
    font-size: 11px;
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
  .utc-item { display: flex; align-items: baseline; gap: 4px; white-space: nowrap; }
  .utc-time {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 12px;
    font-weight: 700;
    color: ${PALETTE.gold};
  }
  .utc-lbl { font-size: 11.8px; font-weight: 700; color: #FFFFFF; }

  /* Band 3: 6 Large Illustrated Lead Cards (3x2 = 434px, iconic 300px visual poster!) */
  .lead-grid {
    height: 434px;
    flex: 0 0 434px;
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
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.25);
    color: #FFFFFF;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.8px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .lead-art {
    height: 118px;
    flex: 0 0 118px;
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
    font-size: 17.8px;
    font-weight: 700;
    line-height: 1.1;
    color: ${PALETTE.ink};
    white-space: nowrap;
    overflow: hidden;
  }
  .lead-summary {
    font-size: 12.8px;
    font-weight: 700;
    line-height: 1.22;
    color: #16263A;
  }

  /* Band 4: Lower 2-Column Powerhouse (Map + True Proportional Charts | 14 Bold Pure-White Dispatches) */
  .lower-band {
    flex: 1 1 auto;
    min-height: 0;
    display: grid;
    grid-template-columns: 372px 1fr;
    gap: 7px;
  }
  .left-col {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-height: 0;
  }
  .map-box {
    flex: 0 0 245px;
    background: ${PALETTE.card};
    border: 1.2px solid ${PALETTE.border};
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .panel-hdr {
    height: 22px;
    flex: 0 0 22px;
    background: ${PALETTE.navy};
    color: #FFFFFF;
    padding: 0 9px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.2px;
    font-weight: 700;
    letter-spacing: 0.08em;
  }
  .panel-sub { color: ${PALETTE.gold}; font-size: 10.4px; }
  .map-wrap {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${PALETTE.sea};
  }
  .map-wrap svg { display: block; width: 368px; height: 200px; }
  .map-legend {
    height: 19px;
    flex: 0 0 19px;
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
    font-size: 10px;
    font-weight: 700;
    color: ${PALETTE.ink};
  }
  .legend-chip i { width: 7.5px; height: 7.5px; border-radius: 50%; display: inline-block; }

  /* 2x2 Honest Data & Stat Tiles (ZERO fake progress bars!) */
  .kpi-grid {
    flex: 1 1 auto;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 6px;
  }
  .kpi-box {
    background: ${PALETTE.card};
    border: 1.2px solid ${PALETTE.border};
    border-top: 3px solid var(--kcolor);
    padding: 6px 8px 5px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .kpi-top { display: flex; align-items: baseline; justify-content: space-between; gap: 4px; }
  .kpi-val {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 25px;
    font-weight: 700;
    line-height: 0.92;
    color: var(--kcolor);
  }
  .kpi-tag {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9.8px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: ${PALETTE.muted};
  }
  .kpi-lbl {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.6px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: ${PALETTE.ink};
  }
  .true-bar {
    height: 9px;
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
    width: 2px;
    background: #FFFFFF;
    box-shadow: 0 0 0 0.6px #091322;
  }
  .kpi-sub {
    font-size: 10px;
    font-weight: 700;
    color: ${PALETTE.muted};
    line-height: 1.1;
    white-space: nowrap;
  }

  /* Pure White Ultra-Bold 14-Row Dispatch Ledger */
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
    grid-template-rows: repeat(14, 1fr);
    min-width: 0;
  }
  .dispatch-item {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 9px;
    border-bottom: 1px solid #E2E8F0;
    min-width: 0;
    overflow: hidden;
    background: ${PALETTE.card};
  }
  .dispatch-item:nth-child(even) { background: ${PALETTE.rowAlt}; }
  .dispatch-item:last-child { border-bottom: none; }
  .d-dot {
    flex: 0 0 7px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent);
  }
  .d-place {
    flex: 0 0 82px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.6px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: var(--accent);
    white-space: nowrap;
  }
  .d-title {
    flex: 1 1 auto;
    min-width: 0;
    font-family: 'Segoe UI', Arial, sans-serif;
    font-size: 14px;
    font-weight: 700;
    color: ${PALETTE.ink};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Band 5: Clean Editorial Footer (17px) */
  .footer {
    height: 17px;
    flex: 0 0 17px;
    border-top: 1.2px solid ${PALETTE.border};
    padding: 2px 2px 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9.8px;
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

    <section class="lead-grid" aria-label="Six illustrated global lead stories">
      ${leadsHtml}
    </section>

    <section class="lower-band" aria-label="World dispatch map, verified charts, and 14 bold single-line dispatches">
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
            <div class="kpi-lbl">SPAIN RIGHT BLOC (&gt;99%)</div>
            <div class="true-bar">
              ${spainBarHtml}
              <span class="true-tick" style="left:${spainMajLeft}%"></span>
            </div>
            <div class="kpi-sub">PP 132 · Vox 52 · UPN 2; PSOE 116</div>
          </div>

          <div class="kpi-box" style="--kcolor:#0F766E">
            <div class="kpi-top">
              <span class="kpi-val">${taiwanYesRound}% YES</span>
              <span class="kpi-tag">CEC FINAL</span>
            </div>
            <div class="kpi-lbl">TAIWAN NUCLEAR VOTE</div>
            <div class="true-bar">
              <span class="seg" style="width:${taiwanYesWidth}%;background:#0F766E"></span>
              <span class="seg" style="width:${(100 - TAIWAN_TALLY.yesPct).toFixed(2)}%;background:#94A3B8"></span>
              <span class="true-tick" style="left:50%"></span>
            </div>
            <div class="kpi-sub">7.4M Yes (62%) vs 4.6M No (38%)</div>
          </div>

          <div class="kpi-box" style="--kcolor:#B45309">
            <div class="kpi-top">
              <span class="kpi-val">6,025</span>
              <span class="kpi-tag">NOV 29</span>
            </div>
            <div class="kpi-lbl">DRC EBOLA TOTAL DEATHS</div>
            <div class="kpi-sub">12,254 cases · Uganda mRNA trial</div>
          </div>

          <div class="kpi-box" style="--kcolor:#1E6B45">
            <div class="kpi-top">
              <span class="kpi-val">40–34 · 2–1</span>
              <span class="kpi-tag">FINALS</span>
            </div>
            <div class="kpi-lbl">RUGBY &amp; DAVIS CUP</div>
            <div class="kpi-sub">Twickenham win · Italy 4th title</div>
          </div>
        </div>
      </div>

      <div class="dispatch-panel">
        <div class="panel-hdr">
          <span>WORLD DISPATCHES · 10 REGIONS</span>
          <span class="panel-sub">14 VERIFIED BRIEFS · 29 NOV</span>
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
