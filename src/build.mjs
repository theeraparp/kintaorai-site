import { calendarStory } from './calendar.mjs';
import { weightStory } from './weight.mjs';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { createDemo } from '../docs/demo.js';
import { guide, navigation } from './guide.mjs';
import { sections } from './info.mjs';

const origin = 'https://theeraparp.github.io/kintaorai-site/';
const out = new URL('../docs/', import.meta.url);
const path = (lang, page) => (lang === 'th' ? '' : 'en/') + (page === 'home' ? '' : page + '/');
const pages = ['home', 'features', 'faq', 'privacy'];
const langs = ['th', 'en'];
const topicIDs = [
  'device',
  'health',
  'photos',
  'internet',
  'reminders',
  'backup',
  'deletion',
  'website',
  'contact',
];
const logo = createDemo('th', './')
  .logo.replace('aria-hidden="true"', 'xmlns="http://www.w3.org/2000/svg"')
  .replace('var(--leg)', '#351108');
writeFileSync(new URL('assets/icon.svg', out), logo);

const ribbon = readFileSync(new URL('./feature-silk.svg', import.meta.url), 'utf8');
writeFileSync(new URL('assets/feature-silk.svg', out), ribbon.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));

function render(lang, page) {
  const dir = path(lang, page);
  const base = '../'.repeat(dir.split('/').length - 1) || './';
  const other = lang === 'th' ? 'en' : 'th';
  const { t, icon, brand, logo, home, demos, img } = createDemo(lang, base);
  const { faq, privacy, policyDetails, paras } = sections(t);
  const url = (p, l = lang) => base + path(l, p);
  const labels = {
    home: t('หน้าแรก', 'Home'),
    features: t('ฟีเจอร์', 'Features'),
    privacy: t('นโยบายความเป็นส่วนตัว', 'Privacy policy'),
    faq: t('คำถามที่พบบ่อย', 'Frequently asked questions'),
  };
  const short = { ...labels, faq: t('คำถามที่พบบ่อย', 'FAQ'), privacy: t('ความเป็นส่วนตัว', 'Privacy') };
  const titles = {
    home: t(
      'กินเท่าไหร่ • KinTaoRai จดมื้ออาหาร แคลอรี และค่าใช้จ่าย',
      'KinTaoRai • Food diary and meal budget',
    ),
    features: t('ฟีเจอร์ทั้งหมด', 'All features') + ' | ' + brand(),
    faq: labels.faq + ' | ' + brand(),
    privacy: labels.privacy + ' | ' + brand(),
  };
  const desc = {
    home: t(
      'จดอาหาร ดูแคลอรี สารอาหาร และงบค่าอาหารที่เหลือในที่เดียว ดาวน์โหลด APK รุ่นทดลองใช้ก่อนใครได้ฟรีสำหรับ Android 10 ขึ้นไป',
      'Track calories, macros and food spending together. Try the demos or download the free early access APK for Android 10 and later.',
    ),
    features: t(
      'ดูหน้าจอจริงของกินเท่าไหร่ ตั้งแต่ค้นหาอาหารไทย สแกนฉลาก จดมื้ออาหาร วางแผนน้ำหนัก ตั้งงบ ไปจนถึงแชร์สรุปและสำรองข้อมูล',
      'Explore KinTaoRai’s Android screens and weight plans. See how to log meals, scan labels, plan spending, set goals, share recaps and back up your diary.',
    ),
    faq: t(
      'เรื่องที่ควรรู้ก่อนจดมื้อแรกกับกินเท่าไหร่',
      'A few things to know before you log your first meal.',
    ),
    privacy: t(
      'มื้ออาหารของคุณเก็บไว้ในโทรศัพท์ คุณเลือกเองว่าจะแชร์อะไร',
      'Your diary stays on your phone. You choose what to share.',
    ),
  };
  const anchor = (id) => (page === 'home' ? '' : url('home')) + '#kw-' + id;
  const links = (list, css = '') =>
    list
      .map(
        (p) =>
          '<a href="' +
          url(p) +
          '" class="' +
          css +
          '"' +
          (p === page ? ' aria-current="page"' : '') +
          '>' +
          short[p] +
          '</a>',
      )
      .join('');
  const demoLinks = demos()
    .map(([id, glyph, title]) => '<a href="' + anchor(id) + '">' + icon(glyph) + title + '</a>')
    .join('\n');
  const footerPages = pages.filter((p) => p !== page && (page !== 'features' || p !== 'home'));
  const footerLinks = footerPages
    .map((p) => '<a href="' + url(p) + '">' + (p === 'privacy' ? labels[p] : short[p]) + '</a>')
    .join('\n');
  function info() {
    const isFaq = page === 'faq';
    const heading = isFaq
      ? t(['คำถาม', 'ที่พบบ่อย'], ['Frequently asked', 'questions'])
      : t(['นโยบาย', 'ความเป็นส่วนตัว'], ['Privacy', 'policy']);
    const top = `<div class="subhead ribbon">
      <div class="eyebrow">${icon(isFaq ? 'book' : 'shield')}${isFaq
        ? t('เริ่มใช้งาน', 'Getting started')
        : t('KinTaoRai · แอป Android และเว็บไซต์', 'KinTaoRai · Android app and website')}</div>
      <h1 class="title"><span>${heading[0]}</span>${t('', ' ')}<span class="em">${heading[1]}</span></h1>
      <p class="desc">${desc[page]}</p>
      ${img(isFaq ? 'morning' : 'startLog')}
    </div>`;
    if (isFaq) {
      const questions = faq()
        .map(
          (x, i) =>
            '<details name="help" ' +
            (i === 0 ? 'open' : '') +
            '><summary>' +
            icon(x[0]) +
            '<span>' +
            x[1] +
            '</span>' +
            icon('down') +
            '</summary><div class="article">' +
            paras(x) +
            '</div></details>',
        )
        .join('\n');
      return '<div class="info">' + top + '<div class="folds">' + questions + '</div></div>';
    }
    const details = policyDetails()
      .map(([term, value]) => '<div><dt>' + term + '</dt><dd>' + value + '</dd></div>')
      .join('');
    const topics = privacy();
    const anchors = topics
      .map(
        (x, i) =>
          '<a href="#' + topicIDs[i] + '">' + icon(x[0]) + '<span>' + x[1] + '</span>' + icon('next') + '</a>',
      )
      .join('\n');
    const articles = topics
      .map(
        (x, i) =>
          '<article id="' +
          topicIDs[i] +
          '" class="article topic"><span class="stamp">' +
          icon(x[0]) +
          x[1] +
          '</span><h2>' +
          x[2] +
          '</h2>' +
          paras(x) +
          '</article>',
      )
      .join('\n');
    return (
      '<div class="info">' +
      top +
      '<dl class="policy-details">' +
      details +
      '</dl><div class="pgrid"><nav class="pnav" aria-label="' +
      t('หัวข้อในนโยบาย', 'Policy topics') +
      '">' +
      anchors +
      '</nav><div class="topics">' +
      articles +
      '<div class="next"><a href="#top">' +
      icon('left') +
      t('กลับด้านบน', 'Back to top') +
      '</a></div></div></div></div>'
    );
  }
  const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="color-scheme" content="light dark">
  <meta name="referrer" content="no-referrer">
  <meta name="description" content="${desc[page]}">
  <title>${titles[page]}</title>
  <link rel="canonical" href="${origin + dir}">
  ${[...langs, 'x-default'].map((l) => '<link rel="alternate" hreflang="' + l + '" href="' + origin + path(l === 'x-default' ? 'th' : l, page) + '">').join('\n  ')}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="KinTaoRai">
  <meta property="og:locale" content="${t('th_TH', 'en_US')}">
  <meta property="og:title" content="${titles[page]}">
  <meta property="og:description" content="${desc[page]}">
  <meta property="og:url" content="${origin + dir}">
  <meta property="og:image" content="${origin}assets/kintaorai-preview-1200.png">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="1200">
  <meta property="og:image:alt" content="${t('มาสคอตกินเท่าไหร่', 'KinTaoRai rice bowl mascot')}">
  <link rel="icon" type="image/svg+xml" href="${base}assets/icon.svg">
  <link rel="apple-touch-icon" href="${base}assets/mascot.png">
  <link rel="preload" href="${base}assets/anuphan-variable.ttf" as="font" type="font/ttf" crossorigin>
  <script src="${base}theme.js?tour=5"></script>
  <link rel="stylesheet" href="${base}paper.css?v=1">
  <link rel="stylesheet" href="${base}site.css?tour=9">
  ${page === 'home' ? '<link rel="stylesheet" href="' + base + 'home.css?tour=11">' : ''}
${page === 'home' ? '<script type="module" src="' + base + 'interactive.js?tour=12"></script>\n  <script type="module" src="' + base + 'motion.js?tour=3"></script>' : ''}
  <link rel="stylesheet" href="${base}features.css?v=2">
  ${page === 'features' ? '<script type="module" src="' + base + 'features.js?v=4"></script>' :
    '<link rel="stylesheet" href="' + base + 'launch.css?v=1">'}
  ${page === 'home' || page === 'features' ? `<link rel="stylesheet" href="${base}weight.css?v=2"><script type="module" src="${base}weight.js?v=1"></script>` : ''}${page === 'home' ? `\n  <link rel="stylesheet" href="${base}month.css?v=1"><script type="module" src="${base}month.js?v=1"></script>` : ''}
</head>
<body id="top" class="view-${page}">
  ${page === 'features' ? guide({ t, lang, other, url, base, links, icon }) :
    `<div id="kin-launch" class="site-nav" lang="${lang}">
    ${navigation({ t, other, url, base, links, icon, page, demoLinks })}
  </div>`}
  <div class="kw" lang="${lang}" data-base="${base}">
    <div class="page">
      ${page === 'features' ? '' : `<main>${page === 'home' ? `<a class="wp-banner" href="#kw-plans"><span>${t('ใหม่','New')}</span>${t('แผนที่ปรับตามน้ำหนักของคุณ','Weight plans that adapt to you')}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 5 5 5-5 5"/></svg></a>` + home(weightStory({t,lang,base}), calendarStory({t,lang,base,icon})) : info()}</main>`}
      <footer class="foot">
        <span>${logo}${brand()}</span>
        ${footerLinks}
        <a class="to-top" href="#top" aria-label="${t('กลับด้านบน', 'Back to top')}">${icon('up')}</a>
      </footer>
    </div>
  </div>
</body>
</html>\n`;
  mkdirSync(new URL(dir, out), { recursive: true });
  writeFileSync(new URL(dir + 'index.html', out), html.replace(/^[ \t]+$/gm, ''));
}
for (const lang of langs) for (const page of pages) render(lang, page);
writeFileSync(
  new URL('sitemap.xml', out),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    langs.flatMap((l) => pages.map((p) => '  <url><loc>' + origin + path(l, p) + '</loc></url>')).join('\n') +
    '\n</urlset>\n',
);
