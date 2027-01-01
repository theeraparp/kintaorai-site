import { topics, screenSource } from './features.mjs';

// Static markup also exposes the primary example and chapter link without scripts.
export function weightStory({ lang, t, base, setup = false }) {
  const screens = topics(t).find(chapter => chapter.id === 'goals').screens;
  function picture([key, , , alt], i) {
    const screen = screens.find(([id]) => id === key);
    const src = tone => screenSource(screen, base, lang, tone);
    return `<picture data-screen${i === first ? '' : ' hidden'}><source media="(prefers-color-scheme:dark)" srcset="${src('dark')}"><img alt="${alt}" loading="lazy" width="${screen[2]}" height="${screen[3]}" src="${src('day')}"></picture>`;
  }
  const options = setup ? [
    ['start-welcome', t('ให้แอปคำนวณ', 'Estimate'),
      t('ใส่ข้อมูลร่างกายและกิจกรรมที่ทำเป็นประจำ แล้วดูเป้าแคลอรีและสารอาหารก่อนบันทึก', 'Use your measurements and usual activity to estimate daily targets. Review the numbers before saving.'),
      t('หน้าเริ่มต้น เลือกให้แอปคำนวณเป้าหมาย', 'Welcome screen with Calculate my goals selected')],
    ['start-manual', t('ตั้งเป้าเอง', 'My numbers'),
      t('มีตัวเลขในใจอยู่แล้วใช่ไหม ใส่เป้าแคลอรีและสารอาหารเองได้เลย โดยไม่ต้องกรอกส่วนสูงหรือน้ำหนัก', 'Already have targets? Enter calories and macros directly. You can leave out your height and weight.'),
      t('ตั้งเป้าแคลอรีและสารอาหารเอง', 'Manual daily calorie and macro targets')],
    ['start-budget', t('ตั้งแค่งบ', 'Budget'),
      t('เลือกงบค่าอาหารต่อวัน แล้วเริ่มจดว่าจ่ายไปเท่าไหร่ โดยไม่ต้องตั้งเป้าแคลอรี', 'Set a daily food budget and log what you spend. You can leave calorie goals off.'),
      t('ตั้งงบค่าอาหารต่อวัน', 'Daily food budget without nutrition targets')],
    ['start-skip', t('ข้ามไปก่อน', 'Skip'),
      t('ข้ามไปจดมื้อแรกได้เลย วันไหนพร้อมค่อยกลับมาตั้งเป้าในโปรไฟล์', 'Go straight to your first meal. You can set goals later in Profile.'),
      t('หน้าแรกเมื่อข้ามการตั้งค่า', 'Home with no goals set')],
  ] : [
    ['weight-target', t('เป้าหมาย', 'Goal'),
      t('เลื่อนเลือกน้ำหนักเป้าหมาย ถ้าอยากลดหรือเพิ่มน้ำหนัก ก็เลือกได้เลยว่าอยากเปลี่ยนสัปดาห์ละเท่าไหร่', 'Slide to your target weight. If you want to lose or gain, choose your weekly pace on the same screen.'),
      t('เลือกน้ำหนักเป้าหมายและจำนวนกิโลกรัมต่อสัปดาห์', 'Target weight and weekly pace on one screen')],
    ['weight-trend', t('แนวโน้ม', 'Progress'),
      t('ชั่งวันไหนก็จดวันนั้น ดูแนวโน้มน้ำหนักย้อนหลังได้ทั้งรายสัปดาห์และรายเดือน พร้อมดูว่าอีกเท่าไหร่จะถึงเป้า', 'Log your weight whenever you like. See the trend over weeks or months and how far you are from your goal.'),
      t('กราฟน้ำหนักตัวอย่าง จาก 100 เหลือ 95.8 กก. เป้าหมาย 90 กก.', 'Sample weight trend from 100 to 95.8 kg with a 90 kg goal')],
    ['weight-review', t('ปรับแผน', 'Updates'),
      t('ให้แอปดูแนวโน้มทุกสัปดาห์แล้วปรับเป้าแคลอรีและสารอาหารให้ หรือเลือกใช้เป้าเดิมจนกว่าจะเปลี่ยนเอง', 'Adaptive checks your trend weekly and can adjust calories and macros. Prefer to choose when they change? Select Fixed.'),
      t('ตัวอย่างการปรับเป้ารายสัปดาห์พร้อมปุ่มยกเลิกการปรับ', 'Sample weekly calorie adjustment with an option to undo')],
  ];
  const first = setup ? 0 : 1;
  const id = setup ? 'kw-start' : 'kw-plans';
  const title = setup ? t(['เริ่มได้ 4 แบบ', 'เลือกแบบที่ใช่'], ['Four ways', 'to get started.']) :
    t(['น้ำหนักเปลี่ยน', 'แผนก็ปรับตามได้'], ['Your weight changes.', 'Your plan can too.']);
  const group = setup ? t('เริ่มใช้งาน', 'Getting started') : t('แผนน้ำหนัก', 'Weight plans');
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
  const glyph = setup ? '<path d="M4 20V14H10V8H16V3H21M4 8 9 3M4 3H9V8"/>' :
    '<path d="M2 13h5l3-9 4 16 3-10 2 3h3"/>';
  return `<section id="${id}" class="wp-stage" data-index="${first}" aria-labelledby="${id}-title">
    <div class="wp-story">
      <div class="wp-label"><svg viewBox="0 0 24 24" aria-hidden="true">${glyph}</svg>${group}</div>
      <h2 id="${id}-title">${title[0]}<br><em>${title[1]}</em></h2>
      <div class="wp-switch" role="group" aria-label="${group}" hidden>
        ${options.map(([,label],i)=>`<button class="cursor-interaction" type="button" aria-pressed="${i===first}" aria-controls="${id}-copy ${id}-phone">${label}</button>`).join('')}
      </div>
      <div id="${id}-copy" class="wp-copy" aria-live="polite" aria-atomic="true">
        ${options.map(([, ,copy],i)=>`<p${i===first?'':' aria-hidden="true"'}>${copy}</p>`).join('')}
      </div>
      <a class="wp-link" ${setup?'href="#goals" data-do="topic" data-i="6"':'href="features/#kw-start"'}>${setup?t('ดูวิธีตั้งค่าแผนน้ำหนัก','Explore weight plans'):t('ดูวิธีเริ่มใช้งาน','See how to get started')}${arrow}</a>
    </div>
    <div class="wp-visual">
      <div class="wp-silk"></div>
      <button type="button" class="wp-device" id="${id}-phone" aria-label="${t('ขยายหน้าจอตัวอย่าง','Enlarge example screen')}" aria-haspopup="dialog" disabled>
        ${options.map(picture).join('')}
      </button>
      <img class="wp-friend" loading="lazy" src="${base}assets/motion/${setup?'morning':'next-step'}.svg" alt="">
      <svg class="wp-gleam" aria-hidden="true" viewBox="0 0 74 78"><path d="M30 8Q32 39 59 43Q32 46 30 77Q27 47 0 43Q27 39 30 8M62 0Q63 14 74 16Q63 17 62 31Q60 17 49 16Q60 14 62 0"/></svg>
    </div>
    <dialog class="wp-view" aria-label="${t('หน้าจอตัวอย่าง','Example screen')}">
      <button type="button" class="wp-close cursor-interaction" aria-label="${t('ปิด','Close')}">×</button>
    </dialog>
  </section>`;
}
