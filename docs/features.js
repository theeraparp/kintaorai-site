import { media, svg, escapeText } from './feature-media.js?v=4';

const root = document.getElementById('kin-launch');
const lang = root.lang;
const t = (th, en) => (lang === 'th' ? th : en);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let playing = false,
  slide = -1,
  modalTopic = null,
  zoomed = false;
const $ = (q) => root.querySelector(q),
  $$ = (q) => [...root.querySelectorAll(q)];
const player = $('.kn-presentation'),
  poster = $('.kn-poster'),
  stage = $('.kn-stage'),
  menu = $('#kin-topics'),
  find = $('.kn-find input'),
  dialog = $('.kn-popup');
const label = (el, val) => el.setAttribute('aria-label', val);
const motion = () => (reduce.matches ? 'instant' : 'smooth');

// Use the same source as the static reading view, including translated captions.
const library = $('.kn-library');
const chapters = $$('.guide-chapter');
const normalize = (text) => text.normalize('NFKC').toLowerCase().replace(/\s+/gu, ' ').trim();
const captures = new Map();
const data = chapters.map((chapter, n) => {
  const keys = [];
  const terms = [chapter.dataset.name, chapter.dataset.tags, chapter.textContent];
  for (const el of chapter.querySelectorAll('[data-screen-key]')) {
    const k = el.dataset.screenKey;
    const img = el.querySelector('img');
    const name = img.alt;
    captures.set(k, {
      n,
      name,
      day: img.getAttribute('src'),
      dark: el.querySelector('source').getAttribute('srcset'),
      widget: +img.getAttribute('width') > +img.getAttribute('height'),
    });
    terms.push(name);
    keys.push(k);
  }
  return {
    id: chapter.id,
    name: chapter.dataset.name,
    title: chapter.querySelector('h2').textContent,
    cover: chapter.dataset.cover,
    terms: normalize(terms.join(' ')),
    keys,
  };
});
const available = (n) => data[n].keys;
const info = (k) => captures.get(k).name;
const meta = (k) => captures.get(k).n;
const widget = (k) => captures.get(k).widget;
const cover = (n) => data[n].cover;
const shot = (k) => captures.get(k)[document.documentElement.dataset.tone || 'day'];
const pic = (k) => '<img data-capture="' + k + '" alt="' + escapeText(info(k)) + '" src="' + shot(k) + '">';
const { shotButton, phone, crop } = media(t, lang, pic, info);
const view = $('.kn-view');
let focusReturn,
  film = null,
  chapterObserver,
  filmList = [],
  galIdx = 0;
const locale = $('.nav-locale');
// Keep at most the two adjacent screens decoded while the gallery is open.
let neighbors = [];
function prepareNeighbors() {
  if (!film || filmList.length < 2 || navigator.connection?.saveData) {
    neighbors = [];
    return;
  }
  const offsets = filmList.length === 2 ? [1] : [1, -1];
  neighbors = offsets.map((offset) => {
    const key = filmList[(galIdx + offset + filmList.length) % filmList.length];
    const src = shot(key);
    const existing = neighbors.find((img) => img.getAttribute('src') === src);
    if (existing) return existing;
    const img = new Image();
    img.fetchPriority = 'low';
    img.src = src;
    img.decode?.().catch(() => {});
    return img;
  });
}
const syncTone = () => {
  prepareNeighbors();
  for (const img of $$('img[data-capture]')) img.src = shot(img.dataset.capture);
};
new MutationObserver(syncTone).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['data-tone'],
});
const launchStory = [
  [
    1,
    'lookup',
    'อยากกินไก่',
    'แบบไหนดี',
    'ลองพิมพ์ “กะเพราไก่” แล้วเลือกเมนูที่กิน ค้นได้ทั้งภาษาไทยและอังกฤษแม้ออฟไลน์',
    'Chicken.',
    'Your way.',
    'Try “chicken pad” to find pad see ew or pad kra pao. Search in English or Thai, even offline.',
  ],
  [
    2,
    'read',
    'หันฉลากมา',
    'ที่เหลือแอปอ่านให้',
    'ถ้าบาร์โค้ดให้ข้อมูลไม่ครบ พลิกกล่องมาให้กล้องอ่านฉลาก แล้วตรวจตัวเลขก่อนจด',
    'Flip the pack.',
    'Read the facts.',
    'If a barcode leaves gaps, point the camera at the nutrition label. Check the numbers before saving.',
  ],
  [
    3,
    'pack',
    'ซื้อเต็มถุง',
    'จดเท่าที่กิน',
    'กินไป 45 กรัมจากถุง 50 กรัม เลื่อนมาที่ 0.9 แพ็ก แล้วดูยอดของที่กินจริง',
    'A whole bag.',
    'Almost.',
    'A 50 g bag with 5 g left? Slide to 0.9 packs to log the 45 g you ate.',
  ],
  [
    5,
    'transfer',
    'พรุ่งนี้มีนัด',
    'กันงบไว้ก่อน',
    'แบ่ง 20 บาทจากงบวันนี้ไปให้พรุ่งนี้ ดูยอดทั้งสองวันก่อนยืนยัน',
    'Dinner plans',
    'tomorrow?',
    'Move 20 THB from today to tomorrow. Check both balances before you confirm.',
  ],
  [
    7,
    'spending-month',
    'เดือนนี้',
    'จ่ายไปเท่าไหร่',
    'ดูค่าอาหารทั้งเดือนในปฏิทิน แตะวันที่เพื่อดูยอดของวันนั้น',
    'A month',
    'at a glance.',
    'Spot the days you spent more on food. Tap a date in the app for the exact amount.',
  ],
  [
    8,
    'sticker',
    'เล่ามื้อโปรด',
    'ในแบบของคุณ',
    'วางสติกเกอร์พื้นใสบนรูปโปรด เลือกได้ว่าจะโชว์ค่าอาหารไหม',
    'Your meals.',
    'Your story.',
    'Put a transparent sticker on a favorite photo. You decide whether to show what you spent.',
  ],
];
const deck = $('.kn-scene'),
  line = $('.kn-track'),
  toggle = $('[data-do=toggle]');
