import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  BRIEF_STORIES,
  EDITION_META,
  FEATURE_STORIES,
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
  const filePath = join(assetsDir, filename);
  const b64 = readFileSync(filePath).toString('base64');
  return `data:image/jpeg;base64,${b64}`;
}

function renderFeatureCard(story, assetsDir) {
  const src = loadImageDataUri(assetsDir, story.imageFile);
  return `
    <article class="feature-card" style="--accent:${story.color}">
      <header class="card-bar">
        <span class="bar-region">${escapeHtml(story.region)}</span>
        <span class="bar-pin">${story.id}</span>
      </header>
      <div class="feature-art">
        <img src="${src}" alt="${escapeHtml(story.headline)}" />
      </div>
      <div class="feature-copy">
        <h2 class="feature-title">${escapeHtml(story.headline)}</h2>
        <p class="feature-summary">${escapeHtml(story.summary)}</p>
      </div>
    </article>`;
}

function renderBriefCard(story) {
  return `
    <article class="brief-card" style="--accent:${story.color}">
      <header class="brief-top">
        <span class="brief-pin">${story.id}</span>
        <span class="brief-region">${escapeHtml(story.region)}</span>
      </header>
      <h3 class="brief-title">${escapeHtml(story.headline)}</h3>
      <p class="brief-summary">${escapeHtml(story.summary)}</p>
    </article>`;
}

export function buildInfographicHtml(assetsDir) {
  const featuresHtml = FEATURE_STORIES.map((s) => renderFeatureCard(s, assetsDir)).join('');
  const briefsHtml = BRIEF_STORIES.map(renderBriefCard).join('');
  const mapSvg = buildWorldMapSvg(432, 294);
  const legendHtml = MAP_LEGEND.map(
    (item) =>
      `<span class="legend-item"><i style="background:${item.color}"></i>${escapeHtml(item.label)}</span>`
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
    background: #F6F2E9;
    color: #122033;
    font-family: 'Segoe UI', Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 9px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    background: #F6F2E9;
    border: 1px solid #CFC6B2;
  }

  /* Band 1: Bold Masthead (Readable even at 250px) */
  .masthead {
    height: 82px;
    flex: 0 0 82px;
    background: #101E33;
    border-top: 4px solid #C83E2B;
    border-bottom: 2.5px solid #D99B26;
    padding: 0 16px;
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
    font-size: 38px;
    font-weight: 700;
    letter-spacing: 0.03em;
    color: #FBF8F1;
    line-height: 1;
  }
  .brand-sub {
    margin-top: 4px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 0.11em;
    color: #EBC46B;
  }
  .date-pill {
    background: #C83E2B;
    color: #FFFFFF;
    border-left: 5px solid #F0C35A;
    padding: 8px 15px 6px 13px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 26px;
    font-weight: 700;
    letter-spacing: 0.04em;
    line-height: 1.05;
  }

  /* Band 2: 6 Large Illustrated Lead Stories (2 rows x 3 cols) */
  .feature-grid {
    height: 544px;
    flex: 0 0 544px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 8px;
  }
  .feature-card {
    background: #FFFDF8;
    border: 1px solid #D4CBB7;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .card-bar {
    height: 22px;
    flex: 0 0 22px;
    background: var(--accent);
    color: #FFFFFF;
    padding: 0 9px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .bar-region {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.8px;
    font-weight: 700;
    letter-spacing: 0.07em;
  }
  .bar-pin {
    width: 17px;
    height: 17px;
    border-radius: 50%;
    background: #101E33;
    border: 1.5px solid #FFFFFF;
    color: #FFFFFF;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .feature-art {
    height: 144px;
    flex: 0 0 144px;
    overflow: hidden;
    background: #14253D;
  }
  .feature-art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .feature-copy {
    flex: 1;
    padding: 8px 10px 7px;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 4px;
    overflow: hidden;
  }
  .feature-title {
    font-family: Georgia, Cambria, serif;
    font-size: 17px;
    font-weight: 700;
    line-height: 1.12;
    color: #101E33;
  }
  .feature-summary {
    font-size: 12.1px;
    line-height: 1.28;
    color: #2C3B4D;
  }

  /* Band 3: Bottom Clean 12-Pin World Map + 6 Large-Print Global Briefs */
  .bottom-band {
    height: 344px;
    flex: 0 0 344px;
    display: grid;
    grid-template-columns: 434px 1fr;
    gap: 8px;
  }
  .map-card {
    background: #FFFDF8;
    border: 1px solid #C8BFA8;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .map-header {
    height: 24px;
    flex: 0 0 24px;
    background: #101E33;
    color: #FBF8F1;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.07em;
  }
  .map-header .gold { color: #F0C35A; }
  .map-body {
    height: 294px;
    flex: 0 0 294px;
    overflow: hidden;
    line-height: 0;
  }
  .map-body svg { display: block; width: 432px; height: 294px; }
  .map-legend {
    height: 24px;
    flex: 0 0 24px;
    background: #EFEAE0;
    border-top: 1px solid #D4CBB7;
    padding: 0 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9.6px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: #203042;
  }
  .legend-item i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
  }

  .brief-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: 7px;
  }
  .brief-card {
    background: #FFFDF8;
    border: 1px solid #D4CBB7;
    border-left: 4px solid var(--accent);
    padding: 7px 9px 6px;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 3px;
    overflow: hidden;
  }
  .brief-top {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .brief-pin {
    flex: 0 0 18px;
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
  .brief-region {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: var(--accent);
  }
  .brief-title {
    font-family: Georgia, Cambria, serif;
    font-size: 14.5px;
    font-weight: 700;
    line-height: 1.15;
    color: #101E33;
  }
  .brief-summary {
    font-size: 11.4px;
    line-height: 1.26;
    color: #2C3B4D;
  }

  /* Band 4: Crisp Footer */
  .footer {
    height: 14px;
    flex: 0 0 14px;
    border-top: 1px solid #CFC6B2;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 9.2px;
    font-weight: 600;
    letter-spacing: 0.07em;
    color: #465464;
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

    <section class="feature-grid">${featuresHtml}</section>

    <section class="bottom-band">
      <div class="map-card">
        <div class="map-header">
          <span>WORLD DISPATCH MAP</span>
          <span class="gold">12 LOCATIONS · 29 NOV</span>
        </div>
        <div class="map-body">${mapSvg}</div>
        <div class="map-legend">${legendHtml}</div>
      </div>
      <div class="brief-grid">${briefsHtml}</div>
    </section>

    <footer class="footer">${escapeHtml(EDITION_META.footerLine)}</footer>
  </main>
</body>
</html>`;
}
