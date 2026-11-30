import { buildHemicycleSvg } from './hemicycle.mjs';
import {
  BRIEFINGS,
  EDITION_META,
  GLOBAL_SIDEBAR,
  HUMANITARIAN_LEAD,
  OPEC_STORY,
  PALETTE,
  SPAIN_ELECTION,
  SPAIN_PSOE_SEATS,
  SPAIN_RIGHT_SEATS,
  SPORT_FINALS,
  TAIWAN_VOTE,
  TAIWAN_YES_PCT,
} from './stories.mjs';
import { buildWorldMapSvg } from './world-map.mjs';

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function buildInfographicHtml() {
  const hemicycleSvg = buildHemicycleSvg(392, 176);
  const worldMapSvg = buildWorldMapSvg(600, 236);

  const ppSeats = SPAIN_ELECTION.parties.find((p) => p.id === 'pp')?.seats ?? 0;
  const voxSeats = SPAIN_ELECTION.parties.find((p) => p.id === 'vox')?.seats ?? 0;
  const upnSeats = SPAIN_ELECTION.parties.find((p) => p.id === 'upn')?.seats ?? 0;

  const spainLegendHtml = SPAIN_ELECTION.parties
    .map(
      (p) =>
        `<span class="party-chip"><i style="background:${p.color}"></i>${escapeHtml(p.name)} <b>${p.seats}</b></span>`
    )
    .join('');

  const taiwanYesWidth = TAIWAN_YES_PCT.toFixed(2);
  const taiwanYesDisplay = `${Math.round(TAIWAN_YES_PCT)}%`;

  const sidebarHtml = GLOBAL_SIDEBAR.map(
    (item) => `
      <article class="side-item">
        <div class="kicker">${escapeHtml(item.kicker)}</div>
        <h3 class="side-head">${escapeHtml(item.headline)}</h3>
        <p class="side-body">${escapeHtml(item.detail)}</p>
      </article>`
  ).join('');

  const briefingsHtml = BRIEFINGS.map(
    (b) => `
      <article class="brief-col">
        <div class="kicker">${escapeHtml(b.kicker)}</div>
        <h3 class="brief-head">${escapeHtml(b.headline)}</h3>
        <p class="brief-body">${escapeHtml(b.body)}</p>
      </article>`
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
    padding: 18px 32px 14px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: ${PALETTE.paper};
  }

  /* Common typographic kickers */
  .kicker {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.6px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: ${PALETTE.muted};
    text-transform: uppercase;
    line-height: 1.15;
  }
  .kicker.is-accent {
    color: ${PALETTE.accent};
  }

  /* Band 1: Print Broadsheet Masthead (86px) */
  .masthead {
    height: 86px;
    flex: 0 0 86px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding-top: 6px;
    padding-bottom: 8px;
    border-top: 4px solid ${PALETTE.ink};
    border-bottom: 2.5px solid ${PALETTE.ink};
    box-shadow: 0 3px 0 ${PALETTE.paper}, 0 4px 0 ${PALETTE.rule};
  }
  .mast-left {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .mast-title {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 54px;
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
    align-items: baseline;
    gap: 10px;
  }
  .date-num {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 60px;
    font-weight: 700;
    line-height: 0.88;
    color: ${PALETTE.accent};
    letter-spacing: -0.02em;
  }
  .date-stack {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding-bottom: 2px;
  }
  .date-day {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.09em;
    color: ${PALETTE.ink};
    line-height: 1;
  }
  .date-month {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: ${PALETTE.muted};
    line-height: 1;
  }

  /* Band 2: Lead Story (600px) + Two Secondary Leads (336px) */
  .hero-band {
    margin-top: 4px;
    height: 322px;
    flex: 0 0 322px;
    display: grid;
    grid-template-columns: 600px 336px;
    column-gap: 24px;
    padding-bottom: 10px;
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
    font-size: 56px;
    font-weight: 700;
    line-height: 0.98;
    letter-spacing: -0.02em;
    color: ${PALETTE.ink};
    margin-top: 3px;
  }
  .lead-visual {
    display: grid;
    grid-template-columns: 186px 1fr;
    column-gap: 10px;
    align-items: end;
    margin-top: 4px;
  }
  .lead-stat-block {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-bottom: 4px;
  }
  .big-seats {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 84px;
    font-weight: 700;
    line-height: 0.86;
    color: ${PALETTE.ink};
    letter-spacing: -0.03em;
  }
  .big-seats-lbl {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 12.2px;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: ${PALETTE.accent};
  }
  .lead-deck {
    font-size: 12.6px;
    line-height: 1.28;
    color: ${PALETTE.ink};
    margin-top: 2px;
  }
  .hemicycle-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .hemicycle-wrap svg {
    display: block;
    width: 392px;
    height: 176px;
  }
  .party-legend {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 4px 8px;
    padding-top: 4px;
    border-top: 1px solid ${PALETTE.rule};
    font-size: 10.6px;
    color: ${PALETTE.ink};
  }
  .party-chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
  }
  .party-chip i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
  }

  /* Secondary Column (Taiwan + OPEC+) */
  .secondary-col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .sec-story {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .sec-story + .sec-story {
    padding-top: 11px;
    border-top: 1px solid ${PALETTE.rule};
  }
  .sec-head {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 24px;
    font-weight: 700;
    line-height: 1.08;
    color: ${PALETTE.ink};
  }
  .tw-stat-row {
    display: flex;
    align-items: baseline;
    gap: 8px;
    margin-top: 2px;
  }
  .tw-pct {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 50px;
    font-weight: 700;
    line-height: 0.9;
    color: ${PALETTE.ink};
  }
  .tw-yes {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 18px;
    font-weight: 700;
    color: ${PALETTE.accent};
    letter-spacing: 0.04em;
  }
  .tw-bar-wrap {
    margin-top: 2px;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .tw-bar {
    height: 11px;
    width: 100%;
    background: ${PALETTE.rule};
    position: relative;
    overflow: hidden;
  }
  .tw-bar-fill {
    height: 100%;
    background: ${PALETTE.ink};
  }
  .tw-bar-mid {
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 1.5px;
    background: ${PALETTE.paper};
  }
  .tw-bar-meta {
    display: flex;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.2px;
    font-weight: 700;
    color: ${PALETTE.muted};
  }
  .sec-note {
    font-size: 12.6px;
    line-height: 1.25;
    color: ${PALETTE.ink};
  }
  .opec-row {
    display: flex;
    align-items: baseline;
    gap: 10px;
    margin-top: 2px;
  }
  .opec-year {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 38px;
    font-weight: 700;
    line-height: 0.92;
    color: ${PALETTE.accent};
  }
  .opec-lbl {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.2px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: ${PALETTE.muted};
  }

  /* Band 3: Middle World Map (600px) + Humanitarian & Global Sidebar (336px) */
  .mid-band {
    height: 274px;
    flex: 0 0 274px;
    display: grid;
    grid-template-columns: 600px 336px;
    column-gap: 24px;
    padding-bottom: 10px;
    border-bottom: 1.5px solid ${PALETTE.rule};
  }
  .map-col {
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding-right: 12px;
    border-right: 1px solid ${PALETTE.rule};
  }
  .map-frame {
    border: 1px solid ${PALETTE.rule};
    background: ${PALETTE.sea};
    overflow: hidden;
  }
  .map-frame svg {
    display: block;
    width: 100%;
    height: 236px;
  }
  .global-col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .ebola-lead {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding-bottom: 5px;
    border-bottom: 1px solid ${PALETTE.rule};
  }
  .ebola-stat {
    display: flex;
    align-items: baseline;
    gap: 7px;
  }
  .ebola-num {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 35px;
    font-weight: 700;
    line-height: 0.92;
    color: ${PALETTE.accent};
  }
  .ebola-unit {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 16.5px;
    font-weight: 700;
    color: ${PALETTE.ink};
  }
  .side-item {
    display: flex;
    flex-direction: column;
    gap: 1px;
    padding-top: 4px;
    border-top: 1px solid ${PALETTE.rule};
  }
  .side-item:first-of-type {
    border-top: none;
    padding-top: 0;
  }
  .side-head {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 15.5px;
    font-weight: 700;
    line-height: 1.1;
    color: ${PALETTE.ink};
  }
  .side-body {
    font-size: 11.7px;
    line-height: 1.18;
    color: ${PALETTE.ink};
  }

  /* Band 4: 4-Column World Briefings (116px) */
  .brief-band {
    height: 116px;
    flex: 0 0 116px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    padding-bottom: 9px;
    border-bottom: 1.5px solid ${PALETTE.rule};
  }
  .brief-col {
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 0 12px;
    border-right: 1px solid ${PALETTE.rule};
  }
  .brief-col:first-child { padding-left: 0; }
  .brief-col:last-child { padding-right: 0; border-right: none; }
  .brief-head {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 20px;
    font-weight: 700;
    line-height: 1.08;
    color: ${PALETTE.ink};
  }
  .brief-body {
    font-size: 13.2px;
    line-height: 1.24;
    color: ${PALETTE.ink};
  }

  /* Band 5: 3 Settled Sport Finals (100px) */
  .sport-band {
    height: 100px;
    flex: 0 0 100px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    padding-bottom: 8px;
    border-bottom: 2px solid ${PALETTE.ink};
  }
  .sport-col {
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 0 14px;
    border-right: 1px solid ${PALETTE.rule};
  }
  .sport-col:first-child { padding-left: 0; }
  .sport-col:last-child { padding-right: 0; border-right: none; }
  .sport-row {
    display: flex;
    align-items: flex-start;
    gap: 10px;
  }
  .sport-score {
    flex: 0 0 auto;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 36px;
    font-weight: 700;
    line-height: 0.9;
    color: ${PALETTE.ink};
    letter-spacing: -0.02em;
  }
  .sport-score.is-accent {
    color: ${PALETTE.accent};
  }
  .sport-copy {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .sport-head {
    font-family: Georgia, Cambria, 'Times New Roman', serif;
    font-size: 15.5px;
    font-weight: 700;
    line-height: 1.1;
    color: ${PALETTE.ink};
  }
  .sport-body {
    font-size: 11.8px;
    line-height: 1.18;
    color: ${PALETTE.muted};
  }

  /* Band 6: Minimal Editorial Footer (18px) */
  .footer {
    height: 18px;
    flex: 0 0 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9.8px;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: ${PALETTE.muted};
  }
  .footer-right {
    color: ${PALETTE.ink};
  }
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

    <section class="hero-band" aria-label="Lead story and two secondary leads">
      <div class="lead-col">
        <div>
          <div class="kicker is-accent">${escapeHtml(SPAIN_ELECTION.kicker)}</div>
          <h2 class="lead-headline">${escapeHtml(SPAIN_ELECTION.headline)}</h2>
        </div>
        <div class="lead-visual">
          <div class="lead-stat-block">
            <div class="big-seats">${SPAIN_RIGHT_SEATS}</div>
            <div class="big-seats-lbl">RIGHT BLOC SEATS (176 MAJ.)</div>
            <p class="lead-deck">PP ${ppSeats}, Vox ${voxSeats} &amp; UPN ${upnSeats} clear majority; Sánchez concedes at ${SPAIN_PSOE_SEATS}.</p>
          </div>
          <div class="hemicycle-wrap">
            ${hemicycleSvg}
          </div>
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
              <span>YES: 7,434,677 (61.99%)</span>
              <span>NO: 4,557,768</span>
            </div>
          </div>
          <p class="sec-note">${escapeHtml(TAIWAN_VOTE.note)}</p>
        </article>

        <article class="sec-story">
          <div class="kicker is-accent">${escapeHtml(OPEC_STORY.kicker)}</div>
          <h2 class="sec-head">${escapeHtml(OPEC_STORY.headline)}</h2>
          <div class="opec-row">
            <span class="opec-year">${escapeHtml(OPEC_STORY.figure)}</span>
            <span class="opec-lbl">${escapeHtml(OPEC_STORY.figureLabel)}</span>
          </div>
          <p class="sec-note">${escapeHtml(OPEC_STORY.summary)}</p>
        </article>
      </div>
    </section>

    <section class="mid-band" aria-label="Editorial world map and humanitarian global sidebar">
      <div class="map-col">
        <div class="kicker">GLOBAL DISPATCH MAP · SEVEN KEY LOCATIONS ACROSS SIX CONTINENTS</div>
        <div class="map-frame">${worldMapSvg}</div>
      </div>

      <div class="global-col">
        <article class="ebola-lead">
          <div class="kicker is-accent">${escapeHtml(HUMANITARIAN_LEAD.kicker)}</div>
          <div class="ebola-stat">
            <span class="ebola-num">${escapeHtml(HUMANITARIAN_LEAD.figure)}</span>
            <span class="ebola-unit">${escapeHtml(HUMANITARIAN_LEAD.unit)}</span>
          </div>
          <p class="side-body">${escapeHtml(HUMANITARIAN_LEAD.summary)}</p>
        </article>
        ${sidebarHtml}
      </div>
    </section>

    <section class="brief-band" aria-label="Four global briefings">
      ${briefingsHtml}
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
