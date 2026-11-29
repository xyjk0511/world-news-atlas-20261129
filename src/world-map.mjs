import { BRIEF_STORIES, FEATURE_STORIES } from './stories.mjs';

const CONTINENT_POLYGONS = [
  // North America
  [
    [-166, 65], [-160, 70], [-138, 70], [-122, 69], [-108, 67], [-94, 62],
    [-82, 64], [-78, 53], [-66, 59], [-55, 52], [-60, 45], [-70, 42],
    [-75, 35], [-81, 31], [-80, 25], [-83, 29], [-90, 29], [-97, 26],
    [-96, 19], [-88, 21], [-83, 10], [-78, 8], [-82, 9], [-88, 13],
    [-95, 16], [-105, 20], [-110, 24], [-115, 31], [-121, 35], [-124, 42],
    [-125, 49], [-135, 57], [-152, 60], [-162, 55],
  ],
  // Greenland
  [
    [-52, 60], [-42, 61], [-32, 68], [-20, 75], [-24, 80], [-45, 81],
    [-60, 78], [-55, 70], [-52, 64],
  ],
  // Cuba
  [[-84.5, 22], [-79, 23], [-74.5, 20.5], [-77, 19.8], [-82, 21.5]],
  // South America
  [
    [-78, 9], [-72, 11], [-62, 10], [-50, 1], [-35, -6], [-39, -15],
    [-42, -23], [-52, -33], [-58, -38], [-65, -43], [-68, -54], [-74, -52],
    [-73, -40], [-71, -30], [-71, -18], [-81, -5], [-79, 2],
  ],
  // UK & Ireland
  [[-5.5, 50], [1.6, 51.2], [1.2, 53.5], [-2, 58.5], [-5.5, 58], [-5, 54]],
  [[-10, 51.6], [-6.2, 52.1], [-6.2, 55.1], [-9.6, 54.4]],
  // Continental Europe
  [
    [-9.2, 37], [-9.2, 43], [-2, 43.4], [-4.5, 48.2], [2, 51], [8, 54],
    [10, 57], [13, 55], [20, 55], [28, 60], [32, 66], [42, 67],
    [58, 69], [60, 54], [48, 46], [40, 44], [36, 46], [30, 46],
    [27.5, 41], [23.5, 37.5], [20, 40], [16, 45], [14, 44], [18, 40.5],
    [15.8, 38], [12.2, 41.5], [9, 44.3], [5, 43.3], [3, 42.2], [-0.5, 38.2],
    [-5.8, 36.1],
  ],
  // Scandinavia
  [
    [5, 60], [11, 59], [16, 56], [19, 60], [22, 65], [30, 70],
    [25, 71], [15, 68], [8, 63],
  ],
  // Africa
  [
    [-17, 15], [-13, 28], [-6, 35.6], [10, 37], [15, 32], [25, 31.8],
    [32.5, 31], [35.5, 24], [38.5, 18], [42.8, 12.2], [51, 11.8], [46, 3],
    [40.8, -3], [40, -15], [35, -24], [28, -33], [18, -34.5], [14, -22],
    [12, -12], [9, -1], [9, 4], [2, 6], [-8, 5], [-15, 11],
  ],
  // Madagascar
  [[44, -25], [47, -25], [50, -14], [49, -12], [44, -18]],
  // Asia & Arabian Peninsula
  [
    [27, 41], [35.8, 36.8], [35, 31.5], [36.5, 27], [40.2, 21], [43.5, 13.2],
    [53, 16.8], [59.5, 22.5], [56, 26], [51, 26], [49, 30], [56.5, 27],
    [66.5, 25], [73, 20], [77, 8], [81, 15], [88, 22], [93, 21],
    [98, 15], [100, 7], [104, 1.5], [103, 10], [109, 12], [108, 21],
    [115, 22], [121, 25], [122, 31], [120, 36], [125, 39], [129, 35],
    [129, 41], [135, 44], [141, 53], [155, 60], [162, 60], [174, 66],
    [166, 70], [140, 73], [110, 74], [85, 73], [60, 69], [58, 54],
    [48, 46], [41, 41],
  ],
  // Sri Lanka
  [[80, 9.8], [81.8, 7.5], [80.5, 6], [79.8, 7.8]],
  // Taiwan
  [[120.2, 22], [121.8, 22.8], [122, 25.2], [120.8, 25]],
  // Japan
  [
    [130, 31], [132, 33], [136, 34], [140, 35.5], [141, 39], [145, 44],
    [141, 45], [139.5, 40], [135.5, 36], [130, 33.5],
  ],
  // Philippines
  [[120, 14], [122.5, 18], [123.5, 13], [126, 7], [122.5, 6.5], [120, 12]],
  // Indonesia & New Guinea
  [[95.5, 5.5], [105.5, -5.8], [103, -5.5], [97, 2]],
  [[106, -6.2], [114.5, -8.2], [114, -7], [106.5, -6]],
  [[109, 1], [117, 6.8], [119, 1], [116, -3.5], [111, -3]],
  [[131, -2], [141, -3], [150, -10], [146, -9.5], [138, -8], [133, -4]],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [146, -18],
    [153, -27], [150, -37], [141, -38], [135, -34], [129, -32], [115, -34],
    [113, -26],
  ],
  // Tasmania
  [[144.8, -40.8], [148.2, -41.2], [147, -43.5], [145, -42.8]],
  // New Zealand
  [[172.8, -34.5], [178, -37.8], [175.2, -41.5], [174, -39.5]],
  [[167, -45.5], [173.8, -41.2], [171, -44.5], [168, -46.6]],
];

