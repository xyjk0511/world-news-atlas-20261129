import { DISPATCH_STORIES, LEAD_STORIES } from './stories.mjs';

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
  // South America
  [
    [-78, 9], [-72, 11], [-62, 10], [-50, 1], [-35, -6], [-39, -15],
    [-42, -23], [-52, -33], [-58, -38], [-65, -43], [-68, -54], [-74, -52],
    [-73, -40], [-71, -30], [-71, -18], [-81, -5], [-79, 2],
  ],
  // UK
  [[-5.5, 50], [1.6, 51.2], [1.2, 53.5], [-2, 58.5], [-5.5, 58], [-5, 54]],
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
  // Japan
  [
    [130, 31], [132, 33], [136, 34], [140, 35.5], [141, 39], [145, 44],
    [141, 45], [139.5, 40], [135.5, 36], [130, 33.5],
  ],
  // SE Asia islands
  [[95.5, 5.5], [105.5, -5.8], [103, -5.5], [97, 2]],
  [[109, 1], [117, 6.8], [119, 1], [116, -3.5], [111, -3]],
  [[131, -2], [141, -3], [150, -10], [146, -9.5], [138, -8], [133, -4]],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [146, -18],
    [153, -27], [150, -37], [141, -38], [135, -34], [129, -32], [115, -34],
    [113, -26],
  ],
  // New Zealand
  [[172.8, -34.5], [178, -37.8], [175.2, -41.5], [174, -39.5]],
  [[167, -45.5], [173.8, -41.2], [171, -44.5], [168, -46.6]],
];

// Curated visual fan-out anchors so all 34 pins stay separated and continent-faithful
const DISPLAY_ANCHORS = Object.freeze({
  1: [-19.0, 42.5], // Spain
  2: [66.0, 26.0], // Hormuz / OPEC+
  3: [128.0, 21.0], // Taiwan
  4: [-82.0, 28.0], // Florida / NASA NG-25
  5: [21.0, -7.0], // Uganda / DRC
  6: [3.0, 62.0], // Brussels Euro 7
  7: [10.0, 50.0], // Switzerland
  8: [47.0, 50.0], // Ukraine east
  9: [33.0, 59.0], // Kyiv
  10: [18.0, 66.0], // ICC The Hague
  11: [0.5, 39.5], // Valencia (West Med, NOT Africa)
  12: [22.0, 31.0], // UN / Gaza
  13: [40.0, 35.5], // West Bank
  14: [42.0, 18.5], // Saudi / Pakistan
  15: [58.0, 11.5], // Doha
  16: [144.0, 36.0], // Japan / Asia trade
  17: [116.0, 44.0], // Beijing
  18: [96.0, 20.0], // Bangladesh
  19: [72.0, 43.0], // Afghanistan
  20: [80.0, 25.0], // India / BRICS+
  21: [144.0, -37.0], // Victoria Australia
  22: [174.0, -42.0], // New Zealand
  23: [162.0, -10.0], // Solomon Islands
  24: [31.0, 16.5], // Sudan
  25: [2.0, 11.0], // Nigeria
  26: [26.0, -29.0], // South Africa
  27: [36.0, 2.0], // South Sudan
  28: [-104.0, 18.0], // Mexico
  29: [-84.0, -6.0], // Peru
  30: [-58.0, -36.0], // Argentina
  31: [-15.0, 55.5], // Twickenham London
  32: [14.5, 40.5], // Bologna Italy
  33: [-103.0, 42.0], // WHO US/Americas Measles
  34: [-66.0, 46.0], // Harvard / JWST Science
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

function separatePins(pins, width, height) {
  const arr = pins.map((p) => ({ ...p }));
  const minDist = 13.3;
  for (let iter = 0; iter < 130; iter += 1) {
    let moved = false;
    for (let i = 0; i < arr.length; i += 1) {
      for (let j = i + 1; j < arr.length; j += 1) {
        const a = arr[i];
        const b = arr[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.01;
        if (dist < minDist) {
          const push = (minDist - dist) * 0.55;
          const nx = dx / dist;
          const ny = dy / dist;
          a.x -= nx * push;
          a.y -= ny * push;
          b.x += nx * push;
          b.y += ny * push;
          moved = true;
        }
      }
    }
    for (const p of arr) {
      p.x += (p.targetX - p.x) * 0.05;
      p.y += (p.targetY - p.y) * 0.05;
      p.x = Math.max(8, Math.min(width - 8, p.x));
      p.y = Math.max(8, Math.min(height - 8, p.y));
    }
    if (!moved) break;
  }
  return arr;
}

export function buildWorldMapSvg(width = 390, height = 160) {
  const land = CONTINENT_POLYGONS.map((ring) => {
    const pts = ring
      .map(([lon, lat]) => {
        const [x, y] = project(lon, lat, width, height);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
    return `<polygon points="${pts}" fill="#EFE8D8" stroke="#8FA4B2" stroke-width="0.75" stroke-linejoin="round" />`;
  }).join('');

  const allStories = [...LEAD_STORIES, ...DISPATCH_STORIES];
  const raw = allStories.map((story) => {
    const [origX, origY] = project(story.lon, story.lat, width, height);
    const custom = DISPLAY_ANCHORS[story.id];
    const [targetX, targetY] = custom
      ? project(custom[0], custom[1], width, height)
      : [origX, origY];
    return {
      id: story.id,
      x: targetX,
      y: targetY,
      targetX,
      targetY,
      origX,
      origY,
      color: story.color,
    };
  });

  const pins = separatePins(raw, width, height);

  const leaders = pins
    .filter((p) => Math.hypot(p.x - p.origX, p.y - p.origY) > 6.5)
    .map(
      (p) =>
        `<line x1="${p.origX.toFixed(1)}" y1="${p.origY.toFixed(1)}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="${p.color}" stroke-width="0.8" opacity="0.78" />` +
        `<circle cx="${p.origX.toFixed(1)}" cy="${p.origY.toFixed(1)}" r="1.4" fill="${p.color}" />`
    )
    .join('');

  const markers = pins
    .map(
      (p) =>
        `<g transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)})">` +
        `<circle r="5.4" fill="${p.color}" stroke="#FFFFFF" stroke-width="1.0" />` +
        `<text y="2.2" text-anchor="middle" font-family="'Bahnschrift','Segoe UI',Arial,sans-serif" font-size="6.4" font-weight="700" fill="#FFFFFF">${p.id}</text>` +
        `</g>`
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="World map with 34 numbered global news locations">
  <rect width="${width}" height="${height}" fill="#CDE0EC" />
  ${land}
  ${leaders}
  ${markers}
</svg>`;
}
