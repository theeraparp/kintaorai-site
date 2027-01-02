import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { foods } from '../docs/foods.js';
import { createDemo } from '../docs/demo.js';

const site = new URL('../docs/', import.meta.url);
test('all shared links use a full-resolution PNG separate from the touch icon', () => {
  const asset = 'assets/kintaorai-preview-1200.png';
  const png = readFileSync(new URL(asset, site));
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  assert.ok(width >= 1200 && width === height);
  for (const prefix of ['', 'en/']) {
    for (const path of ['', 'features/', 'faq/', 'privacy/']) {
      const page = prefix + path + 'index.html';
      const html = readFileSync(new URL(page, site), 'utf8');
      const images = [...html.matchAll(/<meta property="og:image" content="([^"]+)"/g)];
      assert.deepEqual(images.map((m) => m[1]), ['https://theeraparp.github.io/kintaorai-site/' + asset], page);
      for (const [key, value] of Object.entries({ width, height, type: 'image/png' })) {
        assert.ok(html.includes(`<meta property="og:image:${key}" content="${value}">`), page);
      }
    }
  }
});

for (const lang of ['th', 'en']) {
  const prefix = lang === 'en' ? 'en/' : '';
  for (const path of ['', 'features/', 'faq/', 'privacy/']) {
    const page = new URL(prefix + path + 'index.html', site);
    test(lang + ' ' + (path || 'home') + ' links and content', () => {
      const html = readFileSync(page, 'utf8');
      assert.ok(html.includes('<html lang="' + lang + '">'));
      assert.equal([...html.matchAll(/<h1 /g)].length, 1);
      assert.match(html, /name="viewport"/);
      const tokenSheet = html.indexOf('paper.css?');
      assert.ok(tokenSheet >= 0 && tokenSheet < html.indexOf('site.css?'));
      assert.ok(html.includes('assets/anuphan-variable.ttf'));
      assert.doesNotMatch(html, /undefined|\[object Object\]|\/Users\/|window\.openai|localhost/);
      if (path === '') {
        const latest = 'https://github.com/theeraparp/kintaorai-site/releases/latest';
        assert.equal(html.split('href="' + latest + '/download/KinTaoRai.apk"').length - 1, 2);
        assert.ok(html.includes('href="' + latest + '"'));
        assert.ok(html.includes('href="#install"') && html.includes('id="install"'));
        assert.doesNotMatch(html, /Coming soon|เร็ว ๆ นี้|android-qa-|\/releases\/download\//);
        assert.ok(html.includes(lang === 'th' ? 'อนุญาตจากแหล่งที่มานี้' : 'Allow from this source'));
        assert.ok(html.includes(lang === 'th' ? 'กู้คืนข้อมูลสำรอง' : 'Restore a backup'));
        const preview = createDemo(lang, './');
        for (const shot of [0, 1, 2]) {
          preview.s.shot = shot;
          assert.ok(preview.balance().includes('href="' + latest + '/download/KinTaoRai.apk"'));
        }
        assert.equal([...html.matchAll(/<details>/g)].length, 7);
        assert.equal([...html.matchAll(/<picture data-widget=/g)].length, 2);
        for (const [demo] of createDemo(lang, './').demos()) {
          assert.ok(html.includes('id="kw-' + demo + '"'));
          assert.ok(html.includes('href="#kw-' + demo + '"'));
        }
      }
      if (path === 'privacy/') {
        assert.equal([...html.matchAll(/<article /g)].length, 9);
        assert.match(html, /GitHub Pages/);
        assert.doesNotMatch(html, /body fat|เปอร์เซ็นต์ไขมัน/i);
        assert.doesNotMatch(html, /\bdraft\b|ฉบับร่าง|will identify the publisher|เราจะระบุชื่อผู้เผยแพร่/i);
        const date = lang === 'th' ? '2 มกราคม 2570' : '2 January 2027';
        assert.ok(html.includes('<time datetime="2027-01-02">' + date + '</time>'));
        for (const block of [
          html.match(/<dl class="policy-details">([\s\S]*?)<\/dl>/)?.[1],
          html.match(/<article id="contact"[^>]*>([\s\S]*?)<\/article>/)?.[1],
        ]) {
          assert.match(block, /Theeraparp Realmbuppha/);
          assert.ok(block.includes('<a href="mailto:teerpap2538@gmail.com">teerpap2538@gmail.com</a>'));
        }
        assert.match(html, /Gmail/);
        assert.match(html, lang === 'th' ? /ผู้ควบคุมข้อมูลส่วนบุคคล/ : /data controller/);
        assert.ok(html.includes('href="' + (lang === 'th' ? '../en/privacy/' : '../../privacy/') + '"'));
      }
      if (path === 'faq/') {
        assert.equal([...html.matchAll(/<details /g)].length, 8);
        assert.ok(html.includes('href="../#install"'));
      }
      for (const [, ref] of html.matchAll(/(?:src|href|srcset)="([^"]+)"/g)) {
        if (ref.startsWith('#')) assert.ok(html.includes('id="' + ref.slice(1) + '"'), ref);
        else if (ref.startsWith('mailto:')) assert.equal(ref, 'mailto:teerpap2538@gmail.com');
        else if (!ref.startsWith('https:')) {
          const resolved = new URL(ref, page);
          const target = resolved.hash;
          resolved.hash = '';
          if (resolved.pathname.endsWith('/')) resolved.pathname += 'index.html';
          if (target) assert.ok(readFileSync(resolved, 'utf8').includes('id="' + target.slice(1) + '"'), ref);
          assert.ok(resolved.href.startsWith(site.href), ref);
          assert.ok(statSync(resolved).size > 0, ref);
        }
      }
    });
  }
  test(lang + ' Home has complete receipts and the recap uses the same foods', () => {
    const demo = createDemo(lang, './');
    const home = demo.phone();
    const rows = home.split('<div class="meal-food">');
    assert.equal(rows.length - 1, 4);
    for (const [i, id] of [38, 4, 0, 1].entries()) {
      const row = rows[i + 1];
      const food = foods[id];
      assert.ok(row.includes(food[lang === 'th' ? 1 : 2]));
      assert.ok(!row.includes(' · ' + food[5] + (lang === 'th' ? ' ก.' : ' g')));
      assert.match(row, /class="food-detail"><span>1 [^<·]+<\/span>/);
      assert.ok(row.includes(Math.round(food[6]) + ' kcal · ' + food[3] + ' THB'));
      assert.ok(demo.receiptArt().includes(food[0]));
    }
    assert.equal((home.match(/meal-subtotal/g) || []).length, 2);
    assert.ok(home.includes('481 kcal · 62 THB'));
    assert.ok(home.includes('585 kcal · 75 THB'));
    assert.ok(home.includes('1,066 / 2,200 kcal'));
    assert.ok(home.includes('137 / 300 THB'));
    assert.ok(home.includes('1,134</b> kcal'));
    assert.ok(home.includes('163</b> THB'));
    assert.equal(home.match(/--n:50%/g)?.length, 2);
    assert.deepEqual(demo.totals().values, [57, 116, 40]);
    demo.s.share = 1;
    const receipt = demo.receiptArt();
    const items = receipt.split('<div class="journal">');
    assert.equal(items.length, 5);
    for (const [i, id] of [38, 4, 0, 1].entries()) {
      const food = foods[id];
      assert.ok(items[i + 1].includes(food[lang === 'th' ? 1 : 2]));
      assert.ok(items[i + 1].includes(food[3] + ' THB'));
    }
    assert.ok(demo.receiptArt().includes('1,066 kcal'));
    assert.ok(demo.receiptArt().includes('137 THB'));
    demo.setFood(0, 2);
    demo.setFood(6, 2);
    const over = demo.phone();
    assert.ok(over.includes(lang === 'th' ? 'เกินงบ' : 'Over budget'));
    assert.ok(over.includes(lang === 'th' ? 'เกินเป้า' : 'Over goal'));
    assert.equal(over.match(/--n:100%/g)?.length, 2);
  });

  test(lang + ' all 64 lunch combinations and daily totals', () => {
    const demo = createDemo(lang, './');
    for (let mask = 0; mask < 64; mask++) {
      const foods = [0, 1, 2, 3, 4, 5].filter((i) => mask & (1 << i));
      demo.s.order = foods.map((id) => [id, 1]);
      const sum = (items) => foods.reduce((total, i) => total + items[i], 0);
      const price = sum([65, 10, 45, 15, 12, 18]),
        cal = sum([507, 78, 5, 138, 105, 125]);
      const receipt = demo.market();
      assert.ok(receipt.includes('class="money">' + price + ' THB'));
      assert.ok(receipt.includes('<b>' + cal + ' kcal</b>'));
      assert.equal([...receipt.matchAll(/aria-pressed="true"/g)].length, foods.length);
      demo.s.shot = 0;
      const home = demo.phone();
      assert.ok(home.includes('<b class="">' + (238 - price) + '</b> THB'));
      assert.equal(home.split('class="meal-food"').length - 1, 2 + foods.length);
      assert.equal(home.includes('12:15'), foods.length > 0);
      for (const [i, value] of demo.totals().values.entries()) {
        const g = lang === 'th' ? 'ก.' : 'g';
        assert.ok(home.includes(value + ' / ' + [120, 270, 71][i] + ' ' + g));
        assert.ok(home.includes(((62 + price) / value).toFixed(2) + ' THB / ' + g));
      }
      demo.s.shot = 2;
      assert.ok(demo.phone().includes((481 + cal).toLocaleString('en-US') + ' kcal'));
      for (const shot of [0, 1, 2]) {
        demo.s.shot = shot;
        const html = demo.balance();
        assert.doesNotMatch(html, /undefined|NaN/);
        for (const [, ref] of html.matchAll(/src="([^"]+)"/g)) assert.ok(statSync(new URL(ref, site)).size > 0);
      }
    }
  });
}