let run = 0,
  elapsed = 0,
  mark = 0,
  seen = true;
const STEP_MS = 5800;
function togglePlay(on) {
  playing = on && slide >= 0;
  toggle.innerHTML = svg(playing ? 'pause' : 'go');
  label(toggle, playing ? t('หยุดชั่วคราว', 'Pause') : t('เล่น', 'Play'));
  player.classList.toggle('paused', !playing);
  cancelAnimationFrame(run);
  mark = 0;
  if (playing) run = requestAnimationFrame(pulse);
}
function pulse(now) {
  if (!playing) return;
  if (seen && !document.hidden && !dialog.open && menu.hidden) {
    if (mark) elapsed += Math.min(1000, now - mark);
    if (elapsed >= STEP_MS) {
      if (slide === launchStory.length - 1) {
        finishShow();
        return;
      } else show(slide + 1, true);
      return;
    }
    line.style.setProperty('--amount', (100 * elapsed) / STEP_MS + '%');
  }
  mark = now;
  run = requestAnimationFrame(pulse);
}
if ('IntersectionObserver' in window) {
  const watchObserver = new IntersectionObserver(
    ([e]) => {
      seen = e.isIntersecting;
      mark = 0;
    },
    { threshold: 0 },
  );
  watchObserver.observe(stage);
}
function show(n, play) {
  if (n >= launchStory.length) {
    finishShow();
    return;
  }
  elapsed = 0;
  slide = (n + launchStory.length) % launchStory.length;
  poster.hidden = true;
  player.hidden = false;
  const frame = launchStory[slide],
    index = frame[0],
    k = frame[1],
    i = lang === 'th' ? 2 : 5;
  stage.dataset.focus = slide;
  stage.classList.remove('landing');
  line.style.setProperty('--amount', (100 * elapsed) / STEP_MS + '%');
  if (!line.childElementCount)
    line.innerHTML = launchStory
      .map((a, i) => '<button type="button" data-do="chapter" data-i="' + i + '"><span></span></button>')
      .join('');
  [...line.children].forEach((b, j) => {
    label(b, data[launchStory[j][0]].name);
    b.setAttribute('aria-pressed', String(j === slide));
  });
  // Start the next scene's image while the current one is on screen.
  if (play && launchStory[slide + 1]) {
    const img = new Image();
    img.src = shot(launchStory[slide + 1][1]);
  }
  deck.innerHTML =
    '<div class="kn-voice"><div class="kn-sub">' +
    data[index].name +
    '</div><h2 class="kn-tag"><span>' +
    frame[i] +
    '</span><em>' +
    frame[i + 1] +
    '</em></h2><p>' +
    frame[i + 2] +
    '</p><button data-do="topic" data-i="' +
    index +
    '" data-cover="' +
    k +
    '" type="button">' +
    t('ดูรายละเอียด', 'Take a closer look') +
    svg('right') +
    '</button></div><div class="kn-focus">' +
    phone(k, true) +
    (slide === 5 ? '' : crop(k)) +
    '</div>';
  label(player, data[index].name);
  label(
    $('[data-do=forward]'),
    slide === launchStory.length - 1 ? t('จบไฮไลต์', 'Finish highlights') : t('ถัดไป', 'Next'),
  );
  togglePlay(play);
}
function finishShow() {
  const restoreFocus = player.contains(document.activeElement);
  togglePlay(false);
  slide = -1;
  elapsed = 0;
  player.hidden = true;
  poster.hidden = false;
  delete stage.dataset.focus;
  deck.replaceChildren();
  stage.classList.add('landing');
  if (restoreFocus) $('.kn-watch').focus({ preventScroll: true });
}
function swipe(element, fn) {
  let touch = null;
  element.addEventListener(
    'touchstart',
    (e) => {
      touch = e.touches.length === 1 ? e.touches[0] : null;
    },
    { passive: true },
  );
  element.addEventListener(
    'touchend',
    (e) => {
      if (!touch || (window.visualViewport?.scale || 1) > 1) return;
      const x = e.changedTouches[0].clientX - touch.clientX,
        y = e.changedTouches[0].clientY - touch.clientY;
      if (Math.abs(x) > Math.max(45, Math.abs(y) * 1.5)) fn(x < 0 ? 1 : -1);
      touch = null;
    },
    { passive: true },
  );
}
swipe(player, (n) => {
  show(slide + n, false);
});

