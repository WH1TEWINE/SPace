'use strict';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;

const wm = (name, w = 900) =>
  'https://commons.wikimedia.org/wiki/Special:FilePath/' +
  encodeURIComponent(name.replace(/ /g, '_')) + '?width=' + w;

function setImg(img, name, w, holder) {
  holder.classList.remove('fail');
  img.onerror = () => holder.classList.add('fail');
  img.src = wm(name, w);
}

const planets = [
  { name: 'Меркурий', type: 'Каменная планета', file: 'Mercury in true color.jpg', color: '#a39d95', size: 3.5,
    desc: 'Самая близкая к Солнцу и самая маленькая планета системы. Атмосферы почти нет, поэтому перепады температур огромные.',
    facts: { 'Диаметр': '4 879 км', 'Год': '88 суток', 'Спутники': '0', 'Температура': '−180…+430 °C' } },
  { name: 'Венера', type: 'Каменная планета', file: 'Venus-real color.jpg', color: '#e3b66b', size: 8.7,
    desc: 'Самая горячая планета: плотная атмосфера из углекислого газа создаёт мощный парниковый эффект.',
    facts: { 'Диаметр': '12 104 км', 'Год': '225 суток', 'Спутники': '0', 'Температура': '+465 °C' } },
  { name: 'Земля', type: 'Каменная планета', file: 'The Earth seen from Apollo 17 with transparent background.png', color: '#2f6fc0', size: 9.1,
    desc: 'Наш дом и единственная известная планета, где есть жизнь. Около 70% поверхности покрыто водой.',
    facts: { 'Диаметр': '12 742 км', 'Год': '365,25 суток', 'Спутники': '1', 'Средняя t': '+15 °C' } },
  { name: 'Марс', type: 'Каменная планета', file: 'OSIRIS Mars true color.jpg', color: '#d2623a', size: 4.8,
    desc: 'Красная планета с ледяными шапками и самым высоким вулканом Солнечной системы — горой Олимп.',
    facts: { 'Диаметр': '6 779 км', 'Год': '687 суток', 'Спутники': '2', 'Средняя t': '−63 °C' } },
  { name: 'Юпитер', type: 'Газовый гигант', file: 'Jupiter and its shrunken Great Red Spot.jpg', color: '#c98f5e', size: 100,
    desc: 'Крупнейшая планета. Знаменитое Большое красное пятно — это шторм, который бушует сотни лет.',
    facts: { 'Диаметр': '139 820 км', 'Год': '11,9 лет', 'Спутники': '95+', 'Температура': '−110 °C' } },
  { name: 'Сатурн', type: 'Газовый гигант', file: 'Saturn during Equinox.jpg', color: '#e4c98a', size: 83.3, zoom: 1.6,
    desc: 'Знаменит кольцами из льда и камней. Плотность планеты меньше плотности воды.',
    facts: { 'Диаметр': '116 460 км', 'Год': '29,5 лет', 'Спутники': '140+', 'Температура': '−140 °C' } },
  { name: 'Уран', type: 'Ледяной гигант', file: 'Uranus true colour.jpg', color: '#7fd3d9', size: 36.3,
    desc: 'Вращается «лёжа на боку»: ось наклонена почти на 98 градусов.',
    facts: { 'Диаметр': '50 724 км', 'Год': '84 года', 'Спутники': '28', 'Температура': '−195 °C' } },
  { name: 'Нептун', type: 'Ледяной гигант', file: 'Neptune Full.jpg', color: '#3f5fd0', size: 35.2,
    desc: 'Самая далёкая планета. Здесь дуют самые сильные ветры в системе — свыше 2000 км/ч.',
    facts: { 'Диаметр': '49 244 км', 'Год': '165 лет', 'Спутники': '16', 'Температура': '−200 °C' } }
];

