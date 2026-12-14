const countries = [
  { name: 'Japan', code: 'JPN', food: ['Sushi', '🍣'], flag: '🇯🇵', city: 'Tokyo', writing: 'Japanese commonly uses kanji, hiragana, and katakana.', landmark: 'Mount Fuji' },
  { name: 'Italy', code: 'ITA', food: ['Pizza', '🍕'], flag: '🇮🇹', city: 'Rome', writing: 'Italian is written with the Latin alphabet.', landmark: 'The Colosseum' },
  { name: 'Brazil', code: 'BRA', food: ['Feijoada', '🥘'], flag: '🇧🇷', city: 'Brasília', writing: 'Portuguese is the official language.', landmark: 'Christ the Redeemer' },
  { name: 'Egypt', code: 'EGY', food: ['Koshari', '🍲'], flag: '🇪🇬', city: 'Cairo', writing: 'Arabic is written from right to left.', landmark: 'The Great Pyramid of Giza' },
  { name: 'Canada', code: 'CAN', food: ['Poutine', '🍟'], flag: '🇨🇦', city: 'Ottawa', writing: 'English and French are official at the federal level.', landmark: 'The CN Tower' },
  { name: 'India', code: 'IND', food: ['Biryani', '🍛'], flag: '🇮🇳', city: 'New Delhi', writing: 'Devanagari is used for Hindi; India has many scripts.', landmark: 'The Taj Mahal' },
  { name: 'Mexico', code: 'MEX', food: ['Tacos', '🌮'], flag: '🇲🇽', city: 'Mexico City', writing: 'Spanish is written with the Latin alphabet.', landmark: 'Chichén Itzá' },
  { name: 'France', code: 'FRA', food: ['Crêpes', '🥞'], flag: '🇫🇷', city: 'Paris', writing: 'French is written with the Latin alphabet.', landmark: 'The Eiffel Tower' },
  { name: 'Germany', code: 'DEU', food: ['Pretzels', '🥨'], flag: '🇩🇪', city: 'Berlin', writing: 'German is written with the Latin alphabet.', landmark: 'Brandenburg Gate' },
  { name: 'Spain', code: 'ESP', food: ['Paella', '🥘'], flag: '🇪🇸', city: 'Madrid', writing: 'Spanish is written with the Latin alphabet.', landmark: 'The Sagrada Família' },
  { name: 'Portugal', code: 'PRT', food: ['Pastel de nata', '🥧'], flag: '🇵🇹', city: 'Lisbon', writing: 'Portuguese is written with the Latin alphabet.', landmark: 'Belém Tower' },
  { name: 'United Kingdom', code: 'GBR', food: ['Fish and chips', '🐟'], flag: '🇬🇧', city: 'London', writing: 'English is written with the Latin alphabet.', landmark: 'Big Ben' },
  { name: 'United States', code: 'USA', food: ['Apple pie', '🥧'], flag: '🇺🇸', city: 'Washington, D.C.', writing: 'English is written with the Latin alphabet.', landmark: 'The Statue of Liberty' },
  { name: 'Argentina', code: 'ARG', food: ['Empanadas', '🥟'], flag: '🇦🇷', city: 'Buenos Aires', writing: 'Spanish is written with the Latin alphabet.', landmark: 'The Obelisk of Buenos Aires' },
  { name: 'Chile', code: 'CHL', food: ['Pastel de choclo', '🥧'], flag: '🇨🇱', city: 'Santiago', writing: 'Spanish is written with the Latin alphabet.', landmark: 'Moai statues of Rapa Nui' },
  { name: 'Peru', code: 'PER', food: ['Ceviche', '🐟'], flag: '🇵🇪', city: 'Lima', writing: 'Spanish is written with the Latin alphabet; Quechua is also widely spoken.', landmark: 'Machu Picchu' },
  { name: 'China', code: 'CHN', food: ['Dumplings', '🥟'], flag: '🇨🇳', city: 'Beijing', writing: 'Chinese uses characters called hanzi.', landmark: 'The Great Wall' },
  { name: 'South Korea', code: 'KOR', food: ['Kimchi', '🥬'], flag: '🇰🇷', city: 'Seoul', writing: 'Korean is written in Hangul.', landmark: 'Gyeongbokgung Palace' },
  { name: 'Thailand', code: 'THA', food: ['Pad Thai', '🍜'], flag: '🇹🇭', city: 'Bangkok', writing: 'Thai is written in the Thai script.', landmark: 'The Grand Palace' },
  { name: 'Vietnam', code: 'VNM', food: ['Phở', '🍜'], flag: '🇻🇳', city: 'Hanoi', writing: 'Vietnamese uses a Latin-based alphabet with tone marks.', landmark: 'Hạ Long Bay' },
  { name: 'Indonesia', code: 'IDN', food: ['Nasi goreng', '🍚'], flag: '🇮🇩', city: 'Jakarta', writing: 'Indonesian is written with the Latin alphabet.', landmark: 'Borobudur Temple' },
  { name: 'Australia', code: 'AUS', food: ['Meat pie', '🥧'], flag: '🇦🇺', city: 'Canberra', writing: 'English is written with the Latin alphabet.', landmark: 'The Sydney Opera House' },
  { name: 'New Zealand', code: 'NZL', food: ['Hāngī', '🍖'], flag: '🇳🇿', city: 'Wellington', writing: 'English and Māori use the Latin alphabet.', landmark: 'Milford Sound' },
  { name: 'South Africa', code: 'ZAF', food: ['Bobotie', '🍛'], flag: '🇿🇦', city: 'Pretoria', writing: 'The country has 12 official languages, mostly written with the Latin alphabet.', landmark: 'Table Mountain' },
  { name: 'Kenya', code: 'KEN', food: ['Ugali', '🍚'], flag: '🇰🇪', city: 'Nairobi', writing: 'Swahili and English are official languages and use the Latin alphabet.', landmark: 'Mount Kenya' },
  { name: 'Nigeria', code: 'NGA', food: ['Jollof rice', '🍚'], flag: '🇳🇬', city: 'Abuja', writing: 'English is the official language and is written with the Latin alphabet.', landmark: 'Zuma Rock' },
  { name: 'Morocco', code: 'MAR', food: ['Tagine', '🥘'], flag: '🇲🇦', city: 'Rabat', writing: 'Arabic and Amazigh are official languages; Arabic uses its own script.', landmark: 'Hassan II Mosque' },
  { name: 'Turkey', code: 'TUR', food: ['Döner kebab', '🥙'], flag: '🇹🇷', city: 'Ankara', writing: 'Turkish is written with a Latin-based alphabet.', landmark: 'Hagia Sophia' },
  { name: 'Greece', code: 'GRC', food: ['Moussaka', '🍆'], flag: '🇬🇷', city: 'Athens', writing: 'Greek is written with the Greek alphabet.', landmark: 'The Parthenon' },
  { name: 'Sweden', code: 'SWE', food: ['Meatballs', '🧆'], flag: '🇸🇪', city: 'Stockholm', writing: 'Swedish is written with the Latin alphabet.', landmark: 'The Vasa Museum' },
  { name: 'Norway', code: 'NOR', food: ['Fårikål', '🍲'], flag: '🇳🇴', city: 'Oslo', writing: 'Norwegian is written with the Latin alphabet.', landmark: 'Geirangerfjord' }
];

