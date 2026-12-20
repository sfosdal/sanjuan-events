(function (global) {
  'use strict';

  var TEAMS = [
    { slug: 'cangrejeros', label: 'Cangrejeros', name: 'Cangrejeros de Santurce', abbr: 'SAN', re: /\bcangrejeros\b/i, sport: 'baseball', venue: 'Estadio Hiram Bithorn', colors: ['#0b3d91', '#f5b400'],
      season: { kind: 'mlb', id: 685, sportId: 17 }, form: { kind: 'milb', id: 685, league: 133, leagueName: 'Liga Roberto Clemente' },
      inject: { url: 'https://www.ticketera.com/events/category/deportes' },
      logo: 'https://www.mlbstatic.com/team-logos/685.svg', schedule: 'https://ligapr.com/',
      club: 'Cangrejeros de Santurce', opens: 'November', wiki: { title: 'Cangrejeros de Santurce (baseball)', club: true } },
    { slug: 'senadores', label: 'Senadores', name: 'Senadores de San Juan', abbr: 'SJU', re: /\bsenadores\b/i, sport: 'baseball', venue: 'Estadio Hiram Bithorn', colors: ['#b3001b', '#1c1c1c'],
      season: { kind: 'mlb', id: 4087, sportId: 17 }, form: { kind: 'milb', id: 4087, league: 133, leagueName: 'Liga Roberto Clemente' },
      inject: { url: 'https://senadoresdesanjuan.com/' },
      logo: 'https://www.mlbstatic.com/team-logos/4087.svg', schedule: 'https://senadoresdesanjuan.com/',
      club: 'Senadores de San Juan', opens: 'November', wiki: { title: 'Senadores de San Juan', club: true } },
  ];

  var VENUES = {
    'Coliseo de Puerto Rico': {
      geo: [18.42782, -66.06134],
      capacity: 18500,
      type: 'concert',
      cssVar: '--v-choli',
      color: '#2e5a9e',
      url: 'https://coliseodepuertorico.com/',
      icon: 'marks/venues/coliseodepuertorico.com.png',
      alias: /coliseo de puerto rico|\bcholi\b/i,
    },
    'Coca-Cola Music Hall': {
      geo: [18.45543, -66.09275],
      capacity: 5000,
      type: 'concert',
      cssVar: '--v-ccmh',
      color: '#9e2e3e',
      url: 'https://www.cocacolamusichall.com/',
      icon: 'marks/venues/cocacolamusichall.com.png',
      alias: /coca.?cola music hall/i,
    },
    'Centro de Bellas Artes': {
      geo: [18.44712, -66.06832],
      capacity: 1883,
      type: 'arts',
      cssVar: '--v-cba',
      color: '#6a2e9e',
      url: 'https://cba.pr.gov/',
      alias: /cba santurce|centro de bellas artes(?! de caguas)|luis a\.? ferr/i,
    },
    'Puerto Rico Convention Center': {
      geo: [18.45332, -66.09258],
      capacity: 10000,
      type: 'community',
      cssVar: '--v-prcc',
      color: '#2e8f9e',
      url: 'https://www.prconvention.com/',
      icon: 'marks/venues/prconvention.com.png',
      alias: /convention center|centro de convenciones/i,
    },
    'Vivo Beach Club': {
      geo: [18.44695, -66.00053],
      capacity: 5000,
      type: 'concert',
      cssVar: '--v-vivo',
      color: '#2e9e8b',
      url: 'https://vivobeachclub.com/',
      icon: 'marks/venues/vivobeachclub.com.png',
      alias: /vivo beach/i,
    },
    'Hotel Rumbao': {
      geo: [18.46417, -66.11227],
      capacity: 800,
      type: 'concert',
      cssVar: '--v-rumbao',
      color: '#9e6b2e',
      url: 'https://www.hotelrumbaosanjuan.com/',
      icon: 'marks/venues/hotelrumbaosanjuan.com.png',
      alias: /rumbao|comedy lab/i,
    },
    'Estadio Hiram Bithorn': {
      geo: [18.41684, -66.0735],
      capacity: 18000,
      type: 'sports',
      cssVar: '--v-bithorn',
      color: '#c2521f',
      url: 'https://ligapr.com/',
      icon: 'marks/venues/ligapr.com.png',
      alias: /hiram bithorn/i,
    },
    'Coliseo Roberto Clemente': {
      geo: [18.41593, -66.07545],
      capacity: 9500,
      type: 'sports',
      cssVar: '--v-clemente',
      color: '#2e9e4a',
      url: 'https://bsnpr.com/',
      icon: 'marks/venues/bsnpr.com.png',
      alias: /roberto clemente/i,
    },
    'Elsewhere in San Juan': {
      geo: [18.466, -66.106],
      type: 'concert',
      cssVar: '--v-else',
      color: '#7c8a96',
    },
    'Bellas Artes de Caguas': {
      geo: [18.23617, -66.03711],
      area: 'town',
      capacity: 1000,
      type: 'arts',
      cssVar: '--v-cbac',
      color: '#9e2e7a',
      url: 'https://www.bellasartescaguas.com/',
      icon: 'marks/venues/bellasartescaguas.com.png',
      alias: /bellas artes de caguas/i,
    },
    'Moneró Café Teatro': {
      geo: [18.44403, -66.06669],
      area: 'town',
      capacity: 300,
      type: 'arts',
      cssVar: '--v-monero',
      color: '#8a7a2e',
      url: 'https://www.ticketera.com/events/venue/monero-cafe-teatro-bar',
      alias: /moner[oó]/i,
    },
  };

  var FEEDS = [
    { kind: 'ticketera', label: 'Ticketera', url: 'https://www.ticketera.com',
      pages: ['/events/venue/coliseo-de-puerto-rico', '/events/venue/coca-cola-music-hall', '/events/venue/cba-santurce', '/events/venue/puerto-rico-convention-center', '/events/venue/vivo-beach-club', '/events/venue/hotel-rumbao-san-juan', '/events/venue/bellas-artes-de-caguas', '/events/venue/monero-cafe-teatro-bar'],
      drop: /\babonados?\b|\bpre-?venta\b/i },
    { kind: 'ticketera', label: 'Ticketera (sports)', url: 'https://www.ticketera.com', pages: ['/events/category/deportes'],
      rooms: /hiram bithorn|roberto clemente/i, drop: /\babonados?\b/i },
  ];

  var DEFAULT_ON = ['Coliseo de Puerto Rico', 'Coca-Cola Music Hall', 'Centro de Bellas Artes', 'Puerto Rico Convention Center', 'Vivo Beach Club', 'Hotel Rumbao', 'Estadio Hiram Bithorn', 'Coliseo Roberto Clemente', 'Elsewhere in San Juan', 'Bellas Artes de Caguas', 'Moneró Café Teatro'];
  var DEFAULT_OFF = [];
  var PREFS_KNOWN_FROM = null;

  var TYPES = [
    { key: 'concert', label: 'Concerts', title: 'Live music — the Choli, the Music Hall, the beach club' },
    { key: 'sports', label: 'Sports', title: 'Winter-league baseball, BSN basketball, boxing' },
    { key: 'arts', label: 'Arts & Theater', title: 'Plays, comedy, ballet, the symphony at the Bellas Artes' },
    { key: 'community', label: 'Community', title: 'Expos, fairs, family days at the Convention Center' },
  ];
  var MOVIE_VENUE = null;

  var CODE_LENGTH = 5;
  var REGISTRY = [
    ['venue', 'Coliseo de Puerto Rico'], ['venue', 'Coca-Cola Music Hall'], ['venue', 'Centro de Bellas Artes'], ['venue', 'Puerto Rico Convention Center'], ['venue', 'Vivo Beach Club'], ['venue', 'Hotel Rumbao'], ['venue', 'Estadio Hiram Bithorn'], ['venue', 'Coliseo Roberto Clemente'], ['venue', 'Elsewhere in San Juan'], ['venue', 'Bellas Artes de Caguas'], ['venue', 'Moneró Café Teatro'],
    ['badge', 'concert'], ['badge', 'sports'], ['badge', 'arts'], ['badge', 'community'],
    ['team', 'cangrejeros'], ['team', 'senadores'],
    ['cap', 'stadium'], ['cap', 'arena'], ['cap', 'hall'], ['cap', 'room'],
  ];

  var WORDS = {
    teamCity: 'San Juan',
    presetDefault: 'Every venue — San Juan and Caguas — every team and type',
    presetNeighborhood: 'San Juan only — the Choli, the Music Hall, the Bellas Artes, the Convention Center, the beach club and the two grounds',
    presetBig: 'Only the places that hold 2,000 or more — the Choli, the Music Hall, the Convention Center, the beach club and the two grounds',
    phrases: { all: 'Showing everything.', none: 'Showing nothing yet — open Filter and pick some venues.', neighborhood: 'Showing San Juan only.', big: 'Showing the big venues only — the Choli, the Music Hall, the Convention Center, the beach club and the two grounds.' },
  };

  function nthWeekday(y, month, weekday, n) { var d = new Date(y, month, 1); while (d.getDay() !== weekday) d.setDate(d.getDate() + 1); d.setDate(d.getDate() + (n - 1) * 7); return d; }
  function lastMonday(y, month) { var d = new Date(y, month + 1, 0); while (d.getDay() !== 1) d.setDate(d.getDate() - 1); return d; }
  var HOLIDAYS = function (y) {
    return [
      [new Date(y, 0, 1), 'Año Nuevo'],
      [new Date(y, 0, 6), 'Día de Reyes'],
      [nthWeekday(y, 0, 1, 2), 'Natalicio de Eugenio María de Hostos'],
      [nthWeekday(y, 0, 1, 3), 'Martin Luther King Jr. Day'],
      [nthWeekday(y, 1, 1, 3), 'Presidents’ Day'],
      [new Date(y, 2, 22), 'Día de la Abolición de la Esclavitud'],
      [nthWeekday(y, 3, 1, 3), 'Natalicio de José de Diego'],
      [lastMonday(y, 4), 'Memorial Day'],
      [new Date(y, 5, 19), 'Juneteenth'],
      [new Date(y, 6, 4), 'Independence Day'],
      [new Date(y, 6, 25), 'Día de la Constitución'],
      [new Date(y, 6, 27), 'Natalicio de José Celso Barbosa'],
      [nthWeekday(y, 8, 1, 1), 'Labor Day'],
      [nthWeekday(y, 9, 1, 2), 'Día de la Raza'],
      [new Date(y, 10, 11), 'Veterans Day'],
      [new Date(y, 10, 19), 'Descubrimiento de Puerto Rico'],
      [nthWeekday(y, 10, 4, 4), 'Thanksgiving'],
      [new Date(y, 11, 24), 'Nochebuena'],
      [new Date(y, 11, 25), 'Navidad'],
    ];
  };

  global.LQACity = {
    key: 'sanjuan',
    name: 'San Juan',
    site: 'https://sanjuan.here.events/',
    userAgent: 'Mozilla/5.0 (compatible; sanjuan-events/1.0; +https://sanjuan.here.events/)',
    tz: 'America/Puerto_Rico', tzName: 'Atlantic Standard Time (UTC−4, no daylight saving)',
    state: 'Puerto Rico', stateOutline: null,
    ics: { name: 'San Juan Events', short: 'San Juan Events', teams: 'San Juan home teams — every season', prodid: '-//here.events//sanjuan-events//EN', uidDomain: 'fosdal.net',
      desc: 'Upcoming events around San Juan\\, Puerto Rico — the Choli\\, the Coca-Cola Music Hall\\, the Bellas Artes\\, the Convention Center\\, the beach club\\, the two grounds and Caguas\\, with the Cangrejeros\' and Senadores\' winter seasons' },
    teams: TEAMS,
    map: {
      kind: 'urban',
      boundary: { osm: 4468264 },
      bbox: [18.202, -66.151, 18.5, -65.962],
      home: [18.403, -66.14, 18.479, -65.973],
      roads: ['motorway', 'trunk', 'primary'],
      tolerance: 0.6,
      labels: [
        { name: 'San Juan', lat: 18.466, lon: -66.106, anchor: 'middle' },
        { name: 'Río Piedras', lat: 18.39742, lon: -66.05011, anchor: 'middle' },
        { name: 'Caguas', lat: 18.21294, lon: -66.05588, anchor: 'middle' },
      ],
    },
    distanceUnit: 'km',
    venues: VENUES,
    feeds: FEEDS,
    defaultOn: DEFAULT_ON,
    defaultOff: DEFAULT_OFF,
    prefsKnownFrom: PREFS_KNOWN_FROM,
    types: TYPES,
    movieVenue: MOVIE_VENUE,
    groundsVenue: 'Elsewhere in San Juan',
    holidays: HOLIDAYS,
    codeLength: CODE_LENGTH,
    registry: REGISTRY,
    words: WORDS,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