for (const lang of ['th', 'en']) {
  test(lang + ' bilingual search, portions and local artwork for all sample foods', () => {
    const d = createDemo(lang, './');
    const sprite = readFileSync(new URL('assets/food-samples.svg', site), 'utf8');
    assert.equal(d.last, 46);
    d.s.limit = d.last;
    for (const [i, food] of foods.entries()) {
      for (const name of food.slice(1, 3)) {
        d.s.q = name;
        assert.ok(d.results().includes('data-do="choose-' + i + '"'), name);
        assert.ok(d.results().includes(name), name);
      }
      if (i >= 6) assert.ok(sprite.includes('id="' + food[0] + '"'));
      d.choose(i);
      assert.equal(d.setQuantity(0.5), 0.5);
      assert.ok(d.planner().includes(Math.round(food[6] / 2) + ' kcal'));
      d.s.byGram = true;
      d.setQuantity(food[5]);
      assert.equal(d.s.qty, 1);
      assert.ok(d.planner().includes(Math.round(food[6]) + ' kcal'));
      assert.doesNotMatch(d.planner(), /NaN|undefined/);
    }
    for (const text of ['กระเพรา', 'ผัดกระเพรา', 'pad krapow', 'pad kra pao pork']) {
      d.s.q = text;
      assert.ok(d.results().includes('choose-6'), text);
    }
    for (const query of ['Kitkat', 'Kit Kat', 'Kit-Kat', 'คิทแคท']) {
      d.s.q = query;
      assert.match(d.results(), /#kitkat-classic/);
      assert.match(d.results(), /#kitkat-chunky/);
    }
    d.s.q = 'not an entry <img onerror="no">';
    assert.doesNotMatch(d.results(), /choose-|onerror/);
    assert.doesNotMatch(d.home(), /<img onerror/);
    assert.ok(!JSON.stringify(d.snapshot()).includes('onerror'));
  });
  test(lang + ' connected meal demos respect saved prices, quantities and label data', () => {
    const d = createDemo(lang, './');
    assert.equal((d.results().match(/class="food-result"/g) || []).length, 5);
    assert.ok(d.results().includes(lang === 'th' ? 'ดูทั้งหมด' : 'View all'));
    assert.ok(d.results().includes('data-do="pick-0" aria-pressed="true"'));
    assert.ok(d.compare().includes('2.82 THB'));
    assert.ok(d.compare().includes('2.14 THB'));
    assert.equal((d.planner().match(/data-do="qty-unit-/g) || []).length, 2);
    d.choose(4);
    d.updatePrice(20);
    assert.equal(d.totals().spent,137);
    d.savePortion();
    assert.equal(d.totals().spent,157);
    d.s.share = 1;
    for (const view of [d.receiptArt(),d.phone(),d.compare()]) {
      assert.ok(view.includes('12 THB'), 'Breakfast keeps the earlier banana price');
      assert.ok(view.includes('20 THB'), 'Lunch uses the new price');
    }
    d.choose(d.last);
    d.s.byGram = true;
    d.setQuantity(125);
    assert.ok(d.planner().includes('70 kcal'));
    d.savePortion();
    assert.equal(d.s.scan,5);
    assert.equal(d.totals().spent,167);
    assert.ok(d.scanner().includes('70 kcal · 10 THB'));
    const en = createDemo('en','./');
    assert.ok(en.restore(d.snapshot()));
    assert.equal(en.totals().spent,167);
    assert.ok(en.planner().includes('125 <small>ml</small>'));
    assert.ok(en.receiptArt().includes('KinSoy soy milk'));
    assert.ok(!en.restore({ order: [], prices: { 4: 'not a price' } }));
    d.s.order = [[2,1]];
    assert.doesNotMatch(d.compare(), /NaN|Infinity/);
  });
  test(lang + ' partial plate, scanned drink, receipt, recap and restoration', () => {
    const d = createDemo(lang, './');
    assert.equal(d.totals().kcal, 585);
    d.choose(0);
    d.setQuantity(0.5);
    d.setFood(0, d.s.qty);
    assert.equal(d.totals().sum, 42.5);
    assert.equal(d.totals().kcal, 331);
    for (let step = 0; step <= 5; step++) {
      d.s.scan = step;
      const content = d.scanner();
      assert.doesNotMatch(content, /undefined|NaN/);
      if (step === 2) assert.equal(d.snapshot().scan, 3);
      if (step === 4)
        for (const value of [250, 140, 8, 18, 4]) assert.ok(content.includes('<b>' + value + ' '));
    }
    d.setFood(d.last, 1);
    d.setFood(d.last, 1);
    assert.equal(d.totals().sum, 62.5);
    assert.equal(d.totals().kcal, 471);
    assert.ok(d.ticket().includes('62.5 THB'));
    assert.ok(d.compactSum().includes('471 kcal'));
    for (const share of [0, 1]) {
      d.s.share = share;
      assert.ok(d.receiptArt().includes('952 kcal'));
      assert.ok(d.receiptArt().includes('124.5 THB'));
    }
    const next = createDemo(lang === 'en' ? 'th' : 'en', './');
    assert.equal(next.restore(d.snapshot()), true);
    assert.deepEqual(next.totals(), d.totals());
    next.setFood(d.last, 0);
    assert.equal(next.s.scan, 0);
    assert.equal(next.totals().sum, 42.5);
    for (const order of [
      [[-1, 1]],
      [
        [0, 1],
        [0, 1],
      ],
      [[0, 8]],
      [[0, null]],
      [[0, -1]],
    ])
      assert.equal(next.restore({ order }), false);
  });
}

test('all six app moments have self-contained vectors and matching static fallbacks in both languages', () => {
  const clips = JSON.parse(readFileSync(new URL('assets/motion/moments.json', site), 'utf8'));
  assert.equal(Object.keys(clips).length, 6);
  for (const lang of ['th', 'en']) {
    const base = lang === 'th' ? './' : '../';
    const d = createDemo(lang, base);
    const screens = [d.home()];
    for (const shot of [1, 2]) {
      d.s.shot = shot;
      screens.push(d.balance());
    }
    d.s.scan = 5;
    screens.push(d.scanner());
    const seen = new Set();
    for (const [, name, src] of screens
      .join('')
      .matchAll(/<ktr-mascot [^>]*data-clip="([^"]+)"[^>]*><img [^>]*src="([^"]+)"/g)) {
      seen.add(name);
      const clip = clips[name];
      assert.ok(clip && clip.op > clip.ip && clip.fr > 0);
      assert.deepEqual(clip.assets, []);
      assert.equal(src, base + 'assets/motion/' + name + '.svg');
      const still = readFileSync(new URL(src, new URL(lang === 'en' ? 'en/' : './', site)), 'utf8');
      assert.ok(still.includes(`viewBox="0 0 ${clip.w} ${clip.h}"`));
      assert.match(still, /<path /);
      assert.doesNotMatch(still, /NaN|<script|<image|href=/);
    }
    assert.deepEqual(seen, new Set(Object.keys(clips)));
  }
});

test('website styles use the Paper collection in both themes', () => {
  const load = (name) => readFileSync(new URL(name, site), 'utf8');
  const tokens = load('paper.css');
  const styles = ['site.css', 'features.css', 'home.css', 'launch.css', 'weight.css'].map(load).join('\n');
  assert.match(styles, /font-weight:100 700;[^}]*anuphan-variable\.ttf/);
  assert.doesNotMatch(styles, /#[0-9a-f]{3,8}\b/i, 'Choose a Paper token for UI colors');
  const definitions = new Set(
    Array.from((tokens + styles).matchAll(/(--[\w-]+)\s*:/g), (m) => m[1]),
  );
  for (const [, name] of (tokens + styles).matchAll(/var\(\s*(--[\w-]+)/g)) {
    if (name === '--q' || name === '--n') continue;
    assert.ok(definitions.has(name), 'Unresolved CSS variable ' + name);
  }
  for (const mode of ['light', 'dark']) {
    for (const [role, token] of Object.entries({
      paper: 'surface-canvas', ink: 'content-primary', mut: 'content-secondary',
      plate: 'card', hair: 'border-subtle', brand: 'action-primary', accent: 'content-accent',
    })) {
      assert.ok(styles.includes('--' + role + ':var(--color-' + token + '-' + mode + '-mode)'));
    }
  }
});

test('both guides expose the same topics, bilingual screenshots and working demo links', () => {
  const html = (file) => readFileSync(new URL(file, site), 'utf8');
  const records = [];
  for (const prefix of ['', 'en/']) {
    const locale = prefix ? 'en' : 'th';
    const guide = html(prefix + 'features/index.html');
    assert.match(html(prefix + 'index.html'), /href="features\/"/);
    assert.match(guide, /<a href="[^"]*features\/" class="plain" aria-current="page"/);
    const chapters = [...guide.matchAll(/<article class="guide-chapter" id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
    assert.equal(chapters.length, 12);
    const ids = chapters.map(([, id]) => id);
    assert.equal(new Set(ids).size, ids.length);
    const shots = [];
    for (const [, id, chapter] of chapters) {
      assert.ok(guide.includes('href="#' + id + '"'));
      assert.ok(chapter.includes('<h3>'));
      const screens = [...chapter.matchAll(/<picture data-screen>([\s\S]*?)<\/picture>/g)];
      assert.ok(screens.length >= 2, id);
      for (const [, pair] of screens) {
        const [, dark] = pair.match(/srcset="([^"]+)"/);
        const [, day] = pair.match(/src="([^"]+)"/);
        assert.match(pair, /alt="[^"]+"/);
        assert.ok(day.includes('-' + locale + '-day.'));
        assert.equal(dark, day.replace('-day.', '-dark.'));
        shots.push(day.split('/').at(-1).split('-' + locale + '-')[0]);
      }
    }
    assert.equal(shots.length, 77);
    assert.equal([...guide.matchAll(/<h3>/g)].length, 61);
    for (const [id] of createDemo(locale, './').demos()) assert.ok(guide.includes('#kw-' + id));
    assert.ok(html('sitemap.xml').includes('/kintaorai-site/' + prefix + 'features/'));
    records.push({ ids, shots });
  }
  assert.deepEqual(records[0], records[1]);
});

test('launch pages keep the highlights, cards and full reading view in sync', () => {
  for (const prefix of ['', 'en/']) {
    const page = readFileSync(new URL(prefix + 'features/index.html', site), 'utf8');
    const cards = [...page.matchAll(/class="kn-piece (lead|minor)"/g)];
    assert.equal(cards.length, 12);
    assert.equal(cards.filter(([, role]) => role === 'lead').length, 4);
    assert.equal((page.match(/class="kn-group"/g) || []).length, 4);
    assert.equal((page.match(/fetchpriority="high"/g) || []).length, 3);
    assert.match(page, /data-do="watch"/);
    assert.match(page, /data-do="toggle"/);
    assert.match(page, /data-do="forward"/);
    assert.match(page, /href="#all-features"/);
    assert.match(page, /href="[^"]*#install"/);
    assert.doesNotMatch(page, /data:image\/|data:font\//);
    const keys = [...page.matchAll(/data-screen-key="([^"]+)"/g)].map(([, k]) => k);
    assert.equal(new Set(keys).size, 77);
    for (const [, key] of page.matchAll(/data-key="([^"]+)"/g)) {
      assert.ok(keys.includes(key), 'Missing gallery source for ' + key);
    }
    for (const [, cover, body] of page.matchAll(/data-cover="([^"]+)">([\s\S]*?)<\/article>/g)) {
      assert.ok(body.includes('data-screen-key="' + cover + '"'), 'Wrong chapter for ' + cover);
    }
  }
});

test('all public pages share one topic menu with real, localized chapter links', () => {
  for (const prefix of ['', 'en/']) {
    const guide = new URL(prefix + 'features/index.html', site);
    const articles = readFileSync(guide, 'utf8');
    const ids = [...articles.matchAll(/<article class="guide-chapter" id="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(ids.length, 12);
    for (const route of ['', 'features/', 'privacy/', 'faq/']) {
      const page = new URL(prefix + route + 'index.html', site);
      const html = readFileSync(page, 'utf8');
      assert.equal(html.split('class="kn-bar"').length - 1, 1);
      assert.equal(html.split('id="theme"').length - 1, 1);
      const menu = html.match(/<div class="kn-links">(.+?)<\/div>/)[1];
      const targets = [...menu.matchAll(/href="([^"]+)"/g)].map((m) => new URL(m[1], page));
      assert.deepEqual(targets.map((url) => url.hash.slice(1)), ids);
      for (const url of targets) assert.equal(new URL('./', url).href, new URL('./', guide).href);
      if (route !== 'features/') {
        assert.match(html, /launch\.css\?/);
        assert.match(html, /class="[^"]*ribbon"/);
        assert.equal(html.split('class="kn-other kn-demos"').length - 1, 1);
      }
    }
  }
});

test('the shared ribbon matches the feature tour illustration', () => {
  const source = readFileSync(new URL('../src/feature-silk.svg', site), 'utf8');
  const graphic = readFileSync(new URL('assets/feature-silk.svg', site), 'utf8');
  assert.equal(graphic.replace(' xmlns="http://www.w3.org/2000/svg"', ''), source);
});

test('the homepage and guide load the same Android captures at their native dimensions', () => {
  for (const locale of ['th', 'en']) {
    const base = new URL(locale === 'en' ? 'en/' : './', site);
    const names = new Map();
    for (const page of ['features/index.html', 'index.html']) {
      const location = new URL(page, base);
      const html = readFileSync(location, 'utf8');
      for (const [, pair] of html.matchAll(/<picture data-screen[^>]*>([\s\S]*?)<\/picture>/g)) {
        const [, source] = pair.match(/srcset="([^"]+)"/);
        const [, image] = pair.match(/src="([^"]+)"/);
        assert.equal(source, image.replace('-day.', '-dark.'));
        const [, width, height] = pair.match(/width="(\d+)" height="(\d+)"/);
        for (const path of [image, source]) {
          const file = new URL(path, location);
          if (!file.pathname.includes('/assets/screens/')) continue;
          if (page === 'index.html' || names.has(file.pathname)) {
            assert.equal(file.search, names.get(file.pathname), file.pathname);
          }
          names.set(file.pathname, file.search);
          const data = readFileSync(file);
          assert.equal(data.toString('ascii', 12, 16), 'VP8L', path);
          const dimensions = data.readUInt32LE(21);
          assert.equal((dimensions & 0x3fff) + 1, Number(width), path);
          assert.equal(((dimensions >>> 14) & 0x3fff) + 1, Number(height), path);
        }
      }
    }
    assert.equal(names.size, 150);
  }
});

test('weight plans and onboarding previews use matched screen pairs for both languages', () => {
  for (const locale of ['th', 'en']) {
    for (const [route, id, count] of [['', 'plans', 3], ['features/', 'start', 4]]) {
      const path = (locale === 'en' ? 'en/' : '') + route + 'index.html';
      const html = readFileSync(new URL(path, site), 'utf8');
      const example = html.split('<section id="kw-' + id + '"')[1].split('</section>')[0];
      assert.equal(example.match(/<picture data-screen/g)?.length, count);
      assert.equal(example.match(/<button class="cursor-interaction"/g)?.length, count);
      assert.equal(example.match(/aria-pressed="true"/g)?.length, 1);
      for (const tone of ['day', 'dark']) assert.equal(example.split('-' + locale + '-' + tone + '.webp').length - 1, count);
      assert.ok(html.includes('weight.js?'));
      assert.ok(html.includes('weight.css?'));
      assert.ok(html.includes(route ? 'href="#goals"' : 'href="features/#kw-start"'));
      assert.doesNotMatch(html, /Target weight doesn’t affect|A target weight won’t|น้ำหนักเป้าหมายไม่ได้เปลี่ยนแคลอรี/);
    }
  }
});

test('the recap demo opens both current galleries in its own language', () => {
  for (const prefix of ['', 'en/']) {
    const home = readFileSync(new URL(prefix + 'index.html', site), 'utf8');
    const guide = readFileSync(new URL(prefix + 'features/index.html', site), 'utf8');
    for (const [id, screens] of [
      ['recaps', ['day', 'week-explorer', 'spending-month', 'saved', 'insights', 'cost']],
      ['progress', ['badges', 'collection', 'first', 'badge-note', 'records', 'record-lunch', 'streak', 'milestones']],
    ]) {
      assert.ok(home.includes('href="features/#' + id + '"'));
      const chapter = guide.split('<article class="guide-chapter" id="' + id + '"')[1].split('</article>')[0];
      assert.deepEqual([...chapter.matchAll(/data-screen-key="([^"]+)"/g)].map((m) => m[1]), screens);
    }
    const recap = home.split('id="kw-recaps"')[1].split('</section>')[0];
    assert.ok(recap.includes('id="sample-recap"'));
    assert.equal(recap.match(/<div\b/g).length, recap.match(/<\/div>/g).length);
    assert.ok(home.includes('class="match-title"'));
  }
});

test('Home shows only the logged unit and retains a weight when the browser tab restores', () => {
  for (const lang of ['th','en']) {
    const d=createDemo(lang,'./');
    d.s.choice=0; d.s.byGram=true; d.s.qty=0.5; d.savePortion();
    const row=demo=>demo.phone().split('<div class="meal-food">')[3].split('class="food-detail"><span>')[1].split('</span>')[0];
    assert.equal(row(d),lang==='en'?'152 g':'152 ก.');
    const next=createDemo(lang,'./');
    next.restore(d.snapshot());
    assert.equal(row(next),row(d));
    next.setFood(0,0); next.setFood(0,1);
    assert.ok(next.phone().includes(lang==='en'?'<span>1 plate</span>':'<span>1 จาน</span>'));
  }
});
test('Calendar uses only synthetic daily totals, with links in both guides',async()=>{
  const {days}=await import('../docs/sample-days.js');
  assert.equal(Object.keys(days).length,366);
  assert.deepEqual(days['2026-12-27'],[2009,262,104,243,67,4]);
  for(const [date,row] of Object.entries(days)){
    assert.equal(new Date(date).toISOString().slice(0,10),date);
    assert.equal(row.length,6);
    assert.ok(row.every(x=>Number.isInteger(x)&&x>=0));
  }
  for(const prefix of ['','en/']){
    assert.ok(readFileSync(new URL(prefix+'features/index.html',site),'utf8').includes('#kw-calendar'));
    assert.ok(readFileSync(new URL(prefix+'index.html',site),'utf8').includes('id="kw-calendar"'));
  }
});

test('The calendar softens the page independently of the frosted sheet', () => {
  const css = readFileSync(new URL('month.css', site), 'utf8');
  assert.match(css, /\.mc-dim\s*\{[^}]*backdrop-filter:\s*blur\(6px\)/);
  assert.match(css, /\.mc-panel\s*\{[^}]*backdrop-filter:\s*blur\(22px\) saturate\(160%\)/);
});
