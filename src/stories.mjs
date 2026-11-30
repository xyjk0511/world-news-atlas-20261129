export const PALETTE = Object.freeze({
  canvas: '#E8EEF4',
  card: '#FFFFFF',
  navy: '#0E1E34',
  navyMid: '#192E4A',
  ink: '#081220',
  body: '#112034',
  muted: '#334155',
  border: '#C3CEDB',
  crimson: '#C42626',
  gold: '#F2C94C',
  sea: '#D6E7F4',
  land: '#A4BEA9',
  landStroke: '#5B7666',
});

export const EDITION_META = Object.freeze({
  masthead: 'THE WORLD · 29 NOV 2026',
  subLabel: '25 VERIFIED STORIES · ALL 6 CONTINENTS · 9 VISUAL PANELS · SUNDAY EDITION',
  dayNumber: '29',
  weekday: 'SUNDAY',
  monthYear: 'NOVEMBER 2026',
  footerSources:
    'SOURCES: SPAIN INTERIOR · TAIWAN CEC · OPEC · SWISS FSO · WHO · UN · NASA · FIA · ITF · REUTERS · AP',
  verifiedAt: 'SUNDAY, 29 NOVEMBER 2026',
});

export const UTC_TIMELINE = Object.freeze([
  { time: '00:00', label: 'EU Euro 7' },
  { time: '08:00', label: 'Taiwan 62%' },
  { time: '11:00', label: 'Swiss 54%' },
  { time: '14:00', label: 'OPEC+ 2027' },
  { time: '15:47', label: 'NASA ISS' },
  { time: '18:00', label: 'Rugby & F1' },
  { time: '21:00', label: 'Spain 186/350' },
]);

// Spain 350-seat Congress of Deputies (provisional >99% count; Sánchez conceded)
export const SPAIN_BAR = Object.freeze({
  majorityPct: (176 / 350) * 100,
  segments: Object.freeze([
    { pct: (132 / 350) * 100, color: '#1D4ED8' }, // PP 132
    { pct: (52 / 350) * 100, color: '#15803D' },  // Vox 52
    { pct: (2 / 350) * 100, color: '#0F766E' },   // UPN 2
    { pct: (116 / 350) * 100, color: '#C42626' }, // PSOE 116
    { pct: (48 / 350) * 100, color: '#94A3B8' },  // Others 48
  ]),
});

// Taiwan Referendum 22 (official CEC valid totals: 7.4M Yes vs 4.6M No = 61.99%)
export const TAIWAN_BAR = Object.freeze({
  yesPct: (7434677 / (7434677 + 4557768)) * 100,
});

// 8 Bespoke Illustrated Panels + Panel 9 Clean 6-Continent World Map = 9-Panel 3x3 Visual Poster!
export const VISUAL_PANELS = Object.freeze([
  {
    id: 1,
    region: 'EUROPE · ELECTIONS',
    color: '#1B4D7E',
    imageFile: 'hero_spain_swiss.png',
    headline: 'Spain Right Wins 186/350',
    chart: 'spain',
    line1: 'PP 132 & Vox 52 clear 176; Sánchez concedes',
    line2: 'Swiss 54% ease arms exports & ban fireworks',
  },
  {
    id: 2,
    region: 'MIDDLE EAST · ENERGY',
    color: '#B92B27',
    imageFile: 'hero_opec_energy.png',
    headline: 'OPEC+ Defers 2027 Quotas',
    chart: null,
    line1: 'Gulf war stalls talks; Iran claims tanker hits',
    line2: 'Pakistan sends Saudi troops; UN Gaza plea',
  },
  {
    id: 3,
    region: 'ASIA · VOTE & TRADE',
    color: '#0F766E',
    imageFile: 'hero_asiapacific.png',
    headline: 'Taiwan: 62% Back Nuclear',
    chart: 'taiwan',
    line1: '7.4M Yes policy shift; KMT holds Taipei',
    line2: 'China, India, Japan & Korea dispute US tariffs',
  },
  {
    id: 4,
    region: 'AFRICA · HEALTH & CRISIS',
    color: '#B45309',
    imageFile: 'hero_africa_health.png',
    headline: 'DR Congo Ebola Tops 6,000',
    chart: null,
    line1: 'Outbreak climbs; Uganda began mRNA trial',
    line2: 'Nigeria raid kills 14+; Sudan rejects split',
  },
  {
    id: 5,
    region: 'AMERICAS · SPACE & QUAKE',
    color: '#5B3E8E',
    imageFile: 'hero_americas_space.png',
    headline: 'NASA Launches ISS Cargo',
    chart: null,
    line1: 'Falcon 9 lifts Cygnus XL; M5.0 hits LA',
    line2: 'Mexico DEA row; Peru floods; US chip review',
  },
  {
    id: 6,
    region: 'OCEANIA · POLITICS',
    color: '#157347',
    imageFile: 'hero_oceania_victoria.png',
    headline: 'Coalition Wins Victoria',
    chart: null,
    line1: 'Jess Wilson flips state; NZ tied 65–65',
    line2: 'Australia & Solomon Islands sign security pact',
  },
  {
    id: 7,
    region: 'GLOBAL · WAR & JUSTICE',
    color: '#881337',
    imageFile: 'hero_world_diplomacy.png',
    headline: 'Ukraine Strikes & ICC Trial',
    chart: null,
    line1: 'Drone strikes kill 4; Zelensky raps Trump',
    line2: 'Duterte ICC crimes-against-humanity trial',
  },
  {
    id: 8,
    region: 'SPORT & EU CLIMATE',
    color: '#1E5B3A',
    imageFile: 'hero_sport_climate.png',
    headline: 'France 40–34; Antonelli Wins',
    chart: null,
    line1: 'Twickenham rugby, F1 Qatar; Davis Cup 2–1',
    line2: 'Arsenal 2–2 Man City; EU Euro 7 caps begin',
  },
  {
    id: 9,
    region: 'WORLD MAP · ALL 6 CONTINENTS',
    color: '#0E1E34',
    imageFile: null,
    isMap: true,
    headline: 'South Asia & Latin America',
    chart: null,
    line1: 'Afghan Kunar blast kills 10; Dhaka clashes kill 2',
    line2: 'Guatemala 1982 war arrest; Falklands oil ruling',
  },
]);

// 6 ultra-clean, large-font (13.5px BOLD!) continent pins for Panel 9 Map — ZERO crowding!
export const MAP_CALLOUTS = Object.freeze([
  { id: 'madrid', label: 'Madrid', lon: -3.7, lat: 40.4, dx: -10, dy: -12, align: 'end', color: '#1B4D7E' },
  { id: 'hormuz', label: 'Hormuz', lon: 56.2, lat: 26.5, dx: 6, dy: 16, align: 'start', color: '#B92B27' },
  { id: 'taipei', label: 'Taipei', lon: 121.5, lat: 25.0, dx: -10, dy: -12, align: 'end', color: '#0F766E' },
  { id: 'drc', label: 'DR Congo', lon: 23.6, lat: -2.5, dx: -10, dy: 16, align: 'end', color: '#B45309' },
  { id: 'florida', label: 'Americas', lon: -84.0, lat: 25.0, dx: -8, dy: -12, align: 'end', color: '#5B3E8E' },
  { id: 'victoria', label: 'Victoria', lon: 145.0, lat: -37.8, dx: -10, dy: 10, align: 'end', color: '#157347' },
]);