const facts = [
  { icon: '🪐', title: 'Сутки на Венере длиннее года',
    text: 'Венера делает оборот вокруг оси примерно за 243 земных суток, а вокруг Солнца — за 225. Получается, что день там длиннее года.' },
  { icon: '☀️', title: 'Сколько света от Солнца до Земли?',
    text: 'Около 8 минут 20 секунд. Мы всегда видим Солнце таким, каким оно было чуть более 8 минут назад.' },
  { icon: '🔇', title: 'Слышен ли звук в космосе?',
    text: 'Нет. Звуку нужна среда — воздух, вода или твёрдое тело. В вакууме передавать его нечему.' },
  { icon: '🌪️', title: 'Какой ветер на Нептуне?',
    text: 'Скорость ветра там превышает 2000 км/ч. Это быстрее скорости звука в земном воздухе.' },
  { icon: '⭐', title: 'Сколько весит ложка нейтронной звезды?',
    text: 'Чайная ложка её вещества весила бы порядка миллиарда тонн.' },
  { icon: '⛰️', title: 'Какая гора самая высокая?',
    text: 'Олимп на Марсе: около 22 км в высоту, почти в 2,5 раза выше Эвереста.' },
  { icon: '🛰️', title: 'Как быстро летит МКС?',
    text: 'Около 28 000 км/ч. Станция облетает Землю примерно за 90 минут, то есть около 16 раз в сутки.' },
  { icon: '🚀', title: 'Кто улетел дальше всех?',
    text: 'Зонд «Вояджер-1», запущенный в 1977 году. Он находится более чем в 24 млрд км от Земли.' }
];

const gallery = [
  { file: 'Pillars of creation 2014 HST WFC3-UVIS full-res denoised.jpg', title: 'Столпы Творения', sub: 'Туманность Орёл, телескоп «Хаббл»', wide: true },
  { file: 'Full Moon Luc Viatour.jpg', title: 'Полная Луна', sub: 'Снимок с Земли' },
  { file: 'Antennae galaxies xl.jpg', title: 'Галактики Антенны', sub: 'Две сталкивающиеся галактики' },
  { file: 'Saturn, its rings, and a few of its moons.jpg', title: 'Сатурн и его кольца', sub: 'Зонд «Кассини»', wide: true },
  { file: "Jupiter's Great Red Spot and Ganymede's shadow.jpg", title: 'Большое красное пятно', sub: 'Тень Ганимеда на Юпитере, «Хаббл»' },
  { file: 'Dione and Saturn.jpg', title: 'Диона и Сатурн', sub: 'Зонд «Кассини»' }
];

const API = 'https://commons.wikimedia.org/w/api.php';

// Узнаём прямые адреса картинок (через API, он разрешает чтение пикселей)
async function resolveThumbs(files, width) {
  const url = API + '?action=query&format=json&origin=*&prop=imageinfo&iiprop=url&iiurlwidth=' + width +
    '&titles=' + encodeURIComponent(files.map(f => 'File:' + f).join('|'));
  const data = await (await fetch(url)).json();
  const out = {};
  Object.values(data.query.pages).forEach(page => {
    if (!page.imageinfo) return;
    out[page.title.replace(/^File:/, '')] = page.imageinfo[0].thumburl || page.imageinfo[0].url;
  });
  return out;
}

function removeBackground(imgData) {
  const { width: w, height: h, data } = imgData;
  let r = 0, g = 0, b = 0, n = 0;
  [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]].forEach(([x, y]) => {
    const i = (y * w + x) * 4;
    if (data[i + 3] > 128) { r += data[i]; g += data[i + 1]; b += data[i + 2]; n++; }
  });
  if (!n) return; // фон уже прозрачный
  r /= n; g /= n; b /= n;

  const TOL = 22;
  const dist = i => Math.max(Math.abs(data[i] - r), Math.abs(data[i + 1] - g), Math.abs(data[i + 2] - b));
  const isBg = i => data[i + 3] < 16 || dist(i) < TOL;
  const seen = new Uint8Array(w * h);
  const stack = [];
  const push = (x, y) => {
    const p = y * w + x;
    if (!seen[p] && isBg(p * 4)) { seen[p] = 1; stack.push(p); }
  };

  for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
  for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
  while (stack.length) {
    const p = stack.pop();
    const x = p % w, y = (p / w) | 0;
    data[p * 4 + 3] = 0;
    if (x > 0) push(x - 1, y);
    if (x < w - 1) push(x + 1, y);
    if (y > 0) push(x, y - 1);
    if (y < h - 1) push(x, y + 1);
  }

  // мягкий край, чтобы не было «зубчиков»
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      if (seen[p]) continue;
      if (seen[p - 1] || seen[p + 1] || seen[p - w] || seen[p + w]) {
        const a = Math.min(1, Math.max(0, (dist(p * 4) - 8) / (TOL * 1.6)));
        data[p * 4 + 3] = Math.round(255 * a);
      }
    }
  }
}

