export const PALETTE = Object.freeze({
  canvas: '#EDF1F5',
  card: '#FFFFFF',
  rowAlt: '#F4F7FB',
  navy: '#0F1F36',
  navyMid: '#1A2F4B',
  ink: '#091322',
  muted: '#334155',
  border: '#C7D1DC',
  crimson: '#C42828',
  gold: '#F2C94C',
  sea: '#D8E7F2',
  land: '#A6BEAE',
  landStroke: '#5F7A6B',
  rule: '#CBD5E1',
});

export const EDITION_META = Object.freeze({
  masthead: 'THE WORLD IN ONE DAY',
  subLabel: '28 VERIFIED STORIES · 10 REGIONS · ALL 6 CONTINENTS · FINAL EDITION',
  dayNumber: '29',
  weekday: 'SUNDAY',
  monthYear: 'NOVEMBER 2026',
  footerSources:
    'SOURCES: SPAIN INTERIOR MINISTRY · TAIWAN CEC · OPEC · SWISS FSO · WHO · UN · NASA · FIA · ITF · REUTERS · AP',
  verifiedAt: 'FINAL EDITION · 29 NOV 2026',
});

export const UTC_TIMELINE = Object.freeze([
  { time: '00:00', label: 'EU Euro 7' },
  { time: '08:00', label: 'Taiwan 62%' },
  { time: '11:00', label: 'Swiss 54.3%' },
  { time: '14:00', label: 'OPEC+ 2027' },
  { time: '15:47', label: 'NASA NG-25' },
  { time: '18:00', label: 'F1 & Rugby' },
  { time: '21:00', label: 'Spain 186/350' },
]);

// Spain 350-seat Congress of Deputies (provisional >99% count; ~78% turnout; Sánchez conceded)
export const SPAIN_SEATS = Object.freeze({
  total: 350,
  majority: 176,
  rightTotal: 186,
  segments: Object.freeze([
    { label: 'PP 132', seats: 132, color: '#1D4ED8' },
    { label: 'Vox 52', seats: 52, color: '#15803D' },
    { label: 'UPN 2', seats: 2, color: '#0F766E' },
    { label: 'PSOE 116', seats: 116, color: '#C42828' },
    { label: 'Others 48', seats: 48, color: '#94A3B8' },
  ]),
});

// Taiwan Referendum 22 (official CEC valid totals: 7,434,677 Yes vs 4,557,768 No = 61.99%)
export const TAIWAN_TALLY = Object.freeze({
  yesVotes: 7434677,
  noVotes: 4557768,
  yesPct: (7434677 / (7434677 + 4557768)) * 100,
});

// 6 Large Illustrated Lead Cards (3x2 top half = 434px height, ultra-legible at 300px)
export const LEAD_STORIES = Object.freeze([
  {
    id: 1,
    region: 'EUROPE · SPAIN ELECTION',
    color: '#1B4D7E',
    imageFile: 'hero_spain_swiss.png',
    headline: 'Spain Swings Right: 186/350',
    summary: 'PP (132), Vox (52) & UPN (2) clear 176 majority on ~78% turnout; Sánchez concedes (116).',
  },
  {
    id: 2,
    region: 'MIDDLE EAST · ENERGY',
    color: '#B92B27',
    imageFile: 'hero_opec_energy.png',
    headline: 'OPEC+ Defers 2027 Quotas',
    summary: 'Output talks delayed amid Gulf conflict; Iran claims sea mines hit two Hormuz tankers.',
  },
  {
    id: 3,
    region: 'EAST ASIA · REFERENDUM',
    color: '#0F766E',
    imageFile: 'hero_asiapacific.png',
    headline: 'Taiwan: 62% Nuclear Shift',
    summary: '7.4M Yes vs 4.6M No (CEC final); restarts need safety review; KMT holds Taipei.',
  },
  {
    id: 4,
    region: 'AMERICAS · SPACE & QUAKE',
    color: '#5B3E8E',
    imageFile: 'hero_americas_space.png',
    headline: 'NASA NG-25 Lifts 15:47 UTC',
    summary: 'Falcon 9 launches Cygnus XL & JOINS laser weld to ISS; M5.0 quake shakes Los Angeles.',
  },
  {
    id: 5,
    region: 'AFRICA · PUBLIC HEALTH',
    color: '#B45309',
    imageFile: 'hero_africa_health.png',
    headline: '6,025 Total DRC Ebola Deaths',
    summary: '12,254 Bundibugyo cases reported Nov 29; Uganda began Africa’s first mRNA trial.',
  },
  {
    id: 6,
    region: 'GLOBAL SPORT · FINALS',
    color: '#1E6B45',
    imageFile: 'hero_sport_climate.png',
    headline: 'Antonelli +31s; France 40–34',
    summary: 'Mercedes champ wins F1 Qatar; France beats SA at Twickenham; Italy wins Davis Cup 2–1.',
  },
]);

