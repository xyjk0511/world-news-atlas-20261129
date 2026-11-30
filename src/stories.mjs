export const PALETTE = Object.freeze({
  paper: '#F4F0E7',
  paperDeep: '#EAE4D8',
  ink: '#172A2D',
  accent: '#BD4935',
  muted: '#61706A',
  rule: '#C3C7B9',
  land: '#BBC9BA',
  landStroke: '#93A494',
  sea: '#EAE6DC',
});

export const EDITION_META = Object.freeze({
  masthead: 'THE WORLD',
  dayNumber: '29',
  weekday: 'SUNDAY',
  monthYear: 'NOVEMBER 2026',
  editionLine: 'MAKE.FUN DAILY EDITION · 14 VERIFIED STORIES · ALL 6 CONTINENTS',
  footerSources:
    'SOURCES: SPAIN INTERIOR MINISTRY · TAIWAN CEC · OPEC · SWISS FSO · WHO · UN · NASA · FIA · ITF · REUTERS · AP',
  verifiedAt: 'VERIFIED 30 NOV 2026 · 00:10 UTC',
});

// Spain 350-seat Congress of Deputies (provisional count, >99% reporting; Sánchez conceded)
// Party colors are strictly scoped to the parliamentary hemicycle.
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
  summary:
    'Conservative PP and far-right Vox cross the 176-seat threshold in provisional returns as PM Pedro Sánchez concedes defeat.',
});

export const SPAIN_TOTAL_SEATS = SPAIN_ELECTION.parties.reduce((acc, p) => acc + p.seats, 0);
export const SPAIN_RIGHT_SEATS = SPAIN_ELECTION.parties
  .filter((p) => p.bloc === 'right')
  .reduce((acc, p) => acc + p.seats, 0);
export const SPAIN_PSOE_SEATS = SPAIN_ELECTION.parties.find((p) => p.id === 'psoe')?.seats ?? 0;

// Taiwan Referendum 22 (Nov 28 vote, official CEC valid totals)
export const TAIWAN_VOTE = Object.freeze({
  kicker: 'TAIWAN REFERENDUM 22 · FOLLOW-UP (NOV 28)',
  headline: 'Voters back nuclear shift',
  yesVotes: 7434677,
  noVotes: 4557768,
  note: '7.43 million Yes vs 4.56 million No; plant restarts still require safety review.',
});

export const TAIWAN_YES_PCT =
  (TAIWAN_VOTE.yesVotes / (TAIWAN_VOTE.yesVotes + TAIWAN_VOTE.noVotes)) * 100;

export const OPEC_STORY = Object.freeze({
  kicker: 'ENERGY · OPEC+ · FINAL',
  headline: 'OPEC+ defers quota baselines',
  figure: '2027',
  figureLabel: 'CAPACITY TALKS POSTPONED',
  summary:
    'Ministers delay 2027 output baseline decisions amid US–Iran Hormuz conflict and Iran’s claims of tanker mine strikes.',
});

export const HUMANITARIAN_LEAD = Object.freeze({
  kicker: 'DR CONGO EBOLA · REPORTED NOV 29',
  figure: '6,025',
  unit: 'total deaths',
  summary:
    'Cumulative toll from 12,254 Bundibugyo cases; Uganda launched Africa’s first mRNA vaccine trial Nov 27 (follow-up).',
});

export const GLOBAL_SIDEBAR = Object.freeze([
  {
    kicker: 'PERU · NOV 29',
    headline: 'El Niño floods hit coast',
    detail: 'Deluges submerge Piura and force Andean highway rescues.',
  },
  {
    kicker: 'AUSTRALIA · FOLLOW-UP (NOV 28)',
    headline: 'Coalition wins Victoria',
    detail: 'Jess Wilson ends 12-year Labor rule in decisive state swing.',
  },
  {
    kicker: 'SPACE · FINAL (15:47 UTC)',
    headline: 'NASA NG-25 lifts off',
    detail: 'Falcon 9 launches Cygnus XL cargo to ISS from Cape Canaveral.',
  },
]);

export const MAP_CALLOUTS = Object.freeze([
  {
    id: 'madrid',
    label: 'Madrid',
    sub: 'Right bloc 186',
    lon: -3.7,
    lat: 40.4,
    dx: -16,
    dy: -24,
    align: 'end',
    accent: true,
  },
  {
    id: 'hormuz',
    label: 'Hormuz',
    sub: 'OPEC+ defers 2027',
    lon: 56.2,
    lat: 26.5,
    dx: 10,
    dy: 22,
    align: 'start',
    accent: false,
  },
  {
    id: 'taipei',
    label: 'Taipei',
    sub: '62% nuclear Yes',
    lon: 121.5,
    lat: 25.0,
    dx: 12,
    dy: -16,
    align: 'start',
    accent: false,
  },
  {
    id: 'drc',
    label: 'DR Congo',
    sub: '6,025 Ebola deaths',
    lon: 23.6,
    lat: -2.5,
    dx: -14,
    dy: 22,
    align: 'end',
    accent: true,
  },
  {
    id: 'piura',
    label: 'Piura, Peru',
    sub: 'El Niño floods',
    lon: -80.6,
    lat: -5.2,
    dx: -12,
    dy: 18,
    align: 'end',
    accent: false,
  },
  {
    id: 'florida',
    label: 'Florida',
    sub: 'NG-25 ISS launch',
    lon: -80.6,
    lat: 28.5,
    dx: -14,
    dy: -18,
    align: 'end',
    accent: false,
  },
  {
    id: 'victoria',
    label: 'Victoria',
    sub: 'Coalition win',
    lon: 145.0,
    lat: -37.8,
    dx: -14,
    dy: 14,
    align: 'end',
    accent: false,
  },
]);

export const BRIEFINGS = Object.freeze([
  {
    kicker: 'SWITZERLAND · FINAL',
    headline: 'Arms exports eased',
    body: '54.3% back arms sales to 36 nations; 58% ban loud fireworks; VAT fails.',
  },
  {
    kicker: 'UKRAINE–RUSSIA · NOV 29',
    headline: 'Deadly drone barrage',
    body: 'Strikes kill 4; Kyiv downs 101/140 drones; Moscow claims 1,017.',
  },
  {
    kicker: 'UN · GAZA · NOV 29',
    headline: 'Solidarity Day plea',
    body: 'UN urges winter flood aid for Gaza; Israeli raid kills man in Madama.',
  },
  {
    kicker: 'EU CLIMATE · NOV 29',
    headline: 'Euro 7 takes effect',
    body: 'New car and van types face first brake-dust particle and EV battery caps.',
  },
]);

export const SPORT_FINALS = Object.freeze([
  {
    kicker: 'RUGBY · FINAL',
    score: '40–34',
    accent: false,
    headline: 'France beats South Africa',
    detail: 'Last-play Attissogbe try seals Nations Championship at Twickenham.',
  },
  {
    kicker: 'F1 QATAR GP · FINAL',
    score: '+31s',
    accent: true,
    headline: 'Antonelli dominates Lusail',
    detail: 'Mercedes champion claims 10th win of 2026 ahead of Russell & Piastri.',
  },
  {
    kicker: 'DAVIS CUP · FINAL',
    score: '2–1',
    accent: false,
    headline: 'Italy wins 4th straight title',
    detail: 'Musetti & Vavassori beat Alcaraz & Granollers 6–2, 7–5 in Bologna.',
  },
]);