function cropToContent(canvas) {
  const ctx2 = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  const d = ctx2.getImageData(0, 0, w, h).data;
  const rows = new Uint32Array(h), cols = new Uint32Array(w);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (d[(y * w + x) * 4 + 3] > 40) { rows[y]++; cols[x]++; }
    }
  }
  const minR = Math.max(3, w * 0.02), minC = Math.max(3, h * 0.02);
  let top = 0, bottom = h - 1, left = 0, right = w - 1;
  while (top < h && rows[top] < minR) top++;
  while (bottom > top && rows[bottom] < minR) bottom--;
  while (left < w && cols[left] < minC) left++;
  while (right > left && cols[right] < minC) right--;
  const cw = right - left + 1, ch = bottom - top + 1;
  if (cw < 20 || ch < 20) return canvas;
  const out = document.createElement('canvas');
  out.width = cw; out.height = ch;
  out.getContext('2d').drawImage(canvas, left, top, cw, ch, 0, 0, cw, ch);
  return out;
}

function cutout(src) {
  return new Promise((resolve, reject) => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => {
      try {
        const c = document.createElement('canvas');
        c.width = im.naturalWidth;
        c.height = im.naturalHeight;
        const x = c.getContext('2d', { willReadFrequently: true });
        x.drawImage(im, 0, 0);
        const data = x.getImageData(0, 0, c.width, c.height);
        removeBackground(data);
        x.putImageData(data, 0, 0);
        cropToContent(c).toBlob(blob => resolve(URL.createObjectURL(blob)), 'image/png');
      } catch (e) { reject(e); }
    };
    im.onerror = reject;
    im.src = src;
  });
}

const cutouts = {};
const ready = (async () => {
  let urls = {};
  try { urls = await resolveThumbs(planets.map(p => p.file), 900); } catch (e) { /* ничего */ }
  await Promise.all(planets.map(async p => {
    const src = urls[p.file];
    try {
      if (!src) throw new Error('нет адреса');
      cutouts[p.file] = { src: await cutout(src), blend: false };
    } catch (e) {
      cutouts[p.file] = { src: src || wm(p.file, 900), blend: true };
    }
  }));
})();

function applyCutout(p, img, holder) {
  const c = cutouts[p.file];
  holder.classList.remove('fail');
  holder.classList.toggle('blend', c.blend);
  img.onerror = () => holder.classList.add('fail');
  img.src = c.src;
}

const header = document.getElementById('header');
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const progress = document.getElementById('progress');

document.getElementById('year').textContent = new Date().getFullYear();

const heroEarth = document.getElementById('heroEarth');
ready.then(() => applyCutout(planets[2], heroEarth, heroEarth.parentElement));

burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
  burger.textContent = open ? '✕' : '☰';
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded', false);
  burger.textContent = '☰';
}));

function onScroll() {
  header.classList.toggle('scrolled', scrollY > 40);
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

document.getElementById('startBtn').addEventListener('click', () => {
  document.getElementById('planets').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
});

(function splitTitle() {
  const h1 = document.querySelector('.hero h1');
  let n = 0;
  (function walk(node) {
    [...node.childNodes].forEach(child => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const word = document.createElement('span');
          word.className = 'word';
          [...part].forEach(ch => {
            const s = document.createElement('span');
            s.className = 'char';
            s.textContent = ch;
            s.style.animationDelay = (0.15 + n++ * 0.05) + 's';
            word.appendChild(s);
          });
          frag.appendChild(word);
        });
        node.replaceChild(frag, child);
      } else if (child.nodeType === 1) {
        walk(child);
      }
    });
  })(h1);
})();

const stage = document.getElementById('stage');
const planetEl = document.getElementById('planet');
const planetImg = document.getElementById('planetImg');
const infoIn = document.getElementById('infoIn');
const picker = document.getElementById('picker');
let current = 2; // начинаем с Земли
let switchTimer;

const picks = planets.map((p, i) => {
  const btn = document.createElement('button');
  btn.className = 'pick';
  btn.setAttribute('role', 'tab');
  btn.innerHTML = `<span class="thumb"><img alt=""></span><span>${p.name}</span>`;
  const thumb = btn.querySelector('.thumb');
  thumb.style.setProperty('--c', p.color);
  ready.then(() => applyCutout(p, thumb.querySelector('img'), thumb));
  btn.addEventListener('click', () => show(i));
  picker.appendChild(btn);
  return btn;
});

