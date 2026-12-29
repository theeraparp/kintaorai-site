import { topics } from './features.mjs';

function escapeText(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
}

export function guide({ t, icon, img, lang, url, base }) {
  const chapters = topics(t);
  const jumpLabel = t('เลือกหัวข้อ', 'Topics');
  const previous = t('ภาพก่อนหน้า', 'Previous screenshot');
  const next = t('ภาพถัดไป', 'Next screenshot');
  const zoom = t('แตะเพื่อขยาย', 'Tap to enlarge');
  const expand = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/></svg>';
  const control = (action, glyph, label) =>
    `<button type="button" data-${action} aria-label="${label}">${icon(glyph)}</button>`;
  const controls = (caption = '', count = '') =>
    `<div class="guide-controls" data-enhanced>
      ${control('prev', 'left', previous)}
      <div aria-live="polite" aria-atomic="true"><strong>${caption}</strong><small>${count}</small></div>
      ${control('next', 'right', next)}
    </div>`;
  const gallery = ({ screens, name }, number) => {
    const frames = [];
    for (const screen of screens) {
      const [, label, width, height] = screen;
      // The two short launcher widgets fit together on a single gallery page.
      if (width > height && frames.at(-1)?.widget) {
        frames.at(-1).images.push(screen);
        frames.at(-1).label = t('วิดเจ็ตทั้งสองแบบ', 'Today and Quick Log');
      } else {
        frames.push({ label, widget: width > height, images: [screen] });
      }
    }
    const slides = frames.map(({ label, widget, images }, i) => {
      const src = (file, tone) => base + 'assets/' + (widget ? '' : 'screens/') +
        file + '-' + lang + '-' + tone + (widget ? '.png' : '.webp');
      const pictures = images.map(([file, caption, w, h]) => {
        const source = (tone) => src(file, tone);
        const load = !number && !i ? 'fetchpriority="high"' : 'loading="lazy"';
        return `<picture data-screen>
          <source media="(prefers-color-scheme: dark)" srcset="${source('dark')}">
          <img src="${source('day')}" width="${w}" height="${h}" ${load} decoding="async" alt="${escapeText(name + ' · ' + caption)}">
        </picture>`;
      });
      return `<a class="guide-shot${widget ? ' guide-widget' : ''}" href="${src(images[0][0], 'day')}" data-label="${escapeText(label)}" aria-label="${zoom} · ${escapeText(name + ' · ' + label)}">
        ${pictures.join('\n')}
      </a>`;
    });
    return `<div class="guide-gallery" role="group" aria-label="${escapeText(name)}">
        <div class="guide-stage">${slides.join('\n')}</div>
        ${controls(escapeText(frames[0].label), '1 / ' + frames.length)}
        <button type="button" class="guide-zoom" data-enhanced>${expand}${zoom}</button>
      </div>`;
  };
  const chapter = (topic, i) => {
    const { id, glyph, name, title, tags, entries, link } = topic;
    const more = link ? `<a class="guide-link" href="${url('home') + link[0]}">${link[1]}${icon('right')}</a>` : '';
    return `<article class="guide-chapter" id="${id}" data-tags="${escapeText(tags)}" aria-labelledby="${id}-title">
      <div class="guide-heading">
        <span class="eyebrow">${icon(glyph)}${escapeText(name)}</span>
        <h2 id="${id}-title">${escapeText(title)}</h2>
      </div>
      ${gallery(topic, i)}
      <div class="guide-copy">
        ${entries.map(([heading, body]) =>
          `<section><h3>${escapeText(heading)}</h3><p>${escapeText(body)}</p></section>`).join('\n        ')}
        ${more}
      </div>
    </article>`;
  };
  const nav = chapters.map(({ id, name, glyph }) =>
    `<a href="#${id}">${icon(glyph)}<span>${escapeText(name)}</span></a>`).join('\n');
  return `<div class="guide">
    <div class="guide-intro">
      <div><div class="eyebrow">${icon('book')}${t('คู่มือใช้งานบน Android', 'Android guide')}</div>
        <h1 class="title">${t('ฟีเจอร์ทั้งหมด', 'All features')}</h1>
        <p class="desc">${t('ดูก่อนโหลดได้เลย เลื่อนดูหน้าจอจริงของแอปที่ใช้ข้อมูลตัวอย่าง แล้วแตะภาพเพื่อขยาย', 'See how KinTaoRai works before you download it. Browse real Android screens with sample meals and tap any image to enlarge it.')}</p>
      </div>${img('startLog')}
    </div>
    <div class="guide-layout">
      <aside class="guide-tools" aria-label="${jumpLabel}">
        <div class="guide-filter" data-enhanced>
          <div class="guide-field">${icon('search')}
            <input id="guide-query" type="search" placeholder="${t('ค้นหาฟีเจอร์', 'Search features')}" aria-label="${t('ค้นหาฟีเจอร์', 'Search features')}" autocomplete="off" aria-controls="guide-content">
            <button type="button" hidden data-clear aria-label="${t('ล้างคำค้น', 'Clear search')}">${icon('close')}</button>
          </div>
          <button type="button" class="guide-toggle" aria-controls="guide-topics" aria-expanded="false">${jumpLabel}${icon('down')}</button>
        </div>
        <nav id="guide-topics" aria-label="${jumpLabel}">${nav}</nav>
        <span class="guide-results" aria-live="polite" aria-atomic="true"></span>
      </aside>
      <div id="guide-content">
        <div class="guide-empty" hidden><h2>${t('ยังไม่เจอฟีเจอร์ที่ค้นหา', 'No matching features')}</h2>
          <p>${t('ลองค้นว่า “ราคา” “สแกน” หรือ “สำรอง”', 'Try “price”, “scan” or “backup”.')}</p>
          <button type="button" class="ghost" data-clear>${t('ดูทุกหัวข้อ', 'Show all topics')}</button>
        </div>
        ${chapters.map(chapter).join('\n')}
      </div>
    </div>
    <div class="guide-end">
      <h2>${t('อยากลองจดมื้อแรกไหม', 'Ready to log a meal?')}</h2>
      <div><a class="primary" href="${url('home')}#kw-lunch">${t('ลองจดมื้อกลางวัน', 'Try the lunch demo')}${icon('right')}</a>
        <a class="ghost" href="${url('home')}#install">${t('วิธีติดตั้งบน Android', 'How to install on Android')}</a></div>
    </div>
    <dialog class="guide-lightbox" aria-label="${t('หน้าจอแอป', 'App screenshots')}">
      <div class="guide-modal-head"><strong></strong>${control('dismiss', 'close', t('ปิด', 'Close'))}</div>
      <div class="guide-enlarged" tabindex="0" role="button" aria-pressed="false" aria-label="${t('ซูมภาพ', 'Zoom image')}"></div>
      ${controls()}
    </dialog>
  </div>`;
}