const writingSamples = {
  JPN: ['ja', [['ねこ', 'cat'], ['さくら', 'cherry blossom'], ['ありがとう', 'thank you']]],
  ITA: ['it', [['ciao', 'hello'], ['casa', 'house'], ['grazie', 'thank you']]],
  BRA: ['pt-BR', [['olá', 'hello'], ['casa', 'house'], ['obrigado', 'thank you']]],
  EGY: ['ar', [['سلام', 'peace'], ['كتاب', 'book'], ['ماء', 'water']]],
  CAN: ['fr-CA', [['bonjour', 'hello'], ['maison', 'house'], ['merci', 'thank you']]],
  IND: ['hi', [['नमस्ते', 'hello'], ['पानी', 'water'], ['घर', 'home']]],
  MEX: ['es-MX', [['hola', 'hello'], ['casa', 'house'], ['gracias', 'thank you']]],
  FRA: ['fr', [['bonjour', 'hello'], ['maison', 'house'], ['merci', 'thank you']]],
  DEU: ['de', [['hallo', 'hello'], ['Haus', 'house'], ['danke', 'thank you']]],
  ESP: ['es', [['hola', 'hello'], ['casa', 'house'], ['gracias', 'thank you']]],
  PRT: ['pt', [['olá', 'hello'], ['casa', 'house'], ['obrigado', 'thank you']]],
  GBR: ['en-GB', [['hello', 'hello'], ['home', 'home'], ['thanks', 'thank you']]],
  USA: ['en-US', [['hello', 'hello'], ['home', 'home'], ['thanks', 'thank you']]],
  ARG: ['es-AR', [['hola', 'hello'], ['casa', 'house'], ['gracias', 'thank you']]],
  CHL: ['es-CL', [['hola', 'hello'], ['casa', 'house'], ['gracias', 'thank you']]],
  PER: ['es-PE', [['hola', 'hello'], ['casa', 'house'], ['gracias', 'thank you']]],
  CHN: ['zh-Hans', [['你好', 'hello'], ['家', 'home'], ['谢谢', 'thank you']]],
  KOR: ['ko', [['안녕하세요', 'hello'], ['집', 'home'], ['감사합니다', 'thank you']]],
  THA: ['th', [['สวัสดี', 'hello'], ['บ้าน', 'home'], ['ขอบคุณ', 'thank you']]],
  VNM: ['vi', [['xin chào', 'hello'], ['nhà', 'home'], ['cảm ơn', 'thank you']]],
  IDN: ['id', [['halo', 'hello'], ['rumah', 'home'], ['terima kasih', 'thank you']]],
  AUS: ['en-AU', [['hello', 'hello'], ['home', 'home'], ['thanks', 'thank you']]],
  NZL: ['mi', [['kia ora', 'hello'], ['whare', 'house'], ['aroha', 'love']]],
  ZAF: ['zu', [['sawubona', 'hello'], ['ikhaya', 'home'], ['ngiyabonga', 'thank you']]],
  KEN: ['sw', [['habari', 'hello'], ['nyumba', 'house'], ['asante', 'thank you']]],
  NGA: ['yo', [['ẹ káàárọ̀', 'good morning'], ['ilé', 'house'], ['omi', 'water']]],
  MAR: ['ar', [['سلام', 'peace'], ['كتاب', 'book'], ['ماء', 'water']]],
  TUR: ['tr', [['merhaba', 'hello'], ['ev', 'house'], ['teşekkürler', 'thank you']]],
  GRC: ['el', [['γεια', 'hello'], ['σπίτι', 'house'], ['ευχαριστώ', 'thank you']]],
  SWE: ['sv', [['hej', 'hello'], ['hus', 'house'], ['tack', 'thank you']]],
  NOR: ['no', [['hei', 'hello'], ['hus', 'house'], ['takk', 'thank you']]]
};