// Gentle visual display anchors for the 3 closely spaced European pins (1, 8, 12)
const PIN_DISPLAY_ANCHORS = Object.freeze({
  1: [-9.0, 35.5], // Spain
  2: [49.0, 21.5], // OPEC+ / Riyadh
  4: [31.5, 34.0], // Gaza / Ukraine diplomacy
  8: [12.0, 52.0], // EU Euro 7
  12: [-6.0, 56.5], // London / Bologna sport
});

function project(lon, lat, width, height) {
  const minLon = -152;
  const maxLon = 186;
  const minLat = -55;
  const maxLat = 77;
  const x = ((lon - minLon) / (maxLon - minLon)) * width;
  const y = ((maxLat - lat) / (maxLat - minLat)) * height;
  return [x, y];
}

export function buildWorldMapSvg(width = 434, height = 278) {
  const graticule = [];
  for (let lat = -30; lat <= 60; lat += 30) {
    const [, y] = project(0, lat, width, height);
    graticule.push(
      `<line x1="0" y1="${y.toFixed(1)}" x2="${width}" y2="${y.toFixed(1)}" stroke="#B7CBD7" stroke-width="0.65" stroke-dasharray="2,3" />`
    );
  }
  for (let lon = -120; lon <= 150; lon += 45) {
    const [x] = project(lon, 0, width, height);
    graticule.push(
      `<line x1="${x.toFixed(1)}" y1="0" x2="${x.toFixed(1)}" y2="${height}" stroke="#B7CBD7" stroke-width="0.65" stroke-dasharray="2,3" />`
    );
  }

  const land = CONTINENT_POLYGONS.map((ring) => {
    const pts = ring
      .map(([lon, lat]) => {
        const [x, y] = project(lon, lat, width, height);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
    return `<polygon points="${pts}" fill="#EFE8D8" stroke="#96A9B5" stroke-width="0.85" stroke-linejoin="round" />`;
  }).join('');

  const allStories = [...FEATURE_STORIES, ...BRIEF_STORIES];
  const pins = allStories.map((story) => {
    const [origX, origY] = project(story.lon, story.lat, width, height);
    const custom = PIN_DISPLAY_ANCHORS[story.id];
    const [x, y] = custom ? project(custom[0], custom[1], width, height) : [origX, origY];
    return { id: story.id, x, y, origX, origY, color: story.color };
  });

  const leaders = pins
    .filter((p) => Math.hypot(p.x - p.origX, p.y - p.origY) > 6)
    .map(
      (p) =>
        `<line x1="${p.origX.toFixed(1)}" y1="${p.origY.toFixed(1)}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="${p.color}" stroke-width="1.15" opacity="0.85" />` +
        `<circle cx="${p.origX.toFixed(1)}" cy="${p.origY.toFixed(1)}" r="2.2" fill="${p.color}" />`
    )
    .join('');

  const markers = pins
    .map(
      (p) =>
        `<g transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)})">` +
        `<circle r="9.2" fill="${p.color}" stroke="#FFFFFF" stroke-width="1.6" />` +
        `<text y="3.6" text-anchor="middle" font-family="'Bahnschrift','Segoe UI',Arial,sans-serif" font-size="10.2" font-weight="700" fill="#FFFFFF">${p.id}</text>` +
        `</g>`
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="World map with 12 numbered news locations">
  <rect width="${width}" height="${height}" fill="#D6E5EE" />
  ${graticule.join('')}
  ${land}
  ${leaders}
  ${markers}
</svg>`;
}
