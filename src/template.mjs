import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { COVER_STORIES, EDITION_META, MAP_LEGEND } from './stories.mjs';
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

function renderStoryTile(story, assetsDir) {
  const src = loadImageDataUri(assetsDir, story.imageFile);
  return `
    <article class="story-tile" style="--accent:${story.color}">
      <header class="tile-bar">
        <span class="tile-region">${escapeHtml(story.region)}</span>
        <span class="tile-num">${story.id}</span>
      </header>
      <div class="tile-art">
        <img src="${src}" alt="${escapeHtml(story.headline)}" />
      </div>
      <div class="tile-copy">
        <h2 class="tile-headline">${escapeHtml(story.headline)}</h2>
        <p class="tile-label">${escapeHtml(story.label)}</p>
      </div>
    </article>`;
}

function renderCenterMapTile() {
  const mapSvg = buildWorldMapSvg(326, 188);
  const legendHtml = MAP_LEGEND.map(
    (item) =>
      `<span class="legend-chip"><i style="background:${item.color}"></i>${escapeHtml(item.label)}</span>`
  ).join('');

  return `
    <section class="center-tile" aria-label="World news map for 29 November 2026">
      <header class="center-bar">
        <span>GLOBAL DISPATCH MAP</span>
        <span class="gold">29 NOV 2026</span>
      </header>
      <div class="center-map">${mapSvg}</div>
      <div class="center-caption">
        <div class="center-title">8 Major Stories · 6 Regions</div>
        <div class="center-legend">${legendHtml}</div>
      </div>
    </section>`;
}

export function buildInfographicHtml(assetsDir) {
  const bySlot = new Map(COVER_STORIES.map((s) => [s.slot, s]));
  const tiles = [];
  for (let slot = 1; slot <= 9; slot += 1) {
    if (slot === 5) {
      tiles.push(renderCenterMapTile());
    } else {
      tiles.push(renderStoryTile(bySlot.get(slot), assetsDir));
    }
  }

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
    color: #101E33;
    font-family: 'Segoe UI', Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    padding: 9px 10px 8px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    background: #F6F2E9;
    border: 1px solid #CFC6B2;
  }

  /* Bold Masthead — 100% legible even at 250px */
  .masthead {
    height: 84px;
    flex: 0 0 84px;
    background: #101E33;
    border-top: 4px solid #C83E2B;
    border-bottom: 3px solid #D99B26;
    padding: 0 18px;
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
    font-size: 42px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: #FBF8F1;
    line-height: 1;
  }
  .brand-sub {
    margin-top: 4px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 11.4px;
    font-weight: 600;
    letter-spacing: 0.07em;
    color: #ECC56B;
  }
  .date-pill {
    background: #C83E2B;
    color: #FFFFFF;
    border-left: 5px solid #F0C35A;
    padding: 9px 16px 7px 14px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 28px;
    font-weight: 700;
    letter-spacing: 0.04em;
    line-height: 1;
  }

  /* 3x3 Visual Cover Grid — Every tile 328x297px, ZERO micro-text */
  .cover-grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: repeat(3, 1fr);
    gap: 9px;
  }
  .story-tile {
    background: #FFFFFF;
    border: 1.5px solid #C6BCA7;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .tile-bar {
    height: 27px;
    flex: 0 0 27px;
    background: var(--accent);
    color: #FFFFFF;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .tile-region {
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 13.5px;
    font-weight: 700;
    letter-spacing: 0.08em;
  }
  .tile-num {
    width: 21px;
    height: 21px;
    border-radius: 50%;
    background: #101E33;
    border: 1.6px solid #FFFFFF;
    color: #FFFFFF;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 12px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .tile-art {
    height: 174px;
    flex: 0 0 174px;
    overflow: hidden;
    background: #14253D;
  }
  .tile-art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .tile-copy {
    flex: 1;
    padding: 7px 10px 6px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 4px;
    overflow: hidden;
  }
  .tile-headline {
    font-family: Georgia, Cambria, serif;
    font-size: 21.8px;
    font-weight: 700;
    letter-spacing: -0.01em;
    line-height: 1.08;
    color: #0D1B2E;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tile-label {
    font-family: 'Segoe UI', Arial, sans-serif;
    font-size: 15.2px;
    font-weight: 700;
    line-height: 1.2;
    color: #1F2F42;
  }

  /* Center Map Tile */
  .center-tile {
    background: #101E33;
    border: 2px solid #D99B26;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .center-bar {
    height: 26px;
    flex: 0 0 26px;
    background: #101E33;
    color: #FBF8F1;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 12.2px;
    font-weight: 700;
    letter-spacing: 0.07em;
  }
  .center-bar .gold { color: #F0C35A; }
  .center-map {
    height: 188px;
    flex: 0 0 188px;
    overflow: hidden;
    line-height: 0;
  }
  .center-map svg { display: block; width: 326px; height: 188px; }
  .center-caption {
    flex: 1;
    background: #101E33;
    padding: 6px 10px 6px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 6px;
  }
  .center-title {
    font-family: Georgia, Cambria, serif;
    font-size: 17px;
    font-weight: 700;
    color: #FBF8F1;
    text-align: center;
    line-height: 1.1;
  }
  .center-legend {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 2px;
  }
  .legend-chip {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: #E3EAF2;
  }
  .legend-chip i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
  }
  .footer {
    height: 18px;
    flex: 0 0 18px;
    border-top: 1px solid #CFC6B2;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: Bahnschrift, 'Segoe UI', Arial, sans-serif;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.05em;
    color: #384757;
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

    <section class="cover-grid">${tiles.join('')}</section>

    <footer class="footer">${escapeHtml(EDITION_META.footerLine)}</footer>
  </main>
</body>
</html>`;
}