const landmarkPages = {
  JPN: 'Mount Fuji', ITA: 'Colosseum', BRA: 'Christ the Redeemer', EGY: 'Great Pyramid of Giza',
  CAN: 'CN Tower', IND: 'Taj Mahal', MEX: 'Chichen Itza', FRA: 'Eiffel Tower', DEU: 'Brandenburg Gate',
  ESP: 'Sagrada Família', PRT: 'Belém Tower', GBR: 'Big Ben', USA: 'Statue of Liberty',
  ARG: 'Obelisk of Buenos Aires', CHL: 'Moai', PER: 'Machu Picchu', CHN: 'Great Wall of China',
  KOR: 'Gyeongbokgung', THA: 'Grand Palace', VNM: 'Hạ Long Bay', IDN: 'Borobudur',
  AUS: 'Sydney Opera House', NZL: 'Milford Sound', ZAF: 'Table Mountain', KEN: 'Mount Kenya',
  NGA: 'Zuma Rock', MAR: 'Hassan II Mosque', TUR: 'Hagia Sophia', GRC: 'Parthenon',
  SWE: 'Vasa Museum', NOR: 'Geirangerfjord'
};

const foodPages = {
  JPN: 'Sushi', ITA: 'Pizza', BRA: 'Feijoada', EGY: 'Koshari', CAN: 'Poutine', IND: 'Biryani',
  MEX: 'Taco', FRA: 'Crêpe', DEU: 'Pretzel', ESP: 'Paella', PRT: 'Pastel de nata',
  GBR: 'Fish and chips', USA: 'Apple pie', ARG: 'Empanada', CHL: 'Pastel de choclo',
  PER: 'Ceviche', CHN: 'Jiaozi', KOR: 'Kimchi', THA: 'Pad thai', VNM: 'Pho',
  IDN: 'Nasi goreng', AUS: 'Meat pie', NZL: 'Hāngī', ZAF: 'Bobotie', KEN: 'Ugali',
  NGA: 'Jollof rice', MAR: 'Tagine', TUR: 'Döner kebab', GRC: 'Moussaka',
  SWE: 'Swedish meatballs', NOR: 'Fårikål'
};

