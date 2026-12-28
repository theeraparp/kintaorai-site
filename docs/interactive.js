import { createDemo } from './demo.js?tour=2';

const root = document.querySelector('.kw');
const get = (sel) => root.querySelector(sel);
const {
  s,
  icon,
  phone,
  balance,
  ticket,
  compactSum,
  receiptArt,
  planner,
  scanner,
  results,
  sampleQueries,
  query,
  portionLabels,
  portionNumbers,
  actionForPortion,
  qtyOf,
  setFood,
  choose,
  setQuantity,
  snapshot,
  restore,
  last,
} = createDemo(root.lang, root.dataset.base);
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const key = 'kintaorai-site:tour-v1';
let scanTimer;

function remember() {
  try {
    sessionStorage.setItem(key, JSON.stringify(snapshot()));
  } catch {}
}
function restoreTab() {
  let saved;
  try {
    saved = JSON.parse(sessionStorage.getItem(key));
  } catch {}
  if (!saved || JSON.stringify(snapshot()) === JSON.stringify(saved) || !restore(saved)) return;
  clearTimeout(scanTimer);
  get('#daily').innerHTML = balance();
  get('#dish-query').value = query();
  get('.planner').innerHTML = planner();
  get('.scanner').innerHTML = scanner();
  refreshResults();
  refreshOrder(false);
}
function focusKey(action) {
  get('[data-do="' + action + '"]:not(:disabled)')?.focus({ preventScroll: true });
}
function showTicket(kbd) {
  const compact = get('.quick-sum').offsetWidth > 0;
  get(compact ? '#kw-ticket' : '#kw-lunch').scrollIntoView();
  if (kbd) focusKey(compact && s.order.length ? 'clear' : 'food-0');
}
function refreshRecap() {
  get('#sample-recap').innerHTML = receiptArt();
  root
    .querySelectorAll('.switcher button')
    .forEach((b, i) => b.setAttribute('aria-pressed', String(s.share === i)));
}
function refreshOrder(animate = true) {
  const receipt = document.createElement('template');
  receipt.innerHTML = ticket();
  const items = get('.ticket .items');
  if (animate) {
    for (const row of receipt.content.querySelectorAll('.item')) {
      const action = row.querySelector('.cut-item').dataset.do;
      const old = items.querySelector('[data-do="' + action + '"]')?.closest('.item');
      if (old?.textContent !== row.textContent) row.classList.add('added');
    }
  }
  // Keep the live region and the clear button mounted while the totals change.
  for (const name of ['.items', '.total']) {
    get('.ticket ' + name).replaceChildren(...receipt.content.querySelector(name).childNodes);
  }
  get('.ticket .clear').disabled = !s.order.length;
  get('.quick-sum').innerHTML = compactSum();
  get('.preview-content').innerHTML = phone();
  refreshRecap();
  get('.portion-action').innerHTML = actionForPortion();
  root.querySelectorAll('.menu button').forEach((b, i) => {
    const active = !!qtyOf(i);
    if (b.getAttribute('aria-pressed') === String(active)) return;
    b.setAttribute('aria-pressed', String(active));
    b.querySelector('.add').innerHTML = icon(active ? 'check' : 'plus');
  });
  if (s.scan === 0 && get('.scan-success')) get('.scanner').innerHTML = scanner();
  if (animate) {
    pulse(get('.total .money'));
    pulse(get('.quick-sum .ic'));
    if (items.querySelector('.added')) get('.clerk').replay?.();
  }
}
function pulse(el) {
  if (!el || still()) return;
  el.getAnimations?.().forEach((a) => a.cancel());
  el.animate?.([{ scale: '1' }, { scale: '1.07', offset: 0.35 }, { scale: '1' }], {
    duration: 260,
    easing: 'cubic-bezier(.28,.04,.22,1)',
  });
}
function refreshResults(enter = false) {
  get('.results').innerHTML = results();
  get('.results').classList.toggle('show-matches', enter);
  root
    .querySelectorAll('.examples button')
    .forEach((b, i) => b.setAttribute('aria-pressed', String(sampleQueries()[i] === query())));
}
function progress(n, kbd) {
  clearTimeout(scanTimer);
  s.scan = n;
  if (n === 5) {
    setFood(last, 1);
    refreshOrder();
  }
  get('.scanner').innerHTML = scanner();
  if (kbd) focusKey(n === 2 ? 'again' : 'progress');
  if (n === 2)
    scanTimer = setTimeout(
      () => {
        // Let a keyboard visitor move away from the scanner without stealing focus.
        if (s.scan === 2) progress(3, kbd && get('.scanner').contains(document.activeElement));
      },
      still() ? 80 : 1350,
    );
  remember();
}