function revealCards() {
  if (chapterObserver) chapterObserver.disconnect();
  root.classList.remove('can-animate');
  if (!reduce.matches && typeof IntersectionObserver === 'function') {
    chapterObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in-view');
            chapterObserver.unobserve(e.target);
          }
        }),
      { threshold: 0.08, rootMargin: '0px 0px -3% 0px' },
    );
    for (const card of $$('.kn-piece,.kn-sequence h2')) {
      if (card.getBoundingClientRect().top < innerHeight * 0.99) card.classList.add('in-view');
      else chapterObserver.observe(card);
    }
    root.classList.add('can-animate');
  }
}
function screenAt(n, k) {
  const a = available(n);
  return Math.max(0, a.indexOf(k));
}
function getSheetTitle() {
  $('.kn-popup-top strong').textContent =
    modalTopic !== null ? data[modalTopic].name : t('หน้าจอแอป', 'App screens');
  label(dialog, $('.kn-popup-top strong').textContent);
}
function openSheet() {
  if (!dialog.open) {
    focusReturn = document.activeElement;
    if (slide >= 0) togglePlay(false);
    dialog.showModal();
  }
  getSheetTitle();
  view.scrollTop = 0;
}

function demoLink(n) {
  return chapters[n].querySelector('.guide-more')?.outerHTML || '';
}
function topic(n, coverKey) {
  const v = data[n];
  modalTopic = n;
  zoomed = false;
  dialog.classList.remove('pictures');
  filmList = available(n);
  galIdx = screenAt(n, coverKey || cover(n));
  view.innerHTML =
    '<article class="kn-reader"><div class="kn-preview"></div><div class="kn-text"><h2>' +
    escapeText(v.title) +
    '</h2><div class="kn-doc">' +
    chapters[n].querySelector('.guide-copy').innerHTML +
    '</div>' +
    demoLink(n) +
    '<button class="kn-open-next" data-do="topic" data-i="' +
    ((n + 1) % data.length) +
    '" type="button">' +
    data[(n + 1) % data.length].name +
    svg('more') +
    '</button></div></article>';
  film = $('.kn-preview');
  setFilm();
  openSheet();
  if (location.hash !== '#' + v.id) history.replaceState(history.state, '', '#' + v.id);
  if (!dialog.contains(document.activeElement)) $('.kn-popup-top button').focus({ preventScroll: true });
}
function openImage(k) {
  const n = meta(k);
  if (!dialog.open) modalTopic = null;

  filmList = available(n);
  galIdx = screenAt(n, k);
  zoomed = true;
  dialog.classList.add('pictures');
  view.innerHTML = '<div class="kn-cinema"></div>';
  film = $('.kn-cinema');
  setFilm();
  openSheet();
  $('.kn-popup-top strong').textContent = data[n].name;
}
function setFilm(delta = 0) {
  galIdx = (galIdx + delta + filmList.length) % filmList.length;
  const k = filmList[galIdx];
  const control = (to, icon, caption) =>
    '<button type="button" data-do="' + to + '" aria-label="' + caption + '">' + svg(icon) + '</button>';
  const image = zoomed
    ? '<button class="kn-actual" data-do="enlarge" type="button" aria-pressed="false" aria-label="' +
      t('ขยายภาพ', 'Magnify image') +
      '">' +
      pic(k, true) +
      '</button>'
    : widget(k)
      ? '<button class="kn-widget"' + shotButton(k) + '>' + pic(k, true) + '</button>'
      : phone(k, true);
  const single = filmList.length === 1;
  film.innerHTML =
    '<div class="kn-print">' +
    image +
    '</div><div class="kn-pager">' +
    (single ? '' : control('prev', 'left', t('ภาพก่อนหน้า', 'Previous screen'))) +
    '<div aria-live="polite">' +
    escapeText(info(k)) +
    (single ? '' : '<small>' + (galIdx + 1) + ' / ' + filmList.length + '</small>') +
    '</div>' +
    (single ? '' : control('next', 'right', t('ภาพต่อไป', 'Next screen'))) +
    '</div>';
  prepareNeighbors();
  if (zoomed && modalTopic !== null)
    film.insertAdjacentHTML(
      'beforeend',
      '<button type="button" data-do="backtopic" class="kn-return">' +
        svg('back') +
        t('กลับไปอ่าน', 'Back to feature') +
        '</button>',
    );
  if (zoomed) $('.kn-popup-top strong').textContent = data[meta(k)].name;
  if (delta !== 0)
    film.querySelector('[data-do=' + (delta > 0 ? 'next' : 'prev') + ']')?.focus({ preventScroll: true });
}
function endSheet() {
  if (modalTopic !== null && location.hash === '#' + data[modalTopic].id)
    history.replaceState(history.state, '', location.pathname + location.search);
  dialog.close();
  modalTopic = null;
  zoomed = false;
  film = null;
  neighbors = [];
  view.replaceChildren();
  if (focusReturn?.isConnected) focusReturn.focus({ preventScroll: true });
}
function closeMenu() {
  if (menu.hidden) return;
  menu.hidden = true;
  $('.nav-index').setAttribute('aria-expanded', 'false');
  find.value = '';
  filterMenu();
}
function filterMenu() {
  const word = normalize(find.value);
  let visible = 0;
  $$('.kn-links a').forEach((b, i) => {
    const c = data[i];
    b.hidden = !c.terms.includes(word);
    if (!b.hidden) visible++;
  });
  $('.not-found').hidden = !!visible;
}
function openMenu() {
  menu.scrollTop = 0;
  menu.hidden = false;
  $('.nav-index').setAttribute('aria-expanded', 'true');
  if (slide >= 0) togglePlay(false);
  if (!matchMedia('(pointer:coarse)').matches) find.focus({ preventScroll: true });
}
find.addEventListener('input', filterMenu);
find.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    e.stopPropagation();
    const b = $('.kn-links a:not([hidden])');
    if (b) b.click();
  }
});
swipe(view, (dir) => {
  if (!$('.kn-enlarged') && filmList.length > 1) setFilm(dir);
});

