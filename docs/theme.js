(() => {
  const root = document.documentElement;
  const key = 'kintaorai-site:tone';
  const os = window.matchMedia('(prefers-color-scheme: dark)');
  let tone;
  try {
    const saved = sessionStorage.getItem(key);
    if (saved === 'dark' || saved === 'day') tone = saved;
  } catch {}
  function sync() {
    const dark = tone ? tone === 'dark' : os.matches;
    root.dataset.tone = dark ? 'dark' : 'day';
    for (const source of document.querySelectorAll('picture[data-widget] source, picture[data-screen] source')) {
      source.media = dark ? 'all' : 'not all';
    }
    document.getElementById('theme')?.setAttribute('aria-pressed', String(dark));
  }
  sync();
  document.addEventListener('DOMContentLoaded', () => {
    sync();
    document.getElementById('theme').addEventListener('click', () => {
      tone = root.dataset.tone === 'dark' ? 'day' : 'dark';
      sync();
      try {
        sessionStorage.setItem(key, tone);
      } catch {}
    });
    // The Features player manages its own overlay and search shortcuts.
    const bar = document.querySelector('.site-nav');
    if (!bar) return;
    const menu = bar.querySelector('#kin-topics');
    const toggle = bar.querySelector('.nav-index');
    const find = menu.querySelector('input');
    const results = [...menu.querySelectorAll('.kn-links a')];
    const normalize = (text) => text.normalize('NFKC').trim().replace(/\s+/gu, ' ').toLowerCase();
    const filter = () => {
      const query = normalize(find.value);
      for (const a of results) a.hidden = !normalize(a.textContent + ' ' + a.dataset.terms).includes(query);
      menu.querySelector('.not-found').hidden = results.some((a) => !a.hidden);
    };
    const close = () => {
      if (menu.hidden) return;
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      find.value = '';
      filter();
    };
    toggle.addEventListener('click', () => {
      if (!menu.hidden) return close();
      toggle.setAttribute('aria-expanded', 'true');
      menu.hidden = false;
      menu.scrollTop = 0;
      if (matchMedia('(pointer:fine)').matches) find.focus({ preventScroll: true });
    });
    find.addEventListener('input', filter);
    find.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.isComposing) {
        event.preventDefault();
        results.find((a) => !a.hidden)?.click();
      }
    });
    document.addEventListener('click', (event) => {
      if (toggle.contains(event.target)) return;
      if (!menu.contains(event.target) || event.target.closest('a')) close();
    });
    document.addEventListener('focusin', (event) => {
      if (!bar.contains(event.target)) close();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !menu.hidden) {
        close();
        toggle.focus({ preventScroll: true });
      }
    });
    bar.classList.add('enhanced');
    window.addEventListener('pageshow', close);
    const locale = bar.querySelector('.nav-locale');
    const syncLink = () => {
      locale.hash = location.hash;
    };
    locale.addEventListener('click', () => {
      const plans = document.getElementById('kw-plans');
      if (!plans) return;
      const box = plans.getBoundingClientRect();
      if (box.top < innerHeight * .6 && box.bottom > innerHeight * .4) locale.hash = 'kw-plans';
      else syncLink();
    });
    syncLink();
    window.addEventListener('hashchange', syncLink);
    if (!document.querySelector('.pnav')) return;
    const links = [...document.querySelectorAll('.pnav a')];
    const topics = links.map((link) => document.getElementById(link.hash.slice(1)));
    let current;
    function syncTopic() {
      const threshold = bar.getBoundingClientRect().bottom + 32;
      const next = topics.findLastIndex((a) => a.getBoundingClientRect().top <= threshold);
      const i =
        window.scrollY + window.innerHeight >= root.scrollHeight - 4 ? links.length - 1 : Math.max(next, 0);
      if (i === current) return;
      links[current]?.removeAttribute('aria-current');
      links[i].setAttribute('aria-current', 'location');
      current = i;
    }
    if (Array.prototype.findLastIndex) {
      syncTopic();
      window.addEventListener('scroll', syncTopic, { passive: true });
      window.addEventListener('resize', syncTopic);
    }
  });
  window.addEventListener('pageshow', () => {
    try {
      const choice = sessionStorage.getItem(key);
      if (choice === 'day' || choice === 'dark') tone = choice;
    } catch {}
    sync();
  });
  os.addEventListener?.('change', sync);
})();
