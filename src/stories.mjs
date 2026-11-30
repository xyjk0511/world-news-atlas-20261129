export const PALETTE = Object.freeze({
  paper: '#F4F0E7',
  paperAlt: '#ECE7DC',
  ink: '#172A2D',
  accent: '#BD4935',
  gold: '#ECC56B',
  muted: '#4C5B55',
  rule: '#C3C7B9',
  land: '#BBC9BA',
  landStroke: '#8A9D8B',
  sea: '#EAE6DC',
});

export const EDITION_META = Object.freeze({
  masthead: 'THE WORLD',
  dayNumber: '29',
  weekday: 'SUNDAY',
  monthYear: 'NOVEMBER 2026',
  editionLine: 'MAKE.FUN DAILY EDITION · 24 VERIFIED STORIES · ALL 6 CONTINENTS',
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

// Spain 350-seat Congress of Deputies (provisional >99% count; Sánchez conceded)
export const SPAIN_ELECTION = Object.freeze({
  kicker: 'SPAIN GENERAL ELECTION · PROVISIONAL (>99% COUNTED)',
  headline: 'Spain swings right',
  majorityThreshold: 176,
  parties: Object.freeze([
    { id: 'psoe', name: 'PSOE', seats: 116, bloc: 'left', color: '#BD4935' },
    { id: 'fa', name: 'Frente Amplio', seats: 10, bloc: 'left', color: '#8C3F62' },
    { id: 'other', name: 'Regional & others', seats: 38, bloc: 'other', color: '#9BA5A0' },
    { id: 'upn', name: 'UPN', seats: 2, bloc: 'right', color: '#3E7A78' },
    { id: 'pp', name: 'PP', seats: 132, bloc: 'right', color: '#1F5C91' },
    { id: 'vox', name: 'Vox', seats: 52, bloc: 'right', color: '#4E8A47' },
  ]),
});

export const SPAIN_TOTAL_SEATS = SPAIN_ELECTION.parties.reduce((acc, p) => acc + p.seats, 0);
export const SPAIN_RIGHT_SEATS = SPAIN_ELECTION.parties
  .filter((p) => p.bloc === 'right')
  .reduce((acc, p) => acc + p.seats, 0);
export const SPAIN_PSOE_SEATS = SPAIN_ELECTION.parties.find((p) => p.id === 'psoe')?.seats ?? 0;

// Taiwan Referendum 22 (official CEC valid totals)
export const TAIWAN_VOTE = Object.freeze({
  kicker: 'TAIWAN REFERENDUM 22 · FINAL TALLY (NOV 28 VOTE)',
  headline: 'Voters back nuclear shift',
  yesVotes: 7434677,
  noVotes: 4557768,
  note: '7.4 million Yes vs 4.6 million No; restarts still require safety review.',
});

export const TAIWAN_YES_PCT =
  (TAIWAN_VOTE.yesVotes / (TAIWAN_VOTE.yesVotes + TAIWAN_VOTE.noVotes)) * 100;

export const OPEC_STORY = Object.freeze({
  kicker: 'MIDDLE EAST · OPEC+ & HORMUZ · FINAL',
  headline: 'OPEC+ defers 2027 quotas',
  figure: '2027',
  imageFile: 'hero_opec_energy.jpg',
  summary:
    'Output talks delayed amid Gulf conflict; Iran claims sea mines hit 2 tankers.',
});

export const ILLUSTRATED_FEATURES = Object.freeze([
  {
    kicker: 'DR CONGO · REPORTED NOV 29',
    imageFile: 'hero_africa_health.jpg',
    headline: '6,025 total Ebola deaths',
    summary: '12,254 Bundibugyo cases; Uganda began Africa’s first mRNA trial.',
    accent: true,
  },
  {
    kicker: 'AMERICAS · 15:47 UTC',
    imageFile: 'hero_americas_space.jpg',
    headline: 'NASA NG-25 & LA quake',
    summary: 'Falcon 9 launches Cygnus XL cargo to ISS; M5.0 quake hits LA.',
    accent: false,
  },
  {
    kicker: 'F1 QATAR & EU CLIMATE',
    imageFile: 'hero_sport_climate.jpg',
    headline: 'Antonelli +31s; Euro 7',
    summary: 'Champ takes 10th F1 win over Russell; EU car/van caps start.',
    accent: false,
  },
  {
    kicker: 'SWITZERLAND · FINAL',
    imageFile: 'hero_spain_swiss.jpg',
    headline: '54.3% ease arms exports',
    summary: 'Sales to 36 nations & 58% fireworks ban pass; VAT hike fails.',
    accent: false,
  },
]);

export const MAP_CALLOUTS = Object.freeze([
  { id: 'madrid', label: 'Madrid', sub: 'Right 186', lon: -3.7, lat: 40.4, dx: -12, dy: -20, align: 'end', accent: true },
  { id: 'hormuz', label: 'Hormuz', sub: 'OPEC+ 2027', lon: 56.2, lat: 26.5, dx: 8, dy: 20, align: 'start', accent: false },
  { id: 'taipei', label: 'Taipei', sub: '62% Yes', lon: 121.5, lat: 25.0, dx: 10, dy: -16, align: 'start', accent: false },
  { id: 'drc', label: 'DR Congo', sub: '6,025 toll', lon: 23.6, lat: -2.5, dx: -12, dy: 20, align: 'end', accent: true },
  { id: 'florida', label: 'Florida', sub: 'NG-25', lon: -80.6, lat: 28.5, dx: -12, dy: -16, align: 'end', accent: false },
  { id: 'piura', label: 'Peru', sub: 'Floods', lon: -80.6, lat: -5.2, dx: -10, dy: 18, align: 'end', accent: false },
  { id: 'victoria', label: 'Victoria', sub: 'Coalition', lon: 145.0, lat: -37.8, dx: -12, dy: 14, align: 'end', accent: false },
]);

// 12 crisp, bold 13.0px single-line dispatches spanning ALL 6 continents
export const WORLD_DISPATCHES = Object.freeze([
  { place: 'UKRAINE', text: 'Drone strikes kill 4; Moscow claims 1,017 downed; Zelensky raps Trump' },
  { place: 'THE HAGUE', text: 'ICC opens historic Duterte crimes-against-humanity trial on Nov 30' },
  { place: 'UN · GAZA', text: 'Nov 29 Palestinian Day aid plea; Israeli raid kills man in Madama' },
  { place: 'SAUDI · PAK', text: 'Islamabad confirms troops deployed to Saudi Arabia amid Gulf risk' },
  { place: 'ASIA TRADE', text: 'China, India, Japan & S. Korea dispute 15–40% US Section 301 tariffs' },
  { place: 'SOUTH ASIA', text: 'Afghan Kunar blast kills 10 (110 hurt); Bangladesh clashes kill 2' },
  { place: 'AUSTRALIA', text: 'Coalition’s Jess Wilson ends 12-yr Victoria rule; NZ tied at 65 seats' },
  { place: 'SOLOMONS', text: 'Honiara signs Australia security pact, replacing 2022 Beijing deal' },
  { place: 'NIGERIA', text: 'Borgu bandit raid kills 14+; South Sudan lifts emergency for polls' },
  { place: 'SUDAN', text: 'Nyon talks in Switzerland reject partition as 383K flee Kordofan' },
  { place: 'MEXICO · US', text: 'Sheinbaum protests US DEA tip line & expands trade with Canada' },
  { place: 'S. AMERICA', text: 'El Niño floods hit Peru’s Piura; court rejects Falklands oil halt' },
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
