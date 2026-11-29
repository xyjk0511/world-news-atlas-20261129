export const EDITION_META = Object.freeze({
  masthead: 'THE WORLD TODAY',
  dateLabel: 'SUNDAY, 29 NOVEMBER 2026',
  subLabel: 'GLOBAL NEWS EDITION · 12 KEY STORIES ACROSS 6 WORLD REGIONS',
  footerLine:
    'SUNDAY, 29 NOVEMBER 2026 · SOURCES: REUTERS · AP · BBC · THE GUARDIAN · AL JAZEERA · NASA · UN · OPEC · FOCUS TAIWAN',
});

export const REGION_COLORS = Object.freeze({
  europe: '#1E4E79',
  middleEast: '#B83A2D',
  asia: '#1D6F72',
  oceania: '#2E7D5B',
  africa: '#A65D1F',
  americas: '#6C3C78',
});

export const FEATURE_STORIES = Object.freeze([
  {
    id: 1,
    region: 'EUROPE · SPAIN & SWITZERLAND',
    color: REGION_COLORS.europe,
    lat: 40.4,
    lon: -3.7,
    imageFile: 'hero_spain_swiss.jpg',
    headline: 'Spain Votes in Snap Election',
    summary:
      'PM Sánchez battles Feijóo & Vox for 350 seats amid housing unrest; Swiss decide 4 national referendums.',
  },
  {
    id: 2,
    region: 'MIDDLE EAST · OIL & SECURITY',
    color: REGION_COLORS.middleEast,
    lat: 24.7,
    lon: 46.7,
    imageFile: 'hero_opec_energy.jpg',
    headline: 'OPEC+ Meets on 2027 Oil Quotas',
    summary:
      'Ministers weigh Q1 output rollover amid surplus outlook after Saudi air defenses down Houthi missiles.',
  },
  {
    id: 3,
    region: 'ASIA · TAIWAN',
    color: REGION_COLORS.asia,
    lat: 25.0,
    lon: 121.5,
    imageFile: 'hero_asiapacific.jpg',
    headline: 'Taiwan Repeals Nuclear Ban',
    summary:
      '7.43M voters (62%) pass Referendum 22; DPP flips Taichung while KMT holds Taipei in 9-in-1 local polls.',
  },
  {
    id: 4,
    region: 'DIPLOMACY · GAZA & UKRAINE',
    color: REGION_COLORS.middleEast,
    lat: 31.5,
    lon: 34.5,
    imageFile: 'hero_world_diplomacy.jpg',
    headline: 'UN Gaza Plea; Ukraine Talks Set',
    summary:
      'UN marks Palestinian Day amid Gaza winter floods; EU & 5 powers align for Dec four-way Ukraine peace talks.',
  },
  {
    id: 5,
    region: 'AFRICA · DR CONGO & SUDAN',
    color: REGION_COLORS.africa,
    lat: -1.5,
    lon: 24.5,
    imageFile: 'hero_africa_health.jpg',
    headline: 'DR Congo Ebola Tops 12,000',
    summary:
      'Ituri fighting disrupts clinics as Gavi secures 1.5M vaccine doses; 383,000 flee clashes in Sudan’s Kordofan.',
  },
  {
    id: 6,
    region: 'SPACE & SPORT · NASA & QATAR',
    color: REGION_COLORS.americas,
    lat: 28.5,
    lon: -80.6,
    imageFile: 'hero_space_sport.jpg',
    headline: 'NASA ISS Launch; F1 & MotoGP',
    summary:
      'Falcon 9 targets 10:47 ET Cygnus XL liftoff; Russell leads Qatar F1 grid; Márquez races Valencia farewell.',
  },
]);

export const BRIEF_STORIES = Object.freeze([
  {
    id: 7,
    region: 'OCEANIA · AUSTRALIA & NZ',
    color: REGION_COLORS.oceania,
    lat: -37.8,
    lon: 145.0,
    headline: 'Victoria Flips to Coalition',
    summary:
      'Jess Wilson (36) ends 12-yr Labor rule; NZ final tally leaves PM Luxon deadlocked at 65 seats.',
  },
  {
    id: 8,
    region: 'EUROPE · EU CLIMATE LAW',
    color: REGION_COLORS.europe,
    lat: 50.8,
    lon: 4.4,
    headline: 'EU Euro 7 Rules Take Effect',
    summary:
      'Sweeping vehicle standards enforce first brake-dust caps (ICE & EV) plus battery durability rules.',
  },
  {
    id: 9,
    region: 'ASIA · TRADE & AFGHANISTAN',
    color: REGION_COLORS.asia,
    lat: 34.9,
    lon: 71.1,
    headline: 'US Tariff Shock; Kunar Blast',
    summary:
      'Asia weighs 15–35% US tariffs as CPTPP expands; Afghan blast near school kills 10, injures 110.',
  },
  {
    id: 10,
    region: 'AMERICAS · UNITED STATES',
    color: REGION_COLORS.americas,
    lat: 33.9,
    lon: -118.4,
    headline: 'M5.0 Quake Rattles Los Angeles',
    summary:
      'Offshore jolt briefly halts LAX with no major damage; US East restores Thanksgiving storm power.',
  },
  {
    id: 11,
    region: 'PACIFIC · SOLOMON ISLANDS',
    color: REGION_COLORS.oceania,
    lat: -9.4,
    lon: 160.0,
    headline: 'Australia–Solomons Pact Signed',
    summary:
      'Honiara signs security treaty barring foreign military bases, replacing its 2022 pact with Beijing.',
  },
  {
    id: 12,
    region: 'WORLD SPORT · LONDON & BOLOGNA',
    color: REGION_COLORS.europe,
    lat: 51.5,
    lon: -0.3,
    headline: 'Rugby, Davis Cup & PL Climax',
    summary:
      'France faces South Africa in Twickenham final; Italy meets Spain in Bologna; Arsenal hosts Man City.',
  },
]);

export const MAP_LEGEND = Object.freeze([
  { label: 'EUROPE', color: REGION_COLORS.europe },
  { label: 'MID EAST', color: REGION_COLORS.middleEast },
  { label: 'ASIA', color: REGION_COLORS.asia },
  { label: 'OCEANIA', color: REGION_COLORS.oceania },
  { label: 'AFRICA', color: REGION_COLORS.africa },
  { label: 'AMERICAS', color: REGION_COLORS.americas },
]);