const OUTLINE_DATA_URL = 'https://raw.githubusercontent.com/datasets/geo-countries/main/data/countries.geojson';
const form = document.querySelector('#guess-form');
const input = document.querySelector('#guess-input');
const guessButton = document.querySelector('#guess-button');
const feedback = document.querySelector('#feedback');
const attemptLabel = document.querySelector('#attempt-label');
const dots = [...document.querySelectorAll('#attempt-dots i')];
const clueHeading = document.querySelector('#clue-heading');
const clueCount = document.querySelector('#clue-count');
const clueContent = document.querySelector('#clue-content');
const clueCaption = document.querySelector('#clue-caption');
const result = document.querySelector('#result');
const resultKicker = document.querySelector('#result-kicker');
const resultTitle = document.querySelector('#result-title');
const resultCopy = document.querySelector('#result-copy');
const nextButton = document.querySelector('#next-button');
const scoreCard = document.querySelector('#score-card');
const scorePips = document.querySelector('#score-pips');
const scoreRating = document.querySelector('#score-rating');
const statBest = document.querySelector('#stat-best');
const statAverage = document.querySelector('#stat-average');
const statWins = document.querySelector('#stat-wins');

const STATS_KEY = 'country-please-stats';
const ratings = {
  1: 'First try. Impressive.',
  2: 'Sharp eyes.',
  3: 'Solid detective work.',
  4: 'You got there.',
  5: 'Close call.',
  6: 'Saved by the last clue.'
};

// Read saved stats. If storage is blocked or the data is damaged, start fresh.
function loadStats() {
  try {
    const saved = JSON.parse(localStorage.getItem(STATS_KEY));
    if (saved && Number.isFinite(saved.wins) && Number.isFinite(saved.totalGuesses)) {
      return { wins: saved.wins, totalGuesses: saved.totalGuesses, best: Number.isFinite(saved.best) ? saved.best : null };
    }
  } catch {}
  return { wins: 0, totalGuesses: 0, best: null };
}

function saveStats(stats) {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {}
}

// Add this win to the saved stats and report whether it beat the old best.
function recordWin(count) {
  const stats = loadStats();
  const previousBest = stats.best;
  stats.wins += 1;
  stats.totalGuesses += count;
  stats.best = previousBest === null ? count : Math.min(previousBest, count);
  saveStats(stats);
  return { stats, isNewBest: previousBest !== null && count < previousBest };
}

function showScoreCard(count) {
  const { stats, isNewBest } = recordWin(count);
  scorePips.replaceChildren(...Array.from({ length: 6 }, (_, index) => {
    const pip = document.createElement('i');
    if (index < count - 1) pip.className = 'miss';
    else if (index === count - 1) pip.className = 'hit';
    return pip;
  }));
  scorePips.setAttribute('aria-label', `Solved on guess ${count} of 6`);
  scoreRating.textContent = isNewBest ? `New personal best. ${ratings[count]}` : ratings[count];
  statBest.textContent = stats.best;
  statAverage.textContent = (stats.totalGuesses / stats.wins).toFixed(1);
  statWins.textContent = stats.wins;
  scoreCard.hidden = false;
}

let country = null;
let previousCountryCode = '';
let outlines = new Map();
let guesses = 0;
let round = 1;
let clueOrder = [];
let finished = false;
let clueRenderToken = 0;
const articlePhotoCache = new Map();

function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function chooseCountry() {
  const choices = countries.filter(item => item.code !== previousCountryCode);
  country = choices[Math.floor(Math.random() * choices.length)];
  previousCountryCode = country.code;
}

