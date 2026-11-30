export const PALETTE = Object.freeze({
  paper: '#FFFFFF',
  paperAlt: '#F3F6FA',
  ink: '#0B1220',
  accent: '#C41E24',
  navy: '#1B3A5C',
  gold: '#FACC15',
  muted: '#334155',
  rule: '#CBD5E1',
  land: '#BFD0DF',
  landStroke: '#64748B',
  sea: '#F8FAFC',
});

export const EDITION_META = Object.freeze({
  masthead: 'THE WORLD IN ONE DAY',
  dayNumber: '29',
  weekday: 'SUNDAY',
  monthYear: 'NOVEMBER 2026',
  editionLine: '34 VERIFIED STORIES · 10 REGIONS · 8 SCENES · ALL 6 CONTINENTS',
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
export const SPAIN_ELECTION = Object.freeze({
  kicker: 'SPAIN GENERAL ELECTION · PROVISIONAL (>99% COUNTED)',
  headline: 'Spain swings right',
  majorityThreshold: 176,
  parties: Object.freeze([
    { id: 'psoe', name: 'PSOE', seats: 116, bloc: 'left', color: '#C41E24' },
    { id: 'fa', name: 'Frente Amplio', seats: 10, bloc: 'left', color: '#86375E' },
    { id: 'other', name: 'Regional & others', seats: 38, bloc: 'other', color: '#94A3B8' },
    { id: 'upn', name: 'UPN', seats: 2, bloc: 'right', color: '#0F766E' },
    { id: 'pp', name: 'PP', seats: 132, bloc: 'right', color: '#1D4ED8' },
    { id: 'vox', name: 'Vox', seats: 52, bloc: 'right', color: '#15803D' },
  ]),
});

export const SPAIN_TOTAL_SEATS = SPAIN_ELECTION.parties.reduce((acc, p) => acc + p.seats, 0);
export const SPAIN_RIGHT_SEATS = SPAIN_ELECTION.parties
  .filter((p) => p.bloc === 'right')
  .reduce((acc, p) => acc + p.seats, 0);
export const SPAIN_PSOE_SEATS = SPAIN_ELECTION.parties.find((p) => p.id === 'psoe')?.seats ?? 0;

// Taiwan Referendum 22 (official CEC valid totals) + Local elections
export const TAIWAN_VOTE = Object.freeze({
  kicker: 'TAIWAN REFERENDUM 22 · FINAL (NOV 28 VOTE)',
  headline: 'Voters back nuclear shift',
  imageFile: 'hero_asiapacific.png',
  yesVotes: 7434677,
  noVotes: 4557768,
  note: 'Restarts need safety review; KMT holds Taipei.',
});

export const TAIWAN_YES_PCT =
  (TAIWAN_VOTE.yesVotes / (TAIWAN_VOTE.yesVotes + TAIWAN_VOTE.noVotes)) * 100;

export const OPEC_STORY = Object.freeze({
  kicker: 'MIDDLE EAST · OPEC+ & HORMUZ · FINAL',
  headline: 'OPEC+ defers 2027 quotas',
  figure: '2027',
  imageFile: 'hero_opec_energy.png',
  summary: 'Output talks delayed in Gulf war; Iran claims mines hit 2 tankers.',
});

// 6 Horizontal Illustrated Scenes (3 cols x 2 rows) -> 8 total bespoke editorial illustrations
export const ILLUSTRATED_FEATURES = Object.freeze([
  {
    kicker: 'DR CONGO · REPORTED NOV 29',
    imageFile: 'hero_africa_health.png',
    headline: '6,025 Ebola deaths',
    summary: '12,254 Bundibugyo cases; Uganda began Africa’s first mRNA trial.',
    accent: true,
  },
  {
    kicker: 'AMERICAS · 15:47 UTC',
    imageFile: 'hero_americas_space.png',
    headline: 'NASA NG-25; LA M5.0',
    summary: 'Falcon 9 lifts Cygnus XL & JOINS laser weld; M5.0 hits LA.',
    accent: false,
  },
  {
    kicker: 'SWITZERLAND · FINAL',
    imageFile: 'hero_spain_swiss.png',
    headline: 'Swiss 54.3% arms ease',
    summary: 'Sales to 36 nations & 58% fireworks ban pass; VAT hike fails.',
    accent: false,
  },
  {
    kicker: 'F1 QATAR GP · FINAL',
    imageFile: 'hero_sport_climate.png',
    headline: 'Antonelli wins by 31s',
    summary: 'Mercedes champ takes 10th F1 win ahead of Russell & Piastri.',
    accent: false,
  },
  {
    kicker: 'OCEANIA · ELECTIONS',
    imageFile: 'hero_oceania_victoria.png',
    headline: 'Coalition wins Victoria',
    summary: 'Jess Wilson Coalition wins; NZ tied 65–65; Solomons–Aus pact.',
    accent: false,
  },
  {
    kicker: 'EUROPE · UKRAINE WAR',
    imageFile: 'hero_world_diplomacy.png',
    headline: 'Overnight strikes kill 4',
    summary: 'Kyiv downs 101/140 drones; Moscow claims 1,017; Zelensky raps Trump.',
    accent: true,
  },
]);

export const KEY_FIGURES = Object.freeze([
  { value: '~78%', label: 'SPAIN TURNOUT', accent: true },
  { value: '6,025', label: 'DRC EBOLA TOLL', accent: false },
  { value: '54.3%', label: 'SWISS ARMS EASE', accent: false },
  { value: '15:47', label: 'NASA NG-25 UTC', accent: true },
]);

export const MAP_CALLOUTS = Object.freeze([
  { id: 'madrid', label: 'Madrid', sub: '186/350', lon: -3.7, lat: 40.4, dx: -12, dy: -16, align: 'end', accent: true },
  { id: 'kyiv', label: 'Kyiv', sub: '101/140', lon: 30.5, lat: 50.4, dx: 8, dy: -14, align: 'start', accent: true },
  { id: 'hormuz', label: 'Hormuz', sub: 'OPEC+', lon: 56.2, lat: 26.5, dx: 8, dy: 16, align: 'start', accent: false },
  { id: 'taipei', label: 'Taipei', sub: '62% Yes', lon: 121.5, lat: 25.0, dx: -10, dy: -15, align: 'end', accent: false },
  { id: 'drc', label: 'DR Congo', sub: '6,025', lon: 23.6, lat: -2.5, dx: -12, dy: 18, align: 'end', accent: true },
  { id: 'florida', label: 'Florida', sub: 'NG-25', lon: -80.6, lat: 28.5, dx: -10, dy: -14, align: 'end', accent: false },
  { id: 'piura', label: 'Peru', sub: 'Floods', lon: -80.6, lat: -5.2, dx: -10, dy: 16, align: 'end', accent: false },
  { id: 'victoria', label: 'Victoria', sub: 'Coalition', lon: 145.0, lat: -37.8, dx: -10, dy: 12, align: 'end', accent: false },
]);

// 12 ultra-crisp 13.6px BOLD single-line dispatches spanning ALL 10 regions (zero duplication)
export const WORLD_DISPATCHES = Object.freeze([
  { place: 'EU CLIMATE', text: 'Euro 7 emission caps for new car & van types start 00:00 UTC' },
  { place: 'THE HAGUE', text: 'ICC opens Duterte crimes-against-humanity trial on Nov 30' },
  { place: 'UN · GAZA', text: 'Nov 29 Palestinian Solidarity Day aid plea; fatal Madama raid' },
  { place: 'GULF · PAK', text: 'Pakistan deploys troops to Saudi Arabia amid Houthi threats' },
  { place: 'US · TECH', text: 'White House addresses Nvidia CEO chip security & China review' },
  { place: 'ASIA TRADE', text: 'China, India, Japan & S. Korea dispute 15–40% US 301 tariffs' },
  { place: 'SOUTH ASIA', text: 'Afghan Kunar blast kills 10 (110 hurt); Dhaka clashes kill 2' },
  { place: 'AFRICA', text: 'Nigeria Borgu raid kills 14+; Sudan Nyon talks reject partition' },
  { place: 'N. AMERICA', text: 'Mexico’s Sheinbaum protests US DEA line & expands Canada trade' },
  { place: 'GUATEMALA', text: 'Authorities arrest retired colonel over 1982 Ixil Maya crimes' },
  { place: 'S. AMERICA', text: 'El Niño floods inundate Peru’s Piura; emergency aid deployed' },
  { place: 'S. ATLANTIC', text: 'Argentine court rejects bid to halt Falklands offshore oil' },
]);

export const SPORT_FINALS = Object.freeze([
  {
    kicker: 'RUGBY · FINAL',
    score: '40–34',
    accent: false,
    headline: 'France beats South Africa',
    detail: 'Last-play Attissogbe try wins Nations Championship at Twickenham.',
  },
  {
    kicker: 'DAVIS CUP · FINAL',
    score: '2–1',
    accent: true,
    headline: 'Italy wins 4th straight title',
    detail: 'Musetti & Vavassori beat Alcaraz & Granollers 6–2, 7–5 in Bologna.',
  },
  {
    kicker: 'PL & MOTOGP · FINAL',
    score: '2–2',
    accent: false,
    headline: 'Arsenal draw; Márquez 2nd',
    detail: 'Timber (83’) holds Man City; Fernández wins Valencia GP finale.',
  },
]);
