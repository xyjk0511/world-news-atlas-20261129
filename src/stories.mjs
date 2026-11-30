export const PALETTE = Object.freeze({
  canvas: '#E9EEF4',
  card: '#FFFFFF',
  rowAlt: '#F3F7FB',
  navy: '#0E1E34',
  navyMid: '#192E4A',
  ink: '#081220',
  muted: '#334155',
  border: '#C4CEDB',
  crimson: '#C42626',
  gold: '#F2C94C',
  sea: '#D6E7F4',
  land: '#A4BEA9',
  landStroke: '#5B7666',
});

export const EDITION_META = Object.freeze({
  masthead: 'THE WORLD · 29 NOV 2026',
  subLabel: '25 VERIFIED STORIES · ALL 6 CONTINENTS · POLITICS · ENERGY · HEALTH · SPACE · SPORT',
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
  { time: '11:00', label: 'Swiss Vote' },
  { time: '14:00', label: 'OPEC+ 2027' },
  { time: '15:47', label: 'NASA ISS' },
  { time: '18:00', label: 'Rugby & F1' },
  { time: '21:00', label: 'Spain 186/350' },
]);

// Spain 350-seat Congress of Deputies (provisional >99% count; Sánchez conceded)
export const SPAIN_SEATS = Object.freeze({
  total: 350,
  majority: 176,
  rightTotal: 186,
  segments: Object.freeze([
    { label: 'PP 132', seats: 132, color: '#1D4ED8' },
    { label: 'Vox 52', seats: 52, color: '#15803D' },
    { label: 'UPN 2', seats: 2, color: '#0F766E' },
    { label: 'PSOE 116', seats: 116, color: '#C42626' },
    { label: 'Others 48', seats: 48, color: '#94A3B8' },
  ]),
});

// Taiwan Referendum 22 (official CEC valid totals: 7.4M Yes vs 4.6M No = 62%)
export const TAIWAN_TALLY = Object.freeze({
  yesVotes: 7434677,
  noVotes: 4557768,
  yesPct: (7434677 / (7434677 + 4557768)) * 100,
});

// 6 Massive Illustrated Lead Cards (3x2 = 468px height, 136px art + 19.5px title + 14.5px bold subhead!)
export const LEAD_STORIES = Object.freeze([
  {
    id: 1,
    region: 'EUROPE · SPAIN ELECTION',
    color: '#1B4D7E',
    imageFile: 'hero_spain_swiss.png',
    headline: 'Spain Right Wins 186/350',
    summary: 'PP & Vox clear 176; PM Sánchez concedes',
  },
  {
    id: 2,
    region: 'MIDDLE EAST · ENERGY',
    color: '#B92B27',
    imageFile: 'hero_opec_energy.png',
    headline: 'OPEC+ Defers 2027 Quotas',
    summary: 'Gulf conflict stalls talks; Iran claims tanker hits',
  },
  {
    id: 3,
    region: 'EAST ASIA · REFERENDUM',
    color: '#0F766E',
    imageFile: 'hero_asiapacific.png',
    headline: 'Taiwan: 62% Back Nuclear',
    summary: 'Voters back policy shift; KMT holds Taipei',
  },
  {
    id: 4,
    region: 'AMERICAS · SPACE & QUAKE',
    color: '#5B3E8E',
    imageFile: 'hero_americas_space.png',
    headline: 'NASA Launches ISS Cargo',
    summary: 'Falcon 9 lifts Cygnus XL; M5.0 quake hits LA',
  },
  {
    id: 5,
    region: 'AFRICA · PUBLIC HEALTH',
    color: '#B45309',
    imageFile: 'hero_africa_health.png',
    headline: 'DR Congo Ebola Tops 6,000',
    summary: 'Outbreak climbs; Uganda began mRNA trial',
  },
  {
    id: 6,
    region: 'GLOBAL SPORT · FINALS',
    color: '#1E6B45',
    imageFile: 'hero_sport_climate.png',
    headline: 'France 40–34; Antonelli Wins',
    summary: 'Twickenham rugby win; Italy wins Davis Cup',
  },
]);