function polygonPath(geometry) {
  const rings = geometry.type === 'Polygon'
    ? geometry.coordinates
    : geometry.coordinates.flat();
  const coordinates = rings.flat();
  const longitudes = coordinates.map(point => point[0]);
  const latitudes = coordinates.map(point => point[1]);
  const minLon = Math.min(...longitudes);
  const maxLon = Math.max(...longitudes);
  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  const width = 180;
  const height = 120;
  const padding = 5;
  const scale = Math.min((width - padding * 2) / (maxLon - minLon), (height - padding * 2) / (maxLat - minLat));
  const drawnWidth = (maxLon - minLon) * scale;
  const drawnHeight = (maxLat - minLat) * scale;
  const offsetX = (width - drawnWidth) / 2;
  const offsetY = (height - drawnHeight) / 2;
  const project = ([lon, lat]) => [offsetX + (lon - minLon) * scale, offsetY + (maxLat - lat) * scale];

  return rings.map(ring => ring.map((point, index) => {
    const [x, y] = project(point);
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(' ') + ' Z').join(' ');
}

async function loadOutlines() {
  const response = await fetch(OUTLINE_DATA_URL);
  if (!response.ok) throw new Error('Could not download country boundaries.');
  const geojson = await response.json();
  geojson.features.forEach(feature => {
    const code = feature.properties['ISO3166-1-Alpha-3'];
    if (code && feature.geometry) outlines.set(code, polygonPath(feature.geometry));
  });
  const missing = countries.filter(item => !outlines.has(item.code)).map(item => item.name);
  if (missing.length) throw new Error(`Missing map outlines for: ${missing.join(', ')}.`);
}

function prepareRound(isNewRound = false) {
  if (isNewRound || !country) chooseCountry();
  guesses = 0;
  finished = false;
  clueOrder = [...shuffle(['food', 'map', 'city', 'writing', 'landmark']), 'flag'];
  form.hidden = false;
  result.hidden = true;
  scoreCard.hidden = true;
  input.disabled = false;
  guessButton.disabled = false;
  input.value = '';
  feedback.textContent = 'Spelling counts. You can do this.';
  feedback.classList.remove('error');
  document.querySelector('#round-number').textContent = String(round).padStart(2, '0');
  updateAttempts();
  showClue();
}

function updateAttempts() {
  const remaining = 6 - guesses;
  attemptLabel.textContent = `${remaining} ${remaining === 1 ? 'guess' : 'guesses'} left`;
  document.querySelector('#attempt-dots').setAttribute('aria-label', `${remaining} guesses remaining`);
  dots.forEach((dot, index) => dot.classList.toggle('used', index >= remaining));
}

function renderMapClue() {
  clueHeading.textContent = 'A country outline';
  const path = outlines.get(country.code);
  clueContent.innerHTML = `<svg class="map-svg" viewBox="0 0 180 120" role="img" aria-label="Real-world outline map of ${country.name}"><path class="land" d="${path}"/></svg>`;
  clueCaption.innerHTML = 'Boundaries from <a href="https://github.com/datasets/geo-countries" target="_blank" rel="noreferrer">Natural Earth</a>';
}

function getArticlePhoto(page) {
  if (!articlePhotoCache.has(page)) {
    const pagePath = encodeURIComponent(page.replaceAll(' ', '_'));
    const request = fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${pagePath}`)
      .then(response => {
        if (!response.ok) throw new Error('Photo is unavailable.');
        return response.json();
      })
      .then(data => {
        const image = data.thumbnail?.source || data.originalimage?.source;
        if (!image) throw new Error('No photo was found.');
        return { image, article: data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${pagePath}` };
      });
    articlePhotoCache.set(page, request);
  }
  return articlePhotoCache.get(page);
}

async function renderLandmarkClue(renderToken) {
  clueHeading.textContent = 'A landmark clue';
  clueContent.innerHTML = `<div class="extra-clue">${country.landmark}<small>Loading photo…</small></div>`;
  clueCaption.textContent = 'A famous place in the country';
  const page = landmarkPages[country.code];

  try {
    const photo = await getArticlePhoto(page);
    if (renderToken !== clueRenderToken) return;
    const figure = document.createElement('figure');
    figure.className = 'landmark-clue';
    const image = document.createElement('img');
    image.src = photo.image;
    image.alt = `Photo of ${country.landmark}`;
    image.loading = 'lazy';
    const caption = document.createElement('figcaption');
    caption.textContent = country.landmark;
    const credit = document.createElement('a');
    credit.href = photo.article;
    credit.target = '_blank';
    credit.rel = 'noreferrer';
    credit.textContent = 'Photo via Wikipedia';
    caption.append(' · ', credit);
    figure.append(image, caption);
    clueContent.replaceChildren(figure);
    clueCaption.textContent = 'A famous place in the country';
  } catch {
    if (renderToken !== clueRenderToken) return;
    clueContent.innerHTML = `<div class="extra-clue">${country.landmark}<small>Photo unavailable. Connect to the internet to load it.</small></div>`;
  }
}

