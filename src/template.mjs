import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildHemicycleSvg } from './hemicycle.mjs';
import {
  EDITION_META,
  ILLUSTRATED_FEATURES,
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
  const hemicycleSvg = buildHemicycleSvg(388, 150);
  const worldMapSvg = buildWorldMapSvg(388, 220);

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
  const opecImg = loadImageDataUri(assetsDir, OPEC_STORY.imageFile);

  const featuresHtml = ILLUSTRATED_FEATURES.map((f) => {
    const src = loadImageDataUri(assetsDir, f.imageFile);
    return `
      <article class="feat-card">
        <div class="feat-art"><img src="${src}" alt="${escapeHtml(f.headline)}" /></div>
        <div class="kicker ${f.accent ? 'is-accent' : ''}">${escapeHtml(f.kicker)}</div>
        <h3 class="feat-head">${escapeHtml(f.headline)}</h3>
        <p class="feat-body">${escapeHtml(f.summary)}</p>
      </article>`;
  }).join('');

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
    padding: 12px 24px 10px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: ${PALETTE.paper};
  }
  .kicker {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.6px;
    font-weight: 700;
    letter-spacing: 0.07em;
    color: ${PALETTE.muted};
    text-transform: uppercase;
    line-height: 1.12;
  }
  .kicker.is-accent { color: ${PALETTE.accent}; }

  /* Band 1: Print Broadsheet Masthead (72px) */
  .masthead {
    height: 72px;
    flex: 0 0 72px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding-top: 4px;
    padding-bottom: 6px;
    border-top: 4px solid ${PALETTE.ink};
    border-bottom: 2px solid ${PALETTE.ink};
  }
  .mast-left { display: flex; flex-direction: column; gap: 2px; }
  .mast-title {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 48px;
    font-weight: 700;
    letter-spacing: -0.015em;
    line-height: 0.92;
    color: ${PALETTE.ink};
  }
  .mast-sub {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: ${PALETTE.muted};
  }
  .mast-date {
    display: flex;
    align-items: center;
    gap: 10px;
    background: ${PALETTE.accent};
    color: #FFFFFF;
    padding: 6px 14px 5px 12px;
    border-left: 5px solid ${PALETTE.ink};
  }
  .date-num {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 48px;
    font-weight: 700;
    line-height: 0.85;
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

  /* Band 2: Bold 29 Nov UTC Chronology Strip (26px) */
  .utc-strip {
    height: 26px;
    flex: 0 0 26px;
    background: ${PALETTE.ink};
    color: ${PALETTE.paper};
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
    font-weight: 600;
    color: ${PALETTE.paper};
    white-space: nowrap;
  }
  .utc-time {
    color: ${PALETTE.gold};
    font-weight: 700;
    margin-right: 2px;
  }

  /* Band 3: Hero Lead (588px) + Two Secondary Data/Art Leads (370px) */
  .hero-band {
    height: 272px;
    flex: 0 0 272px;
    display: grid;
    grid-template-columns: 588px 370px;
    column-gap: 18px;
    padding-bottom: 6px;
    border-bottom: 1.5px solid ${PALETTE.rule};
  }
  .lead-col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding-right: 12px;
    border-right: 1px solid ${PALETTE.rule};
  }
  .lead-headline {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 50px;
    font-weight: 700;
    line-height: 0.96;
    letter-spacing: -0.02em;
    color: ${PALETTE.ink};
    margin-top: 2px;
  }
  .lead-visual {
    display: grid;
    grid-template-columns: 180px 1fr;
    column-gap: 8px;
    align-items: end;
  }
  .lead-stat-block { display: flex; flex-direction: column; gap: 3px; padding-bottom: 3px; }
  .big-seats {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 78px;
    font-weight: 700;
    line-height: 0.86;
    color: ${PALETTE.ink};
    letter-spacing: -0.03em;
  }
  .big-seats-lbl {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: ${PALETTE.accent};
  }
  .lead-deck { font-size: 12.6px; font-weight: 600; line-height: 1.24; color: ${PALETTE.ink}; }
  .hemicycle-wrap svg { display: block; width: 388px; height: 150px; }
  .party-legend {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 3px 6px;
    padding-top: 4px;
    border-top: 1px solid ${PALETTE.rule};
    font-size: 10.6px;
    color: ${PALETTE.ink};
  }
  .party-chip { display: inline-flex; align-items: center; gap: 3.5px; white-space: nowrap; }
  .party-chip i { width: 7.5px; height: 7.5px; border-radius: 50%; display: inline-block; }

  .secondary-col { display: flex; flex-direction: column; justify-content: space-between; }
  .sec-story { display: flex; flex-direction: column; gap: 2.5px; }
  .sec-story + .sec-story { padding-top: 7px; border-top: 1px solid ${PALETTE.rule}; }
  .sec-head {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 22px;
    font-weight: 700;
    line-height: 1.06;
    color: ${PALETTE.ink};
  }
  .tw-stat-row { display: flex; align-items: baseline; gap: 8px; }
  .tw-pct {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 42px;
    font-weight: 700;
    line-height: 0.9;
    color: ${PALETTE.ink};
  }
  .tw-yes {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 15.5px;
    font-weight: 700;
    color: ${PALETTE.accent};
    letter-spacing: 0.04em;
  }
  .tw-bar-wrap { display: flex; flex-direction: column; gap: 2px; }
  .tw-bar { height: 10px; width: 100%; background: ${PALETTE.rule}; position: relative; overflow: hidden; }
  .tw-bar-fill { height: 100%; background: ${PALETTE.ink}; }
  .tw-bar-mid { position: absolute; left: 50%; top: 0; bottom: 0; width: 1.5px; background: ${PALETTE.paper}; }
  .tw-bar-meta {
    display: flex;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.2px;
    font-weight: 700;
    color: ${PALETTE.muted};
  }
  .sec-note { font-size: 12.2px; font-weight: 600; line-height: 1.22; color: ${PALETTE.ink}; }
  .opec-grid {
    display: grid;
    grid-template-columns: 1fr 118px;
    gap: 10px;
    align-items: center;
    margin-top: 1px;
  }
  .opec-copy { display: flex; flex-direction: column; gap: 2px; }
  .opec-year {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 34px;
    font-weight: 700;
    line-height: 0.9;
    color: ${PALETTE.accent};
  }
  .opec-art {
    width: 118px;
    height: 74px;
    border: 1px solid ${PALETTE.rule};
    overflow: hidden;
  }
  .opec-art img { width: 100%; height: 100%; object-fit: cover; display: block; }

  /* Band 4: 4 Large Print-Framed Bespoke Editorial Illustrated Features (188px) */
  .feat-band {
    height: 188px;
    flex: 0 0 188px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    padding-bottom: 7px;
    border-bottom: 1.5px solid ${PALETTE.rule};
  }
  .feat-card {
    display: flex;
    flex-direction: column;
    gap: 2.5px;
    padding: 0 10px;
    border-right: 1px solid ${PALETTE.rule};
    overflow: hidden;
  }
  .feat-card:first-child { padding-left: 0; }
  .feat-card:last-child { padding-right: 0; border-right: none; }
  .feat-art {
    height: 100px;
    flex: 0 0 100px;
    border: 1px solid ${PALETTE.rule};
    border-top: 2.5px solid ${PALETTE.ink};
    overflow: hidden;
    margin-bottom: 2px;
  }
  .feat-art img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .feat-head {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 17.5px;
    font-weight: 700;
    line-height: 1.06;
    color: ${PALETTE.ink};
    white-space: nowrap;
    overflow: hidden;
  }
  .feat-body {
    font-size: 12.4px;
    font-weight: 600;
    line-height: 1.2;
    color: ${PALETTE.ink};
  }

  /* Band 5: Clean World Map (392px) + 12 Crisp 13.0px BOLD Single-Line Dispatches (570px) */
  .mid-band {
    height: 274px;
    flex: 0 0 274px;
    display: grid;
    grid-template-columns: 392px 1fr;
    column-gap: 14px;
    padding-bottom: 7px;
    border-bottom: 1.5px solid ${PALETTE.rule};
  }
  .map-col {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-right: 10px;
    border-right: 1px solid ${PALETTE.rule};
  }
  .map-frame {
    flex: 1 1 auto;
    border: 1px solid ${PALETTE.rule};
    background: ${PALETTE.sea};
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .map-frame svg { display: block; width: 388px; height: 220px; }
  .map-cap {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: ${PALETTE.muted};
    display: flex;
    justify-content: space-between;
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
    border-bottom: 1.5px solid ${PALETTE.ink};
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
    padding: 0 5px;
    border-bottom: 1px solid #DBD7CB;
    min-width: 0;
    overflow: hidden;
  }
  .disp-row:nth-child(even) { background: ${PALETTE.paperAlt}; }
  .disp-row:last-child { border-bottom: none; }
  .disp-place {
    flex: 0 0 74px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.2px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: ${PALETTE.accent};
    white-space: nowrap;
  }
  .disp-text {
    flex: 1 1 auto;
    min-width: 0;
    font-size: 13px;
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
    padding-bottom: 7px;
    border-bottom: 2px solid ${PALETTE.ink};
  }
  .sport-col {
    display: flex;
    flex-direction: column;
    gap: 2.5px;
    padding: 0 12px;
    border-right: 1px solid ${PALETTE.rule};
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
    line-height: 1.08;
    color: ${PALETTE.ink};
  }
  .sport-body { font-size: 12.2px; font-weight: 600; line-height: 1.18; color: ${PALETTE.ink}; }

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
            <p class="lead-deck">PP ${ppSeats}, Vox ${voxSeats} &amp; UPN ${upnSeats} win majority; Sánchez concedes (${SPAIN_PSOE_SEATS}).</p>
          </div>
          <div class="hemicycle-wrap">${hemicycleSvg}</div>
        </div>
        <div class="party-legend">${spainLegendHtml}</div>
      </div>

      <div class="secondary-col">
        <article class="sec-story">
          <div class="kicker">${escapeHtml(TAIWAN_VOTE.kicker)}</div>
          <h2 class="sec-head">${escapeHtml(TAIWAN_VOTE.headline)}</h2>
          <div class="tw-stat-row">
            <span class="tw-pct">${taiwanYesDisplay}</span>
            <span class="tw-yes">YES OF VALID VOTES</span>
          </div>
          <div class="tw-bar-wrap">
            <div class="tw-bar">
              <div class="tw-bar-fill" style="width:${taiwanYesWidth}%"></div>
              <div class="tw-bar-mid"></div>
            </div>
            <div class="tw-bar-meta">
              <span>YES: 7.4 MILLION (62%)</span>
              <span>NO: 4.6 MILLION (38%)</span>
            </div>
          </div>
          <p class="sec-note">${escapeHtml(TAIWAN_VOTE.note)}</p>
        </article>

        <article class="sec-story">
          <div class="kicker is-accent">${escapeHtml(OPEC_STORY.kicker)}</div>
          <h2 class="sec-head">${escapeHtml(OPEC_STORY.headline)}</h2>
          <div class="opec-grid">
            <div class="opec-copy">
              <span class="opec-year">${escapeHtml(OPEC_STORY.figure)}</span>
              <p class="sec-note">${escapeHtml(OPEC_STORY.summary)}</p>
            </div>
            <div class="opec-art"><img src="${opecImg}" alt="OPEC+ and Hormuz energy" /></div>
          </div>
        </article>
      </div>
    </section>

    <section class="feat-band" aria-label="Four illustrated global features">
      ${featuresHtml}
    </section>

    <section class="mid-band" aria-label="Editorial world map and 10 bold global dispatches">
      <div class="map-col">
        <div class="kicker">GLOBAL DISPATCH MAP · ALL 6 CONTINENTS</div>
        <div class="map-frame">${worldMapSvg}</div>
        <div class="map-cap">
          <span>SEVEN KEY LOCATIONS</span>
          <span>29 NOVEMBER 2026</span>
        </div>
      </div>

      <div class="disp-col">
        <div class="disp-hdr">
          <span class="kicker">WORLD DISPATCHES · ALL 6 CONTINENTS</span>
          <span class="kicker is-accent">12 KEY BRIEFS</span>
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
