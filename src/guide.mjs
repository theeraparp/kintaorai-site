import { weightStory } from './weight.mjs';
import { readFileSync } from 'node:fs';
import { topics } from './features.mjs';
import { media, svg, escapeText } from '../docs/feature-media.js';
const silk = readFileSync(new URL('./feature-silk.svg', import.meta.url), 'utf8');
const summaries = [
  [
    'เก็บรูปมื้อเช้าไว้กับราคา จดมื้อโปรดซ้ำ หรือเลือกวันที่จะกินไว้ล่วงหน้า',
    'Keep photos and prices with each meal, repeat a favorite or plan a few days ahead.',
  ],
  [
    'พิมพ์ “กะเพรา” หรือ “pad kra pao” แล้วเลือกไก่ หมูสับ หรือเนื้อ ค้นได้ทั้งสองภาษาแม้ไม่มีเน็ต',
    'Search for “กะเพรา” or “pad kra pao” and pick the chicken, pork or beef version. Both languages work offline.',
  ],
  [
    'เจอสินค้าแต่ข้อมูลไม่ครบใช่ไหม พลิกกล่องให้กล้องอ่านฉลาก แล้วตรวจตัวเลขก่อนบันทึก',
    'Missing nutrition details? Turn the pack around. The camera reads the label and pauses so you can check the numbers.',
  ],
  [
    'ครึ่งแก้ว หนึ่งจาน หรือ 45 กรัม เลือกหน่วยแล้วเลื่อนหรือพิมพ์ตัวเลขได้เลย',
    'Half a glass, a plate or exactly 45 grams. Slide the ruler or type the amount you ate.',
  ],
  [
    'เลื่อนดูมื้อเก่าได้โดยยังเห็นยอดแคลอรีและงบที่เหลืออยู่ด้านบน',
    'See your remaining calories and budget at the top, even as you scroll back through meals.',
  ],
  [
    'ตั้งงบวันทำงานกับวันหยุดแยกกัน ย้ายงบไปวันพรุ่งนี้ แล้วย้อนดูว่าวันไหนจ่ายเยอะที่สุด',
    'Set different budgets for weekdays and weekends. Move a little to tomorrow or see which day cost the most.',
  ],
  [
    'ตั้งเป้าน้ำหนัก ดูกราฟย้อนหลัง แล้วเลือกว่าจะให้แอปปรับเป้าแคลอรีตามแนวโน้มหรือใช้เป้าเดิม',
    'Set a weight goal, follow your trend and decide whether your calorie target changes with you.',
  ],
  [
    'ดูใบเสร็จรายวัน เลือกดูแต่ละมื้อในสัปดาห์ หรือเปิดปฏิทินดูค่าอาหารทั้งเดือน',
    'Check your daily receipt, pick a day in your week or browse a month of spending on the calendar.',
  ],
  [
    'เลือกรูปมื้อโปรด จัดวางตัวเลขบนภาพ หรือทำเป็นสติกเกอร์พื้นใส คุณเลือกเองว่าจะโชว์ราคาไหม',
    'Lay your numbers over a favorite meal photo or make a transparent sticker. You choose whether to include the price.',
  ],
  [
    'ย้อนดูมื้อที่ทำสถิติ สะสมเหรียญทั้ง 30 แบบ แล้วแต่งสติกเกอร์ด้วยรูปมื้อโปรด',
    'Find the meal behind a personal best, collect 30 badges and turn a favorite into a sticker.',
  ],
  [
    'เหลือบดูงบที่เหลือจากวิดเจ็ตวันนี้ แล้วแตะจดอาหารที่กินประจำหรือสแกนบาร์โค้ดจากหน้าจอหลักได้เลย',
    'Check your balance with Today. Use Quick Log to add a usual food or scan a barcode from your home screen.',
  ],
  [
    'จดได้โดยไม่ต้องสมัคร สำรองข้อมูลก่อนย้ายเครื่อง หรือส่งออกรายการเป็น CSV ได้',
    'Log without an account. Back up your diary before switching phones or export your meals as a spreadsheet.',
  ],
];
const thematic = [
  ['จดมื้อโปรด', 'ได้หลายวิธี', 'Log a meal.', 'Your way.', 1, 0, 2],
  ['กินไปเท่าไหร่', 'เหลืองบเท่าไหร่', 'A closer look', 'at what’s left.', 5, 3, 4],
  ['มื้อที่จดไว้', 'เล่าอะไรได้บ้าง', 'See your habits', 'take shape.', 8, 6, 7],
  ['เป็นของคุณ', 'อยู่ในเครื่องคุณ', 'Your diary.', 'On your phone.', 10, 9, 11],
];
const covers = [
  'diary',
  'lookup',
  'read',
  'pack',
  'home',
  'history',
  'weight-trend',
  'day',
  'sticker',
  'badges',
  'today',
  'backup',
];