function launch(n) {
  $('.kn-runway').style.translate = '';
  $('.kn-silk').style.translate = '';
  show(n, !reduce.matches);
  window.scrollTo({ top: 0, behavior: motion() });
  toggle.focus({ preventScroll: true });
}
function doAction(b) {
  const action = b.dataset.do,
    i = Number(b.dataset.i),
    key = b.dataset.key;
  const inMenu = menu.contains(b);
  if (!menu.hidden && action !== 'index') closeMenu();
  switch (action) {
    case 'watch':
      launch(0);
      break;
    case 'index':
      menu.hidden ? openMenu() : closeMenu();
      break;
    case 'end':
      finishShow();
      break;
    case 'forward':
      if (slide + 1 >= launchStory.length) finishShow();
      else show(slide + 1, playing);
      break;
    case 'toggle':
      togglePlay(!playing);
      break;
    case 'chapter':
      show(i, false);
      break;
    case 'shot':
      openImage(key);
      break;
    case 'topic':
      if (inMenu) $('.nav-index').focus({ preventScroll: true });
      topic(i, b.dataset.cover);
      break;
    case 'close':
      endSheet();
      break;
    case 'prev':
      setFilm(-1);
      break;
    case 'next':
      setFilm(1);
      break;
    case 'enlarge': {
      const z = b.classList.toggle('kn-enlarged');
      b.scrollTop = 0;
      b.scrollLeft = 0;
      b.setAttribute('aria-pressed', String(z));
      label(b, z ? t('ย่อภาพ', 'Zoom out') : t('ขยายภาพ', 'Zoom in'));
      break;
    }
    case 'backtopic':
      topic(modalTopic, filmList[galIdx]);
      break;
  }
}
root.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-do]');
  if (btn) {
    if (btn.tagName === 'A' && (e.metaKey || e.shiftKey || e.ctrlKey || e.altKey)) return;
    e.preventDefault();
    doAction(btn);
  } else if (!menu.contains(e.target)) closeMenu();
});
dialog.addEventListener('cancel', (e) => {
  e.preventDefault();
  if (zoomed && modalTopic !== null) topic(modalTopic, filmList[galIdx]);
  else endSheet();
});
dialog.addEventListener('click', (e) => {
  if (e.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) endSheet();
});
root.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !dialog.open) {
    if (!menu.hidden) {
      closeMenu();
      $('.nav-index').focus();
    } else if (slide >= 0) finishShow();
  }
  if (e.target.matches('input')) return;
  const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  if (!menu.hidden) return;
  if (dir && dialog.open) {
    if (!$('.kn-enlarged')) {
      e.preventDefault();
      setFilm(dir);
    }
  } else if (dir && slide >= 0 && seen) {
    e.preventDefault();
    show((slide + dir) % launchStory.length, false);
  }
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.kn-bar')) closeMenu();
});
document.addEventListener('focusin', (e) => {
  if (!e.target.closest('.kn-bar')) closeMenu();
});
function fromHash() {
  const n = data.findIndex((d) => location.hash === '#' + d.id);
  if (n >= 0) {
    const card = $('[data-item="' + n + '"]');
    card.scrollIntoView({ block: 'center', behavior: 'instant' });
    card.querySelector('.kn-read').focus({ preventScroll: true });
    topic(n);
  } else if (dialog.open) endSheet();
}
window.addEventListener('hashchange', fromHash);
// Preserve the segment and position when following the language link.
locale.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const target = new URL(locale.href);
  target.hash = '';
  target.search = '';
  if (slide >= 0 && seen) target.searchParams.set('highlight', slide + 1);
  else if (location.hash && data.some((d) => location.hash === '#' + d.id)) target.hash = location.hash;
  else {
    const focus = $$('#kw-start, .kn-piece').find(
      (el) =>
        el.getBoundingClientRect().bottom > innerHeight * 0.4 &&
        el.getBoundingClientRect().top < innerHeight * 0.6,
    );
    if (focus) target.hash = focus.id;
  }
  locale.href = target.href;
});
// Read one position per frame, and only while the hero is visible.
let waiting = false;
const position = () => {
  waiting = false;
  if (reduce.matches || slide >= 0) {
    $('.kn-runway').style.translate = '';
    $('.kn-silk').style.translate = '';
    return;
  }
  if (!seen && window.scrollY > stage.offsetHeight) return;
  const distance = Math.max(0, Math.min(1, -stage.getBoundingClientRect().top / stage.offsetHeight));
  $('.kn-runway').style.translate = '0 ' + -10 * distance + '%';
  $('.kn-silk').style.translate = '0 ' + 8 * distance + '%';
};
window.addEventListener(
  'scroll',
  () => {
    if (!waiting) {
      requestAnimationFrame(position);
      waiting = true;
    }
  },
  { passive: true },
);
reduce.addEventListener('change', () => {
  togglePlay(false);
  position();
  revealCards();
});
library.hidden = true;
root.classList.add('enhanced');
revealCards();
const start = Number(new URLSearchParams(location.search).get('highlight'));
if (Number.isInteger(start) && start > 0 && start <= launchStory.length) {
  show(start - 1, false);
  const u = new URL(location.href);
  u.searchParams.delete('highlight');
  history.replaceState(history.state, '', u);
} else fromHash();