async function renderFoodClue(renderToken) {
  clueHeading.textContent = 'A taste of the place';
  clueContent.innerHTML = `<div class="extra-clue">${country.food[0]}<small>Loading food photo…</small></div>`;
  clueCaption.textContent = 'A well-known local dish';
  const page = foodPages[country.code];

  try {
    const photo = await getArticlePhoto(page);
    if (renderToken !== clueRenderToken) return;
    const figure = document.createElement('figure');
    figure.className = 'food-photo';
    const image = document.createElement('img');
    image.src = photo.image;
    image.alt = `Photo of ${country.food[0]}`;
    image.loading = 'lazy';
    const caption = document.createElement('figcaption');
    caption.textContent = country.food[0];
    const credit = document.createElement('a');
    credit.href = photo.article;
    credit.target = '_blank';
    credit.rel = 'noreferrer';
    credit.textContent = 'Photo via Wikipedia';
    caption.append(' · ', credit);
    figure.append(image, caption);
    clueContent.replaceChildren(figure);
  } catch {
    if (renderToken !== clueRenderToken) return;
    clueContent.innerHTML = `<div class="extra-clue">${country.food[0]}<small>Photo unavailable. Connect to the internet to load it.</small></div>`;
  }
}

function showClue() {
  const renderToken = ++clueRenderToken;
  const clueNumber = Math.min(guesses + 1, clueOrder.length);
  const kind = clueOrder[clueNumber - 1];
  clueCount.textContent = `${String(clueNumber).padStart(2, '0')} / 06`;
  clueContent.innerHTML = '';
  clueCaption.textContent = '';

  if (kind === 'food') {
    renderFoodClue(renderToken);
  } else if (kind === 'map') {
    renderMapClue();
  } else if (kind === 'city') {
    clueHeading.textContent = 'A city clue';
    clueContent.innerHTML = `<div class="extra-clue">${country.city}</div>`;
    clueCaption.textContent = 'The country’s capital city';
  } else if (kind === 'writing') {
    clueHeading.textContent = 'A writing clue';
    const [lang, words] = writingSamples[country.code];
    const [word, meaning] = words[Math.floor(Math.random() * words.length)];
    const direction = lang === 'ar' ? 'rtl' : 'auto';
    clueContent.innerHTML = `<div class="writing-clue"><strong lang="${lang}" dir="${direction}">${word}</strong><span>${meaning}</span></div>`;
    clueCaption.textContent = 'Word meaning in English';
  } else if (kind === 'landmark') {
    renderLandmarkClue(renderToken);
  } else {
    clueHeading.textContent = 'Here is the flag';
    clueContent.innerHTML = `<span class="flag" role="img" aria-label="Flag of ${country.name}">${country.flag}</span>`;
    clueCaption.textContent = 'The final clue';
  }
}

function endRound(won) {
  finished = true;
  input.disabled = true;
  guessButton.disabled = true;
  form.hidden = true;
  result.hidden = false;
  resultKicker.textContent = won ? 'NICE WORK' : 'ROUND OVER';
  resultTitle.textContent = won
    ? `You got it in ${guesses} ${guesses === 1 ? 'guess' : 'guesses'}!`
    : 'Try again!!!🥲';
  resultCopy.textContent = won
    ? `The answer was ${country.name}. Ready for another round?`
    : `The answer was ${country.name}. Want to try another country?`;
  if (won) showScoreCard(guesses);
  nextButton.focus();
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (finished) return;
  const guess = input.value.trim().toLocaleLowerCase();
  if (!guess) {
    feedback.textContent = 'Type a country name to make your guess.';
    feedback.classList.add('error');
    return;
  }

  guesses += 1;
  updateAttempts();
  if (guess === country.name.toLocaleLowerCase()) {
    endRound(true);
    return;
  }
  if (guesses >= 6) {
    endRound(false);
    return;
  }
  feedback.textContent = 'Not quite. Here is another clue.';
  feedback.classList.remove('error');
  showClue();
  input.value = '';
  input.focus();
});

nextButton.addEventListener('click', () => {
  round += 1;
  prepareRound(true);
});

async function startGame() {
  input.disabled = true;
  guessButton.disabled = true;
  clueHeading.textContent = 'Loading country outlines';
  clueContent.textContent = 'Please wait…';
  clueCaption.textContent = '';
  try {
    await loadOutlines();
    prepareRound();
  } catch (error) {
    clueHeading.textContent = 'Map data unavailable';
    clueContent.textContent = 'Connect to the internet and reload to load country outlines.';
    feedback.textContent = error.message;
  }
}

startGame();