export function navigation({ t, other, url, base, links, icon, page, chapters = topics(t), demoLinks }) {
  const search = t('ค้นหาฟีเจอร์', 'Search features');
  const nav = chapters
    .map(
      ({ id, name, tags, title }, i) =>
        `<a href="${page === 'features' ? '' : url('features')}#${id}" data-do="topic" data-terms="${escapeText(tags + ' ' + title)}" data-i="${i}"><span>${String(i + 1).padStart(2, '0')}</span>${escapeText(name)}</a>`,
    )
    .join('');
  return `<nav class="kn-bar" aria-label="${t('เมนูหลัก', 'Main menu')}">
    <div class="kn-in">
      <a class="kn-logo" href="${url('home')}"><img src="${base}assets/icon.svg" alt=""><span>${t('กินเท่าไหร่', 'KinTaoRai')}</span></a>
      <div class="kn-nav">
        <button type="button" class="nav-index" data-do="index" aria-expanded="false" aria-controls="kin-topics"><span>${t('ฟีเจอร์', 'Features')}</span><svg viewBox="0 0 20 20"><path d="m5 8 5 5 5-5"/></svg></button>
        <a class="nav-locale" href="${url(page, other)}" lang="${other}" hreflang="${other}" aria-label="${t('English', 'ภาษาไทย')}">${t('EN', 'ไทย')}</a>
        <button type="button" class="nav-tone" id="theme" aria-pressed="false" aria-label="${t('โหมดมืด', 'Dark mode')}">${icon('moon')}${icon('sun')}</button>
        <a class="nav-get" href="${page === 'home' ? '' : url('home')}#install">${t('ดาวน์โหลด', 'Download')}</a>
      </div>
    </div>
    <div id="kin-topics" hidden>
      <label class="kn-find"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7.25"/><path d="m15.6 15.6 6 6"/></svg><input type="search" autocomplete="off" placeholder="${search}" aria-label="${search}"></label>
      <div class="kn-links">${nav}</div>
      <p class="not-found" role="status" hidden>${t('ไม่พบฟีเจอร์นี้ ลองค้นหาว่า “งบ” หรือ “ราคา”', 'No results. Try “budget” or “price”.')}</p>
      ${demoLinks ? '<div class="kn-other kn-demos">' + demoLinks + '</div>' : ''}
      <div class="kn-other">${links(['home', 'features', 'faq', 'privacy'], 'plain')}<a href="${page === 'home' ? '' : url('home')}#install">${t('ดาวน์โหลด', 'Download')}</a></div>
    </div>
  </nav>`;
}

