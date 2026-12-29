const guide = document.querySelector('.guide');
const tools = guide.querySelector('.guide-tools');
const toggle = tools.querySelector('.guide-toggle');
const input = tools.querySelector('input');
const nav = tools.querySelector('nav');
const summary = tools.querySelector('.guide-results');
const empty = guide.querySelector('.guide-empty');
const lightbox = guide.querySelector('dialog');
const enlarged = lightbox.querySelector('.guide-enlarged');
const lang = document.querySelector('.settings a[hreflang]');
const isThai = document.documentElement.lang === 'th';
const small = matchMedia('(max-width:1000px)');
const normalize = (text) => text.toLowerCase().normalize('NFKC').replace(/\s+/g, ' ').trim();
const topics = [...nav.querySelectorAll('a')].map((link) => {
  const el = document.getElementById(link.hash.slice(1));
  const labels = [...el.querySelectorAll('[data-label]')].map((s) => s.dataset.label);
  const terms = normalize([el.dataset.tags, el.textContent, ...labels].join(' '));
  return { el, link, terms };
});

function menu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  tools.classList.toggle('expanded', open);
}
toggle.addEventListener('click', () => menu(!tools.classList.contains('expanded')));
document.addEventListener('click', (event) => {
  if (!toggle.contains(event.target)) menu(false);
});
document.addEventListener('focusin', (event) => {
  if (!tools.contains(event.target)) menu(false);
});
tools.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && tools.classList.contains('expanded')) {
    event.preventDefault();
    menu(false);
    toggle.focus();
  }
});
small.addEventListener('change', () => menu(false));
let current;
function updateLocation() {
  const visible = topics.filter(({ el }) => !el.hidden);
  const mark = small.matches ? 108 : 54;
  let active = visible[0];
  for (const topic of visible) {
    if (topic.el.getBoundingClientRect().top <= mark) active = topic;
  }
  lang.hash = active && scrollY > 160 ? active.el.id : '';
  if (current === active) return;
  current?.link.removeAttribute('aria-current');
  current = active;
  current?.link.setAttribute('aria-current', 'location');
  if (current && !small.matches) {
    const box = current.link.getBoundingClientRect();
    const list = nav.getBoundingClientRect();
    if (box.bottom > list.bottom) nav.scrollTop += box.bottom - list.bottom;
    if (box.top < list.top) nav.scrollTop -= list.top - box.top;
  }
}
function filter(reset = true) {
  const q = normalize(input.value);
  const words = q.split(' ');
  let count = 0;
  for (const { el, link, terms } of topics) {
    const show = words.every((word) => terms.includes(word));
    el.hidden = link.hidden = !show;
    el.toggleAttribute('data-first', show && count === 0);
    if (show) count++;
  }
  tools.querySelector('[data-clear]').hidden = !input.value;
  toggle.disabled = !count;
  empty.hidden = count !== 0;
  summary.textContent = isThai ? 'พบ ' + count + ' หัวข้อ' : count + (count === 1 ? ' topic' : ' topics');
  menu(false);
  if (reset) {
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    const top = guide.querySelector('.guide-layout').getBoundingClientRect().top;
    if (top < 0) window.scrollBy({ top, behavior: 'instant' });
  }
  updateLocation();
}
input.addEventListener('input', () => filter());
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    input.blur();
    nav.querySelector('a:not([hidden])')?.click();
  }
});
guide.querySelectorAll('[data-clear]').forEach((clear) => clear.addEventListener('click', () => {
  input.value = '';
  filter();
  input.focus({ preventScroll: true });
}));
window.addEventListener('scroll', updateLocation, { passive: true });
window.addEventListener('resize', updateLocation);
window.addEventListener('hashchange', () => {
  const target = topics.find(({ link }) => link.hash === location.hash);
  if (target?.el.hidden) {
    input.value = '';
    filter(false);
    target.el.scrollIntoView();
  }
});

let selected;
function setCaption(root, text, step) {
  root.querySelector('.guide-controls strong').textContent = text;
  root.querySelector('.guide-controls small').textContent = step;
}
function move(gallery, delta) {
  const slides = Array.from(gallery.querySelectorAll('.guide-shot'));
  const index = (Number(gallery.dataset.index || 0) + delta + slides.length) % slides.length;
  const shot = slides[index];
  gallery.dataset.index = String(index);
  slides.forEach((a, i) => { a.hidden = i !== index; });
  const caption = shot.dataset.label;
  const step = (index + 1) + ' / ' + slides.length;
  setCaption(gallery, caption, step);
  if (gallery === selected) {
    const pictures = [...shot.querySelectorAll('picture')].map((el) => el.cloneNode(true));
    for (const picture of pictures) picture.querySelector('img').loading = 'eager';
    enlarged.setAttribute('aria-pressed', 'false');
    enlarged.classList.toggle('paired', pictures.length > 1);
    enlarged.replaceChildren(...pictures);
    enlarged.scrollTop = 0;
    lightbox.querySelector('.guide-modal-head strong').textContent = gallery.getAttribute('aria-label');
    setCaption(lightbox, caption, step);
  }
}
function wire(container, surface, getGallery) {
  const cycle = (by) => move(getGallery(), by);
  container.querySelector('[data-prev]').addEventListener('click', () => cycle(-1));
  container.querySelector('[data-next]').addEventListener('click', () => cycle(1));
  container.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    if (event.target.closest('.guide-shot')) {
      container.querySelector(event.key === 'ArrowLeft' ? '[data-prev]' : '[data-next]').focus({preventScroll:true});
    }
    cycle(event.key === 'ArrowLeft' ? -1 : 1);
  });
  let start;
  surface.addEventListener('touchstart', (e) => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, { passive: true });
  surface.addEventListener('touchend', (e) => {
    if (!start || e.touches.length || window.visualViewport?.scale > 1) return;
    const x = e.changedTouches[0].clientX - start.clientX;
    const y = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(x) > Math.max(48, Math.abs(y) * 1.6)) cycle(x < 0 ? 1 : -1);
    start = null;
  }, { passive: true });
}
for (const gallery of guide.querySelectorAll('.guide-gallery')) {
  move(gallery, 0);
  wire(gallery, gallery.querySelector('.guide-stage'), () => gallery);
  gallery.addEventListener('click', (event) => {
    if (!event.target.closest('.guide-shot,.guide-zoom') || event.metaKey || event.ctrlKey) return;
    if (!lightbox.showModal) return;
    event.preventDefault();
    selected = gallery;
    move(gallery, 0);
    lightbox.showModal();
  });
}
wire(lightbox, enlarged, () => selected);
function zoom() {
  enlarged.setAttribute('aria-pressed', String(enlarged.getAttribute('aria-pressed') !== 'true'));
}
enlarged.addEventListener('click', zoom);
enlarged.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    zoom();
  }
});
lightbox.querySelector('[data-dismiss]').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox && (event.clientX < lightbox.offsetLeft || event.clientX > lightbox.offsetLeft + lightbox.offsetWidth)) lightbox.close();
});
lightbox.addEventListener('close', () => {
  if (selected) selected.querySelector('.guide-shot:not([hidden])').focus({ preventScroll: true });
  enlarged.replaceChildren();
  selected = null;
});
guide.classList.add('enhanced');
filter(false);
window.addEventListener('pageshow', () => filter(false));