// 8 clean, large-font labeled map callouts spanning all 6 continents
export const MAP_CALLOUTS = Object.freeze([
  { id: 'madrid', label: 'Madrid', sub: '186/350', lon: -3.7, lat: 40.4, dx: -12, dy: -16, align: 'end', color: '#1B4D7E' },
  { id: 'kyiv', label: 'Kyiv', sub: 'Strikes', lon: 30.5, lat: 50.4, dx: 8, dy: -14, align: 'start', color: '#B92B27' },
  { id: 'hormuz', label: 'Hormuz', sub: 'OPEC+', lon: 56.2, lat: 26.5, dx: 2, dy: 19, align: 'start', color: '#B92B27' },
  { id: 'taipei', label: 'Taipei', sub: '62% Yes', lon: 121.5, lat: 25.0, dx: -10, dy: -15, align: 'end', color: '#0F766E' },
  { id: 'drc', label: 'DR Congo', sub: '6,000+', lon: 23.6, lat: -2.5, dx: -12, dy: 18, align: 'end', color: '#B45309' },
  { id: 'florida', label: 'Florida', sub: 'NASA', lon: -80.6, lat: 28.5, dx: -10, dy: -14, align: 'end', color: '#5B3E8E' },
  { id: 'piura', label: 'Peru', sub: 'Floods', lon: -80.6, lat: -5.2, dx: -10, dy: 16, align: 'end', color: '#5B3E8E' },
  { id: 'victoria', label: 'Victoria', sub: 'Coalition', lon: 145.0, lat: -37.8, dx: -10, dy: 12, align: 'end', color: '#1E6B45' },
]);

export const MAP_LEGEND = Object.freeze([
  { label: 'Europe', color: '#1B4D7E' },
  { label: 'M. East', color: '#B92B27' },
  { label: 'Asia', color: '#0F766E' },
  { label: 'Africa', color: '#B45309' },
  { label: 'Americas', color: '#5B3E8E' },
  { label: 'Oceania', color: '#1E6B45' },
]);

// 11 ULTRA-BOLD 15.0px single-line dispatches on pure white — READABLE EVEN AT 300px!
export const DISPATCH_STORIES = Object.freeze([
  { place: 'SWITZERLAND', color: '#1B4D7E', text: 'Voters ease arms exports (54%) & ban fireworks' },
  { place: 'EU CLIMATE', color: '#1B4D7E', text: 'Euro 7 emission caps begin for new cars & vans' },
  { place: 'UKRAINE', color: '#B92B27', text: 'Overnight drone strikes kill 4; Zelensky raps Trump' },
  { place: 'THE HAGUE', color: '#1B4D7E', text: 'ICC opens Duterte crimes-against-humanity trial' },
  { place: 'UN · GULF', color: '#B92B27', text: 'UN Palestinian Day plea; Pakistan sends Saudi troops' },
  { place: 'ASIA TRADE', color: '#0F766E', text: 'China, India, Japan & S. Korea dispute US tariffs' },
  { place: 'SOUTH ASIA', color: '#0F766E', text: 'Afghan Kunar blast kills 10; Dhaka clashes kill 2' },
  { place: 'OCEANIA', color: '#1E6B45', text: 'Coalition wins Victoria; NZ tied; Solomons pact' },
  { place: 'AFRICA', color: '#B45309', text: 'Nigeria Borgu raid kills 14+; Sudan rejects split' },
  { place: 'AMERICAS', color: '#5B3E8E', text: 'Mexico DEA protest; Peru floods; Guatemala arrest' },
  { place: 'SPORT · TECH', color: '#1E6B45', text: 'Arsenal 2–2 Man City; MotoGP finale; US chip review' },
]);
