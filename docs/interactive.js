import { createDemo } from './demo.js?tour=13';

const root = document.querySelector('.kw');
const get = (sel) => root.querySelector(sel);
const {
  s,
  icon,
  phone,
  balance,
  ticket,
  compactSum,
  compare,
  price,
  fieldPrice,
  savePortion,
  updatePrice,
  searchAction,
  receiptArt,
  planner,
  scanner,
  results,
  sampleQueries,
  query,
  portionLabels,
  quantityText,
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
const key = 'kintaorai-site:tour-v2';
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
  get('.compare').innerHTML = compare();
  refreshResults();
  get('.preview-content').innerHTML = phone();
  refreshRecap();
  get('.portion-action').innerHTML = actionForPortion();
  root.querySelectorAll('.menu button').forEach((b, i) => {
    b.querySelector('small').textContent =
      price(i).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' THB';
    const active = !!qtyOf(i);
    if (b.getAttribute('aria-pressed') === String(active)) return;
    b.setAttribute('aria-pressed', String(active));
    b.querySelector('.add').innerHTML = icon(active ? 'check' : 'plus');
  });
  if (s.scan === 5 || get('.scan-success')) get('.scanner').innerHTML = scanner();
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
  if (!!query() !== !!get('[data-do=clear-q]')) get('.clear-q').outerHTML = searchAction();
  get('.results').innerHTML = results();
  get('.results').classList.toggle('show-matches', enter);
  root
    .querySelectorAll('.examples button')
    .forEach((b, i) => b.setAttribute('aria-pressed', String(sampleQueries()[i] === query())));
}
function progress(n, kbd) {
  clearTimeout(scanTimer);
  s.scan = n;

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
    s.limit = 5;
    refreshResults();
  } else if (field.id === 'unit-price') {
    if (!field.value || !field.validity.valid) return;
    updatePrice(field.valueAsNumber);
    get('#portion-values').innerHTML = portionNumbers();
    get('.portion-action').innerHTML = actionForPortion();
  } else if (field.id === 'qty-range') {
    const value = setQuantity(field.valueAsNumber);
    if (field.valueAsNumber !== value) field.value = String(value);
    get('#unit-price').value = fieldPrice();
    const [main, other] = portionLabels();
    get('#other-unit').textContent = other;
    get('#qty-main').innerHTML = quantityText();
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
  if (e.target.id === 'unit-price') {
    e.target.value = fieldPrice();
    remember();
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
    s.measured = {};
    if (s.scan === 5) s.scan = 0;
    refreshOrder();
    if (kbd) focusKey('food-0');
  } else if (a === 'clear-q' || a.startsWith('example-')) {
    s.q = a === 'clear-q' ? '' : sampleQueries()[ix];
    s.limit = 5;
    get('#dish-query').value = s.q;
    refreshResults(true);
    if (a === 'clear-q') get('#dish-query').focus({ preventScroll: true });
  } else if (a === 'more-results') {
    s.limit = s.limit === 5 ? last : 5;
    refreshResults();
    if (s.limit === 5) get('.search-case').scrollIntoView({ block: 'start' });
    if (kbd) focusKey(a);
  } else if (a === 'scan-q') {
    get('.scanner').scrollIntoView({ block: 'center' });
    if (kbd) focusKey('progress');
  } else if (a.startsWith('pick-')) {
    setFood(ix, qtyOf(ix) ? 0 : 1);
    refreshOrder();
    if (kbd) focusKey(a);
  } else if (a.startsWith('choose-') || (a === 'progress' && s.scan === 4)) {
    choose(a === 'progress' ? last : ix);
    get('.planner').innerHTML = planner();
    get(get('.quick-sum').offsetWidth ? '.planner' : '#kw-measure').scrollIntoView();
    if (kbd) get('#qty-range').focus({ preventScroll: true });
  } else if (a === 'progress') {
    if (s.scan === 5) showTicket(kbd);
    else progress(s.scan + 1, kbd);
    return;
  } else if (a === 'see-label') {
    progress(3, kbd);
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
  } else if (a === 'exact') {
    const current = get('#qty-exact');
    if (current) {
      current.focus();
      return;
    }
    const range = get('#qty-range'),
      input = document.createElement('input');
    input.type = 'number';
    input.id = 'qty-exact';
    input.inputMode = 'decimal';
    input.min = range.step;
    input.max = range.max;
    input.step = range.step;
    input.value = range.value;
    input.setAttribute('aria-label', root.lang === 'th' ? 'ระบุจำนวน' : 'Enter quantity');
    get('#qty-main').hidden = true;
    get('.slide-panel').insertBefore(input, get('.dial'));
    input.focus();
    input.select();
    input.onkeydown = (e) => {
      if (e.key === 'Escape') input.value = range.value;
      if (['Escape', 'Enter'].includes(e.key)) {
        e.preventDefault();
        input.blur();
        if (kbd) focusKey('exact');
      }
    };
    input.onblur = () => {
      if (Number.isFinite(input.valueAsNumber)) {
        range.value = input.value;
        range.dispatchEvent(new Event('input', { bubbles: true }));
        remember();
      }
      input.remove();
      get('#qty-main').hidden = false;
    };
  } else if (a === 'save-portion') {
    savePortion();
    refreshOrder();
    showTicket(kbd);
  } else if (a.startsWith('style-')) {
    s.share = ix;
    refreshRecap();
  }
  remember();
});