// 8 clean, non-overlapping labeled map callouts spanning all 6 continents
export const MAP_CALLOUTS = Object.freeze([
  { id: 'madrid', label: 'Madrid', sub: '186/350', lon: -3.7, lat: 40.4, dx: -12, dy: -16, align: 'end', color: '#1B4D7E' },
  { id: 'kyiv', label: 'Kyiv', sub: '101/140', lon: 30.5, lat: 50.4, dx: 8, dy: -14, align: 'start', color: '#B92B27' },
  { id: 'hormuz', label: 'Hormuz', sub: 'OPEC+', lon: 56.2, lat: 26.5, dx: 8, dy: 16, align: 'start', color: '#B92B27' },
  { id: 'taipei', label: 'Taipei', sub: '62% Yes', lon: 121.5, lat: 25.0, dx: -10, dy: -15, align: 'end', color: '#0F766E' },
  { id: 'drc', label: 'DR Congo', sub: '6,025', lon: 23.6, lat: -2.5, dx: -12, dy: 18, align: 'end', color: '#B45309' },
  { id: 'florida', label: 'Florida', sub: 'NG-25', lon: -80.6, lat: 28.5, dx: -10, dy: -14, align: 'end', color: '#5B3E8E' },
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

// 14 ultra-crisp 14.2px BOLD single-line dispatches on pure white (ZERO duplication with 6 hero cards!)
export const DISPATCH_STORIES = Object.freeze([
  { place: 'SWITZERLAND', color: '#1B4D7E', text: '54.3% ease arms exports to 36 nations; 58% ban fireworks; VAT fails' },
  { place: 'EU CLIMATE', color: '#1B4D7E', text: 'Euro 7 emission caps for new car & van types start 00:00 UTC' },
  { place: 'UKRAINE', color: '#B92B27', text: 'Overnight strikes kill 4; Kyiv downs 101/140; Zelensky raps Trump' },
  { place: 'THE HAGUE', color: '#1B4D7E', text: 'ICC opens Rodrigo Duterte crimes-against-humanity trial on Nov 30' },
  { place: 'UN · GAZA', color: '#B92B27', text: 'Nov 29 Palestinian Solidarity Day aid plea; fatal Madama raid' },
  { place: 'GULF · PAK', color: '#B92B27', text: 'Pakistan deploys troops to Saudi Arabia amid Houthi & Gulf risk' },
  { place: 'US · TECH', color: '#5B3E8E', text: 'White House addresses Nvidia CEO chip security & China review' },
  { place: 'ASIA TRADE', color: '#0F766E', text: 'China, India, Japan & S. Korea dispute 15–40% US 301 tariffs' },
  { place: 'SOUTH ASIA', color: '#0F766E', text: 'Afghan Kunar blast kills 10 (110 hurt); Dhaka clashes kill 2' },
  { place: 'OCEANIA', color: '#1E6B45', text: 'Coalition wins Victoria; NZ tied 65–65; Australia–Solomons pact' },
  { place: 'AFRICA', color: '#B45309', text: 'Nigeria Borgu raid kills 14+; Sudan Nyon talks reject partition' },
  { place: 'N. AMERICA', color: '#5B3E8E', text: 'Mexico’s Sheinbaum protests US DEA line & expands Canada trade' },
  { place: 'LATIN AM.', color: '#5B3E8E', text: 'Peru Piura floods; Guatemala 1982 war arrest; Falklands oil' },
  { place: 'SPORT', color: '#1E6B45', text: 'Arsenal 2–2 Man City (83’); Fernández wins Valencia GP, Márquez 2nd' },
]);