restoreTab();
window.addEventListener('pageshow', (e) => {
  if (e.persisted) restoreTab();
});
root.addEventListener('focusin', (e) => {
  if (e.target.id === 'dish-query' && sampleQueries().includes(e.target.value)) e.target.select();
});
root.addEventListener('input', (e) => {
  const field = e.target;
  if (field.id === 'dish-query') {
    s.q = field.value;
    s.limit = 3;
    refreshResults();
  } else if (field.id === 'qty-range') {
    const value = setQuantity(field.valueAsNumber);
    if (field.valueAsNumber !== value) field.value = String(value);
    const [main, other] = portionLabels();
    get('#other-unit').textContent = other;
    get('#qty-main').textContent = main;
    field.setAttribute('aria-valuetext', main + ' · ' + other);
    get('#portion-values').innerHTML = portionNumbers();
    get('.portion-action').innerHTML = actionForPortion();
  }
});
root.addEventListener('change', (e) => {
  if (e.target.id === 'kt-dish') {
    choose(Number(e.target.value));
    get('.planner').innerHTML = planner();
    get('#kt-dish').focus({ preventScroll: true });
  }
  if (e.target.id === 'qty-range') pulse(get('#qty-main'));
  if (['kt-dish', 'qty-range', 'dish-query'].includes(e.target.id)) remember();
});
root.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-do]');
  if (!b || b.disabled) return;
  const a = b.dataset.do,
    ix = Number(a.split('-').pop()),
    kbd = e.detail === 0;
  if (a === 'to-ticket') {
    showTicket(kbd);
    return;
  }
  if (a.startsWith('shot')) {
    s.shot = Number(a.slice(-1));
    get('#daily').innerHTML = balance();
    get('.preview-content').classList.add('live');
    if (kbd) focusKey(a);
  } else if (a.startsWith('food-') || a.startsWith('cut-')) {
    setFood(ix, a.startsWith('cut-') || qtyOf(ix) ? 0 : 1);
    refreshOrder();
    if (kbd && a.startsWith('cut-')) focusKey(s.order.length ? 'clear' : 'food-0');
  } else if (a === 'clear') {
    s.order = [];
    if (s.scan === 5) s.scan = 0;
    refreshOrder();
    if (kbd) focusKey('food-0');
  } else if (a === 'clear-q' || a.startsWith('example-')) {
    s.q = a === 'clear-q' ? '' : sampleQueries()[ix];
    s.limit = 3;
    get('#dish-query').value = s.q;
    refreshResults(true);
    if (a === 'clear-q') get('#dish-query').focus({ preventScroll: true });
  } else if (a === 'more-results') {
    s.limit = s.limit === 3 ? last : 3;
    refreshResults();
    if (s.limit === 3) get('.search-case').scrollIntoView({ block: 'start' });
    if (kbd) focusKey(a);
  } else if (a.startsWith('choose-')) {
    choose(ix);
    get('.planner').innerHTML = planner();
    get(get('.quick-sum').offsetWidth ? '.planner' : '#kw-measure').scrollIntoView();
    if (kbd) get('#qty-range').focus({ preventScroll: true });
  } else if (a === 'progress') {
    if (s.scan === 5) showTicket(kbd);
    else progress(s.scan + 1, kbd);
    return;
  } else if (a === 'again') {
    progress(0, kbd);
    return;
  } else if (a.startsWith('qty-unit-')) {
    if (s.byGram !== !!ix) {
      s.byGram = !!ix;
      get('.planner').innerHTML = planner();
      if (kbd) focusKey(a);
    }
  } else if (a === 'save-portion') {
    setFood(s.choice, s.qty);
    refreshOrder();
    showTicket(kbd);
  } else if (a.startsWith('style-')) {
    s.share = ix;
    refreshRecap();
  }
  remember();
});