export function guide({ t, lang, other, url, base, links, icon }) {
  const chapters = topics(t);
  const screens = new Map(chapters.flatMap((c) => c.screens.map((row) => [row[0], row])));
  const source = (k, tone) => {
    const [, , w, h, revision] = screens.get(k);
    const name = [k, lang, tone].join('-');
    const path = w > h ? name + '.png' : 'screens/' + name + '.webp';
    return base + 'assets/' + path + (revision ? '?v=' + revision : '');
  };
  const caption = (k) => screens.get(k)[1];
  const pic = (k, fast = false) => {
    const [, , w, h] = screens.get(k);
    return `<picture data-screen><source media="(prefers-color-scheme: dark)" srcset="${source(k, 'dark')}"><img src="${source(k, 'day')}" width="${w}" height="${h}" ${fast ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" alt="${escapeText(caption(k))}"></picture>`;
  };
  const { shotButton, phone, crop } = media(t, lang, pic, caption);
  const runway = ['browse', 'diary', 'sticker']
    .map(
      (k, i) =>
        `<div class="kn-phone ${['flank flank-a', 'mid', 'flank flank-b'][i]}">${phone(k, true)}</div>`,
    )
    .join('');
  // The full guide stays available with scripts disabled. The dialog reuses its copy and images.
  function chapter({ name, title, id, tags, entries, screens, link }, i) {
    return `<article class="guide-chapter" id="${id}" data-tags="${escapeText(tags)}" data-name="${escapeText(name)}" data-cover="${covers[i]}">
    <h2>${escapeText(title)}</h2>
    <div class="guide-copy">${entries.map(([heading, text]) => `<section><h3>${escapeText(heading)}</h3><p>${escapeText(text)}</p></section>`).join('')}</div>
    ${link ? `<div class="guide-more"><a class="kn-demo-link" href="${url('home') + link[0]}">${escapeText(link[1])}</a></div>` : ''}
    <div class="guide-images">${screens.map(([k]) => `<a href="${source(k, 'day')}" data-screen-key="${k}">${pic(k)}</a>`).join('')}</div>
  </article>`;
  }
  const summary = (n) => escapeText(t(...summaries[n]));
  function pair() {
    return (
      '<div class="kn-pair">' +
      ['today', 'quick']
        .map((k) => '<button class="kn-widget"' + shotButton(k) + '>' + pic(k) + '</button>')
        .join('') +
      '</div>'
    );
  }
  function cards(n, banner) {
    const c = chapters[n],
      key = covers[n];
    let more =
      '<button type="button" class="kn-open" data-do="topic" data-i="' +
      n +
      '" aria-label="' +
      t('รายละเอียด', 'Explore') +
      ' · ' +
      escapeText(c.name) +
      '">' +
      svg('plus') +
      '</button>';
    const visual =
      n === 10
        ? pair()
        : n === 8
          ? '<div class="kn-sides first">' +
            phone('timeline') +
            '</div><div class="kn-sides last">' +
            phone('rings') +
            '</div>' +
            phone(key)
          : n === 5
            ? '<div class="kn-graph">' + phone(key) + crop(key) + '</div>'
            : phone(key);
    return (
      '<article id="kl-part-' +
      n +
      '" data-item="' +
      n +
      '" class="kn-piece ' +
      (banner ? 'lead' : 'minor') +
      '"><div class="kn-words"><div class="kn-caption">' +
      escapeText(c.name) +
      '</div><h3 class="kn-title">' +
      escapeText(c.title) +
      '</h3><p>' +
      summary(n) +
      '</p><a href="#' +
      c.id +
      '" class="kn-read" data-do="topic" data-i="' +
      n +
      '">' +
      t('ดูรายละเอียด', 'Learn more') +
      svg('right') +
      '</a></div><div class="kn-exhibit">' +
      visual +
      '</div>' +
      more +
      '</article>'
    );
  }

  const sections = thematic
    .map(
      (r, i) =>
        '<section class="kn-group"><div class="kn-sequence"><h2>' +
        t(r[0], r[2]) +
        ' <em>' +
        t(r[1], r[3]) +
        '</em></h2><div class="kn-grid">' +
        cards(r[4], true) +
        cards(r[5], false) +
        cards(r[6], false) +
        '</div></div></section>',
    )
    .join('');
  return `<div id="kin-launch" lang="${lang}" class="complete">
  ${navigation({ t, other, url, base, links, icon, page: 'features', chapters })}
  <section class="kn-stage landing" aria-labelledby="launch-heading">
    <div class="kn-silk" aria-hidden="true">
      ${silk}
    </div>
    <div class="kn-poster">
      <div class="kn-intro">
        <h1 id="launch-heading"><span>${t('กินเท่าไหร่', 'Every bite.')}</span> <em>${t('จ่ายเท่าไหร่', 'Every baht.')}</em></h1>
        <p>${t('จดครั้งเดียว เห็นทั้งแคลอรี สารอาหาร และค่าอาหาร', 'Log a meal. See the calories, macros and cost together.')}</p>
        <div class="kn-actions">
          <button class="kn-watch" data-do="watch" type="button"><svg viewBox="0 0 24 24"><path d="M6 4c0-1 1-1.7 2-1.1l13 8c.8.5.8 1.7 0 2.2L8 21c-1 .6-2-.1-2-1.1Z" fill="currentColor" stroke="none"/></svg><span>${t('ดูไฮไลต์', 'Watch highlights')}</span></button>
          <a class="kn-jump" href="#all-features"><span>${t('ดูทุกฟีเจอร์', 'All features')}</span><svg viewBox="0 0 24 24"><path d="m5 9 7 7 7-7"/></svg></a>
        </div>
      </div>
      <div class="kn-runway">${runway}</div>
    </div>
    <div class="kn-presentation" role="group" hidden>
      <button type="button" class="kn-exit" data-do="end" aria-label="${t('ปิดไฮไลต์', 'Close highlights')}"><svg viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></svg></button>
      <div class="kn-scene"></div>
      <div class="kn-transport">
        <button type="button" data-do="toggle"></button><div class="kn-track"></div>
        <button type="button" data-do="forward"><svg viewBox="0 0 24 24"><path d="m8 5 7 7-7 7"/></svg></button>
      </div>
    </div>
  </section>
  <main class="kn-body" id="all-features">${weightStory({t,lang,base,setup:true})}${sections}</main>
  <div class="kn-library">${chapters.map(chapter).join('\n')}</div>
  <div class="kn-end">
   <strong><span>${t('ลองจด', 'Ready for')}</span> <span class="kn-closer">${t('มื้อแรกกัน', 'your first meal?')}</span></strong>
   <div><a href="${url('home')}#kw-lunch">${t('ลองจดมื้อกลางวัน', 'Try the lunch demo')}</a>
   <a href="${url('home')}#install">${t('วิธีติดตั้งบน Android', 'How to install on Android')}</a></div>
   <p>${t('ภาพจากแอปและวิดเจ็ต Android ใช้ข้อมูลตัวอย่างจากหลายวัน', 'Android screens and widgets show sample data from different days.')}</p>
  </div>
  <dialog class="kn-popup">
    <div class="kn-popup-top"><strong></strong><button type="button" data-do="close" aria-label="${t('ปิด', 'Close')}"><svg viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></svg></button></div>
    <div class="kn-view" tabindex="0"></div>
  </dialog>
</div>
`;
}