function render(p) {
  planetEl.style.setProperty('--c', p.color);
  planetEl.style.setProperty('--z', p.zoom || 1);
  planetImg.alt = p.name;
  // картинка ставится, когда фон вырезан
  ready.then(() => { if (planets[current] === p) applyCutout(p, planetImg, planetEl); });

  document.getElementById('pCount').textContent =
    String(current + 1).padStart(2, '0') + ' / ' + String(planets.length).padStart(2, '0');
  document.getElementById('pName').textContent = p.name;
  document.getElementById('pType').textContent = p.type;
  document.getElementById('pDesc').textContent = p.desc;
  document.getElementById('pBar').style.width = Math.max(p.size, 3) + '%';
  document.getElementById('pFacts').innerHTML = Object.entries(p.facts)
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
}

function show(i, instant = false) {
  current = (i + planets.length) % planets.length;
  picks.forEach((b, k) => {
    b.classList.toggle('active', k === current);
    b.setAttribute('aria-selected', k === current);
  });
  clearTimeout(switchTimer);
  if (instant || reduce) { render(planets[current]); return; }
  stage.classList.add('switching');
  infoIn.classList.add('swap');
  switchTimer = setTimeout(() => {
    render(planets[current]);
    stage.classList.remove('switching');
    infoIn.classList.remove('swap');
  }, 380);
}

document.getElementById('prev').addEventListener('click', () => show(current - 1));
document.getElementById('next').addEventListener('click', () => show(current + 1));
show(current, true);

let planetsVisible = false;
new IntersectionObserver(e => { planetsVisible = e[0].isIntersecting; }, { threshold: 0.3 })
  .observe(document.getElementById('planets'));
document.addEventListener('keydown', e => {
  if (!planetsVisible || document.activeElement.matches('input, textarea')) return;
  if (e.key === 'ArrowRight') show(current + 1);
  if (e.key === 'ArrowLeft') show(current - 1);
});

let touchX = 0;
stage.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
stage.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
}, { passive: true });

if (finePointer && !reduce) {
  stage.addEventListener('mousemove', e => {
    const r = stage.getBoundingClientRect();
    stage.style.setProperty('--tx', ((e.clientX - r.left) / r.width - 0.5) * -26 + 'px');
    stage.style.setProperty('--ty', ((e.clientY - r.top) / r.height - 0.5) * -26 + 'px');
  });
  stage.addEventListener('mouseleave', () => {
    stage.style.setProperty('--tx', '0px');
    stage.style.setProperty('--ty', '0px');
  });
}

const factList = document.getElementById('factList');
facts.forEach((f, i) => {
  const card = document.createElement('button');
  card.className = 'fact reveal';
  card.style.transitionDelay = (i % 4) * 0.08 + 's';
  card.setAttribute('aria-pressed', 'false');
  card.innerHTML = `
    <span class="fact__in">
      <span class="fact__face fact__front">
        <span class="fact__icon">${f.icon}</span>
        <span class="fact__title">${f.title}</span>
        <span class="fact__hint">Нажми, чтобы узнать →</span>
      </span>
      <span class="fact__face fact__back">${f.text}</span>
    </span>`;
  card.addEventListener('click', () => {
    const on = card.classList.toggle('flipped');
    card.setAttribute('aria-pressed', on);
  });
  factList.appendChild(card);
});

const grid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCap = document.getElementById('lbCap');

function openShot(g) {
  lbImg.src = wm(g.file, 1600);
  lbImg.alt = g.title;
  lbCap.textContent = g.title + ' — ' + g.sub;
  lightbox.showModal();
}

gallery.forEach((g, i) => {
  const fig = document.createElement('figure');
  fig.className = 'shot reveal' + (g.wide ? ' wide' : '');
  fig.style.transitionDelay = (i % 3) * 0.1 + 's';
  fig.tabIndex = 0;
  fig.setAttribute('role', 'button');
  fig.setAttribute('aria-label', 'Открыть: ' + g.title);
  fig.innerHTML = `<img alt="${g.title}" loading="lazy"><figcaption><b>${g.title}</b><span>${g.sub}</span></figcaption>`;
  setImg(fig.querySelector('img'), g.file, 900, fig);
  fig.addEventListener('click', () => openShot(g));
  fig.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openShot(g); }
  });
  grid.appendChild(fig);
});

