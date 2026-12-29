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
    const menu = document.getElementById('site-menu');
    if (!menu) return; // The feature tour has its own topic picker.
    const toggles = document.querySelectorAll('[data-menu]');
    const setMenu = (open) => {
      menu.hidden = !open;
      toggles.forEach((button) => button.setAttribute('aria-expanded', String(open)));
    };
    document.addEventListener('click', (event) => {
      const toggle = event.target.closest('[data-menu]');
      if (toggle) {
        setMenu(menu.hidden);
        if (event.detail === 0 && !menu.hidden) menu.querySelector('a').focus();
      } else if (!menu.hidden) setMenu(false);
    });
    document.addEventListener('focusin', (event) => {
      if (!menu.hidden && !event.target.closest('#site-menu,[data-menu]')) setMenu(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || menu.hidden) return;
      setMenu(false);
      [...toggles].find((button) => button.offsetWidth)?.focus({ preventScroll: true });
    });
    if (!document.querySelector('.pnav')) return;
    const links = [...document.querySelectorAll('.pnav a')];
    const topics = links.map((link) => document.getElementById(link.hash.slice(1)));
    let current;
    function syncTopic() {
      const next = topics.findLastIndex((a) => a.getBoundingClientRect().top <= 80);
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
