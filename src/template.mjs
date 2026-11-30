import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildHemicycleSvg } from './hemicycle.mjs';
import {
  EDITION_META,
  ILLUSTRATED_FEATURES,
  KEY_FIGURES,
  OPEC_STORY,
  PALETTE,
  SPAIN_ELECTION,
  SPAIN_PSOE_SEATS,
  SPAIN_RIGHT_SEATS,
  SPORT_FINALS,
  TAIWAN_VOTE,
  TAIWAN_YES_PCT,
  UTC_TIMELINE,
  WORLD_DISPATCHES,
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

export function buildInfographicHtml(assetsDir) {
  const hemicycleSvg = buildHemicycleSvg(382, 134);
  const worldMapSvg = buildWorldMapSvg(364, 198);

  const ppSeats = SPAIN_ELECTION.parties.find((p) => p.id === 'pp')?.seats ?? 0;
  const voxSeats = SPAIN_ELECTION.parties.find((p) => p.id === 'vox')?.seats ?? 0;
  const upnSeats = SPAIN_ELECTION.parties.find((p) => p.id === 'upn')?.seats ?? 0;

  const spainLegendHtml = SPAIN_ELECTION.parties
    .map(
      (p) =>
        `<span class="party-chip"><i style="background:${p.color}"></i>${escapeHtml(p.name)} <b>${p.seats}</b></span>`
    )
    .join('');

  const timelineHtml = UTC_TIMELINE.map(
    (t) =>
      `<span class="utc-item"><b class="utc-time">${escapeHtml(t.time)}</b> ${escapeHtml(t.label)}</span>`
  ).join('');

  const taiwanYesWidth = TAIWAN_YES_PCT.toFixed(2);
  const taiwanYesDisplay = `${Math.round(TAIWAN_YES_PCT)}%`;
  const taiwanImg = loadImageDataUri(assetsDir, TAIWAN_VOTE.imageFile);
  const opecImg = loadImageDataUri(assetsDir, OPEC_STORY.imageFile);

  const featuresHtml = ILLUSTRATED_FEATURES.map((f) => {
    const src = loadImageDataUri(assetsDir, f.imageFile);
    return `
      <article class="feat-card">
        <div class="feat-art"><img src="${src}" alt="${escapeHtml(f.headline)}" /></div>
        <div class="feat-copy">
          <div class="kicker ${f.accent ? 'is-accent' : ''}">${escapeHtml(f.kicker)}</div>
          <h3 class="feat-head">${escapeHtml(f.headline)}</h3>
          <p class="feat-body">${escapeHtml(f.summary)}</p>
        </div>
      </article>`;
  }).join('');

  const keyFiguresHtml = KEY_FIGURES.map(
    (k) => `
      <div class="kpi-cell">
        <div class="kpi-val ${k.accent ? 'is-accent' : ''}">${escapeHtml(k.value)}</div>
        <div class="kpi-lbl">${escapeHtml(k.label)}</div>
      </div>`
  ).join('');

  const dispatchesHtml = WORLD_DISPATCHES.map(
    (d) => `
      <div class="disp-row">
        <span class="disp-place">${escapeHtml(d.place)}</span>
        <span class="disp-text">${escapeHtml(d.text)}</span>
      </div>`
  ).join('');

  const sportsHtml = SPORT_FINALS.map(
    (s) => `
      <article class="sport-col">
        <div class="kicker">${escapeHtml(s.kicker)}</div>
        <div class="sport-row">
          <div class="sport-score ${s.accent ? 'is-accent' : ''}">${escapeHtml(s.score)}</div>
          <div class="sport-copy">
            <h3 class="sport-head">${escapeHtml(s.headline)}</h3>
            <p class="sport-body">${escapeHtml(s.detail)}</p>
          </div>
        </div>
      </article>`
  ).join('');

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
    background: ${PALETTE.paper};
    color: ${PALETTE.ink};
    font-family: 'Segoe UI', Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 12px 18px 10px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: ${PALETTE.paper};
  }
  .kicker {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.6px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: ${PALETTE.navy};
    text-transform: uppercase;
    line-height: 1.1;
  }
  .kicker.is-accent { color: ${PALETTE.accent}; }

  /* Band 1: Pure White High-Contrast Broadsheet Masthead (66px) */
  .masthead {
    height: 66px;
    flex: 0 0 66px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding-top: 3px;
    padding-bottom: 5px;
    border-top: 4px solid ${PALETTE.ink};
    border-bottom: 2px solid ${PALETTE.ink};
  }
  .mast-left { display: flex; flex-direction: column; gap: 2px; }
  .mast-title {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 42px;
    font-weight: 700;
    letter-spacing: -0.015em;
    line-height: 0.92;
    color: ${PALETTE.ink};
  }
  .mast-sub {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.4px;
    font-weight: 700;
    letter-spacing: 0.07em;
    color: ${PALETTE.navy};
  }
  .mast-date {
    display: flex;
    align-items: center;
    gap: 10px;
    background: ${PALETTE.accent};
    color: #FFFFFF;
    padding: 5px 14px 4px 12px;
    border-left: 5px solid ${PALETTE.ink};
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

  /* Band 2: Bold 29 Nov UTC Chronology Strip (24px) */
  .utc-strip {
    height: 24px;
    flex: 0 0 24px;
    background: ${PALETTE.ink};
    color: #FFFFFF;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .utc-badge {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.6px;
    font-weight: 700;
    letter-spacing: 0.07em;
    color: ${PALETTE.ink};
    background: ${PALETTE.gold};
    padding: 1.5px 6px;
    white-space: nowrap;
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
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.4px;
    font-weight: 700;
    color: #FFFFFF;
    white-space: nowrap;
  }
  .utc-time {
    color: ${PALETTE.gold};
    font-weight: 700;
    margin-right: 2px;
  }

  /* Band 3: Hero Lead (572px Spain) + Illustrated Co-Leads (400px Taiwan & OPEC+) (238px) */
  .hero-band {
    height: 238px;
    flex: 0 0 238px;
    display: grid;
    grid-template-columns: 572px 400px;
    column-gap: 16px;
    padding-bottom: 6px;
    border-bottom: 2px solid ${PALETTE.ink};
  }
  .lead-col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding-right: 12px;
    border-right: 1.5px solid ${PALETTE.rule};
  }
  .lead-headline {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 46px;
    font-weight: 700;
    line-height: 0.96;
    letter-spacing: -0.02em;
    color: ${PALETTE.ink};
    margin-top: 1px;
  }
  .lead-visual {
    display: grid;
    grid-template-columns: 174px 1fr;
    column-gap: 6px;
    align-items: end;
  }
  .lead-stat-block { display: flex; flex-direction: column; gap: 2px; padding-bottom: 2px; }
  .big-seats {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 72px;
    font-weight: 700;
    line-height: 0.86;
    color: ${PALETTE.ink};
    letter-spacing: -0.03em;
  }
  .big-seats-lbl {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.8px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: ${PALETTE.accent};
  }
  .lead-deck { font-size: 12.2px; font-weight: 700; line-height: 1.2; color: ${PALETTE.ink}; }
  .hemicycle-wrap svg { display: block; width: 382px; height: 134px; }
  .party-legend {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 2px 6px;
    padding-top: 3px;
    border-top: 1px solid ${PALETTE.rule};
    font-size: 10.6px;
    font-weight: 600;
    color: ${PALETTE.ink};
  }
  .party-chip { display: inline-flex; align-items: center; gap: 3.5px; white-space: nowrap; }
  .party-chip i { width: 7.5px; height: 7.5px; border-radius: 50%; display: inline-block; }

  .secondary-col { display: flex; flex-direction: column; justify-content: space-between; }
  .sec-story { display: flex; flex-direction: column; gap: 2px; }
  .sec-story + .sec-story { padding-top: 6px; border-top: 1.5px solid ${PALETTE.rule}; }
  .sec-head {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 19.5px;
    font-weight: 700;
    line-height: 1.05;
    color: ${PALETTE.ink};
  }
  .co-grid {
    display: grid;
    grid-template-columns: 1fr 114px;
    gap: 9px;
    align-items: center;
    margin-top: 1px;
  }
  .co-copy { display: flex; flex-direction: column; gap: 2px; }
  .tw-stat-row { display: flex; align-items: baseline; gap: 6px; }
  .tw-pct {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 34px;
    font-weight: 700;
    line-height: 0.88;
    color: ${PALETTE.ink};
  }
  .tw-yes {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 13px;
    font-weight: 700;
    color: ${PALETTE.accent};
    letter-spacing: 0.03em;
  }
  .tw-bar-wrap { display: flex; flex-direction: column; gap: 1.5px; }
  .tw-bar { height: 8px; width: 100%; background: ${PALETTE.rule}; position: relative; overflow: hidden; }
  .tw-bar-fill { height: 100%; background: ${PALETTE.ink}; }
  .tw-bar-mid { position: absolute; left: 50%; top: 0; bottom: 0; width: 1.5px; background: #FFFFFF; }
  .tw-bar-meta {
    display: flex;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10px;
    font-weight: 700;
    color: ${PALETTE.muted};
  }
  .sec-note { font-size: 12px; font-weight: 700; line-height: 1.18; color: ${PALETTE.ink}; }
  .opec-year {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 30px;
    font-weight: 700;
    line-height: 0.88;
    color: ${PALETTE.accent};
  }
  .co-art {
    width: 114px;
    height: 70px;
    border: 1px solid ${PALETTE.rule};
    border-top: 2.5px solid ${PALETTE.ink};
    overflow: hidden;
  }
  .co-art img { width: 100%; height: 100%; object-fit: cover; display: block; }

  /* Band 4: 3x2 Bespoke Illustrated Global Scenes (190px -> 6 scenes + 2 above = 8 scenes total!) */
  .feat-band {
    height: 190px;
    flex: 0 0 190px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 8px 12px;
    padding-bottom: 7px;
    border-bottom: 2px solid ${PALETTE.ink};
  }
  .feat-card {
    display: grid;
    grid-template-columns: 114px 1fr;
    gap: 8px;
    align-items: stretch;
    padding-right: 8px;
    border-right: 1px solid ${PALETTE.rule};
    overflow: hidden;
  }
  .feat-card:nth-child(3n) { padding-right: 0; border-right: none; }
  .feat-art {
    width: 114px;
    height: 100%;
    border: 1px solid ${PALETTE.rule};
    border-top: 2.5px solid ${PALETTE.ink};
    overflow: hidden;
  }
  .feat-art img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .feat-copy {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2px;
    min-width: 0;
    overflow: hidden;
  }
  .feat-head {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 15.2px;
    font-weight: 700;
    line-height: 1.05;
    color: ${PALETTE.ink};
    white-space: nowrap;
    overflow: hidden;
  }
  .feat-body {
    font-size: 12.2px;
    font-weight: 700;
    line-height: 1.18;
    color: ${PALETTE.ink};
  }

  /* Band 5: World Map + 4-Stat KPI Strip (372px) & 12 Bold Regional Dispatches (604px) (348px) */
  .mid-band {
    height: 348px;
    flex: 0 0 348px;
    display: grid;
    grid-template-columns: 372px 1fr;
    column-gap: 12px;
    padding-bottom: 7px;
    border-bottom: 2px solid ${PALETTE.ink};
  }
  .map-col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 5px;
    padding-right: 10px;
    border-right: 1.5px solid ${PALETTE.rule};
  }
  .map-frame {
    height: 202px;
    flex: 0 0 202px;
    border: 1px solid ${PALETTE.rule};
    background: ${PALETTE.sea};
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .map-frame svg { display: block; width: 364px; height: 198px; }
  .kpi-block {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 4px;
  }
  .kpi-grid {
    flex: 1 1 auto;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 5px;
  }
  .kpi-cell {
    background: ${PALETTE.paperAlt};
    border: 1px solid ${PALETTE.rule};
    border-left: 3px solid ${PALETTE.ink};
    padding: 4px 8px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .kpi-val {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 24px;
    font-weight: 700;
    line-height: 0.95;
    color: ${PALETTE.ink};
  }
  .kpi-val.is-accent { color: ${PALETTE.accent}; }
  .kpi-lbl {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: ${PALETTE.muted};
    margin-top: 1px;
  }

  .disp-col {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }
  .disp-hdr {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding-bottom: 3px;
    border-bottom: 2px solid ${PALETTE.ink};
  }
  .disp-list {
    flex: 1 1 auto;
    display: grid;
    grid-template-rows: repeat(12, 1fr);
    min-width: 0;
  }
  .disp-row {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 6px;
    border-bottom: 1px solid #E2E8F0;
    min-width: 0;
    overflow: hidden;
  }
  .disp-row:nth-child(even) { background: ${PALETTE.paperAlt}; }
  .disp-row:last-child { border-bottom: none; }
  .disp-place {
    flex: 0 0 78px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.8px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: ${PALETTE.accent};
    white-space: nowrap;
  }
  .disp-text {
    flex: 1 1 auto;
    min-width: 0;
    font-size: 13.8px;
    font-weight: 700;
    color: ${PALETTE.ink};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Band 6: 3 Settled Sport Finals (84px) */
  .sport-band {
    height: 84px;
    flex: 0 0 84px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    padding-bottom: 6px;
    border-bottom: 2px solid ${PALETTE.ink};
  }
  .sport-col {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 0 11px;
    border-right: 1.5px solid ${PALETTE.rule};
  }
  .sport-col:first-child { padding-left: 0; }
  .sport-col:last-child { padding-right: 0; border-right: none; }
  .sport-row { display: flex; align-items: flex-start; gap: 9px; }
  .sport-score {
    flex: 0 0 auto;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 36px;
    font-weight: 700;
    line-height: 0.9;
    color: ${PALETTE.ink};
    letter-spacing: -0.02em;
  }
  .sport-score.is-accent { color: ${PALETTE.accent}; }
  .sport-copy { display: flex; flex-direction: column; gap: 2px; }
  .sport-head {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 15.8px;
    font-weight: 700;
    line-height: 1.06;
    color: ${PALETTE.ink};
  }
  .sport-body { font-size: 12.2px; font-weight: 700; line-height: 1.16; color: ${PALETTE.ink}; }

  /* Band 7: Minimal Editorial Footer (16px) */
  .footer {
    height: 16px;
    flex: 0 0 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9.8px;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: ${PALETTE.muted};
  }
  .footer-right { color: ${PALETTE.ink}; }
</style>
</head>
<body>
  <main class="page">
    <header class="masthead">
      <div class="mast-left">
        <h1 class="mast-title">${escapeHtml(EDITION_META.masthead)}</h1>
        <p class="mast-sub">${escapeHtml(EDITION_META.editionLine)}</p>
      </div>
      <div class="mast-date">
        <span class="date-num">${escapeHtml(EDITION_META.dayNumber)}</span>
        <div class="date-stack">
          <span class="date-day">${escapeHtml(EDITION_META.weekday)}</span>
          <span class="date-month">${escapeHtml(EDITION_META.monthYear)}</span>
        </div>
      </div>
    </header>

    <section class="utc-strip" aria-label="29 November 2026 UTC chronology">
      <span class="utc-badge">29 NOV UTC</span>
      <div class="utc-track">${timelineHtml}</div>
    </section>

    <section class="hero-band" aria-label="Spain election lead, Taiwan referendum, and OPEC+">
      <div class="lead-col">
        <div>
          <div class="kicker is-accent">${escapeHtml(SPAIN_ELECTION.kicker)}</div>
          <h2 class="lead-headline">${escapeHtml(SPAIN_ELECTION.headline)}</h2>
        </div>
        <div class="lead-visual">
          <div class="lead-stat-block">
            <div class="big-seats">${SPAIN_RIGHT_SEATS}</div>
            <div class="big-seats-lbl">RIGHT BLOC (176 MAJ.)</div>
            <p class="lead-deck">PP ${ppSeats}, Vox ${voxSeats} &amp; UPN ${upnSeats} clear majority; Sánchez concedes (${SPAIN_PSOE_SEATS}).</p>
          </div>
          <div class="hemicycle-wrap">${hemicycleSvg}</div>
        </div>
        <div class="party-legend">${spainLegendHtml}</div>
      </div>

      <div class="secondary-col">
        <article class="sec-story">
          <div class="kicker">${escapeHtml(TAIWAN_VOTE.kicker)}</div>
          <h2 class="sec-head">${escapeHtml(TAIWAN_VOTE.headline)}</h2>
          <div class="co-grid">
            <div class="co-copy">
              <div class="tw-stat-row">
                <span class="tw-pct">${taiwanYesDisplay}</span>
                <span class="tw-yes">YES (7.4M vs 4.6M)</span>
              </div>
              <div class="tw-bar-wrap">
                <div class="tw-bar">
                  <div class="tw-bar-fill" style="width:${taiwanYesWidth}%"></div>
                  <div class="tw-bar-mid"></div>
                </div>
              </div>
              <p class="sec-note">${escapeHtml(TAIWAN_VOTE.note)}</p>
            </div>
            <div class="co-art"><img src="${taiwanImg}" alt="Taiwan nuclear referendum and energy" /></div>
          </div>
        </article>

        <article class="sec-story">
          <div class="kicker is-accent">${escapeHtml(OPEC_STORY.kicker)}</div>
          <h2 class="sec-head">${escapeHtml(OPEC_STORY.headline)}</h2>
          <div class="co-grid">
            <div class="co-copy">
              <span class="opec-year">${escapeHtml(OPEC_STORY.figure)}</span>
              <p class="sec-note">${escapeHtml(OPEC_STORY.summary)}</p>
            </div>
            <div class="co-art"><img src="${opecImg}" alt="OPEC+ and Hormuz energy" /></div>
          </div>
        </article>
      </div>
    </section>

    <section class="feat-band" aria-label="Six bespoke illustrated global scenes">
      ${featuresHtml}
    </section>

    <section class="mid-band" aria-label="World map, key figures, and 12 global dispatches">
      <div class="map-col">
        <div class="kicker">GLOBAL DISPATCH MAP · 10 REGIONS</div>
        <div class="map-frame">${worldMapSvg}</div>
        <div class="kpi-block">
          <div class="kicker is-accent">KEY FIGURES · 29 NOVEMBER 2026</div>
          <div class="kpi-grid">${keyFiguresHtml}</div>
        </div>
      </div>

      <div class="disp-col">
        <div class="disp-hdr">
          <span class="kicker">WORLD DISPATCHES · ALL 6 CONTINENTS</span>
          <span class="kicker is-accent">12 REGIONAL BRIEFS</span>
        </div>
        <div class="disp-list">${dispatchesHtml}</div>
      </div>
    </section>

    <section class="sport-band" aria-label="Three final sport results">
      ${sportsHtml}
    </section>

    <footer class="footer">
      <span>${escapeHtml(EDITION_META.footerSources)}</span>
      <span class="footer-right">${escapeHtml(EDITION_META.verifiedAt)}</span>
    </footer>
  </main>
</body>
</html>`;
}