document.getElementById('lbClose').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const form = document.getElementById('form');
const msg = document.getElementById('formMsg');
form.addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const text = document.getElementById('message').value.trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = 'Проверьте адрес почты';
    msg.className = 'form__msg error';
    return;
  }
  if (text.length < 3) {
    msg.textContent = 'Напишите хотя бы пару слов';
    msg.className = 'form__msg error';
    return;
  }
  msg.textContent = 'Спасибо! Сообщение отправлено.';
  msg.className = 'form__msg ok';
  form.reset();
});

if (finePointer && !reduce) {
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      btn.style.transform =
        `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
}

const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let W, H, DPR, stars = [], shooters = [];
const mouse = { x: 0, y: 0, sx: 0, sy: 0, px: -999, py: -999 };

const TINTS = ['255,255,255', '255,255,255', '255,255,255', '190,230,255', '255,226,190'];

const LAYERS = [
  { density: 1 / 5200,  r: [0.5, 1.0], depth: 0.25, speed: 0.012 },
  { density: 1 / 9000,  r: [0.9, 1.5], depth: 0.6,  speed: 0.03 },
  { density: 1 / 22000, r: [1.4, 2.2], depth: 1,    speed: 0.06 }
];

function buildStars() {
  DPR = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth;
  H = innerHeight;
  canvas.width = W * DPR;
  canvas.height = H * DPR;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  stars = [];
  LAYERS.forEach(L => {
    const count = Math.round(W * H * L.density);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: L.r[0] + Math.random() * (L.r[1] - L.r[0]),
        depth: L.depth,
        speed: L.speed * (0.6 + Math.random() * 0.8),
        tint: TINTS[(Math.random() * TINTS.length) | 0],
        phase: Math.random() * Math.PI * 2,
        tw: 0.0006 + Math.random() * 0.0018
      });
    }
  });
}

const wrap = (v, max) => ((v % max) + max) % max;

function frame(t) {
  mouse.sx += (mouse.x - mouse.sx) * 0.05;
  mouse.sy += (mouse.y - mouse.sy) * 0.05;
  ctx.clearRect(0, 0, W, H);

  for (const s of stars) {
    let x = wrap(s.x - mouse.sx * s.depth * 36, W);
    let y = wrap(s.y - scrollY * s.depth * 0.18 - (reduce ? 0 : t * s.speed), H);

    const dx = x - mouse.px, dy = y - mouse.py;
    const d2 = dx * dx + dy * dy;
    if (d2 < 14400 && d2 > 1) {
      const d = Math.sqrt(d2), f = 1 - d / 120;
      x += (dx / d) * f * 22;
      y += (dy / d) * f * 22;
    }

    const a = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * s.tw + s.phase));
    ctx.fillStyle = `rgba(${s.tint},${a})`;
    ctx.beginPath();
    ctx.arc(x, y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  if (!reduce && Math.random() < 0.0025) {
    const ang = (20 + Math.random() * 25) * Math.PI / 180;
    const sp = 9 + Math.random() * 5;
    shooters.push({ x: Math.random() * W * 0.7, y: Math.random() * H * 0.45, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, trail: [], life: 0 });
  }
  shooters = shooters.filter(s => s.life < 80 && s.x < W + 60 && s.y < H + 60);
  for (const s of shooters) {
    s.trail.unshift({ x: s.x, y: s.y });
    if (s.trail.length > 22) s.trail.pop();
    s.trail.forEach((p, i) => {
      const k = 1 - i / 22;
      ctx.fillStyle = `rgba(255,240,210,${k})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 0.4 + 2.2 * k, 0, Math.PI * 2);
      ctx.fill();
    });
    s.x += s.vx;
    s.y += s.vy;
    s.life++;
  }

  if (!reduce) requestAnimationFrame(frame);
}

addEventListener('mousemove', e => {
  mouse.x = e.clientX / innerWidth - 0.5;
  mouse.y = e.clientY / innerHeight - 0.5;
  mouse.px = e.clientX;
  mouse.py = e.clientY;
});
document.addEventListener('mouseleave', () => { mouse.px = mouse.py = -999; });

addEventListener('resize', () => { buildStars(); if (reduce) frame(0); });
buildStars();
requestAnimationFrame(frame);