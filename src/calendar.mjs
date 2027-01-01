// The website shows an interactive design preview using only a synthetic diary.
export function calendarStory({t,base,icon}) {
  const nav = (cls, glyph, label) => `<button type="button" class="mc-${cls}" aria-label="${label}">${icon(glyph)}</button>`;
  return `<section id="kw-calendar" class="mc-stage" aria-labelledby="mc-title" hidden>
    <div class="mc-copy">
      <div class="mc-mark">${icon('time')} ${t('ลองใช้ปฏิทินใหม่','Calendar preview')}</div>
      <h2 id="mc-title">${t('วันนั้น','What did you')}<br><em>${t('จ่ายไปเท่าไหร่','spend that day?')}</em></h2>
      <p>${t('ลองเลือกวันที่เพื่อดูค่าอาหาร แคลอรี และสารอาหารของวันนั้น ปัดซ้ายหรือขวาเพื่อเปลี่ยนเดือน','Pick a date to see that day’s spending, calories and macros. Swipe or use the arrows to change months.')}</p>
      <p class="mc-note">${t('ตัวอย่างจากบันทึกจำลอง ม.ค. 2569 – ม.ค. 2570','Sample diary · Jan 2026 to Jan 2027')}</p>
      <a class="mc-more" href="features/#recaps">${t('ดูสรุปแบบอื่น','Explore more recaps')}${icon('right')}</a>
    </div>
    <div class="mc-device">
      <div class="mc-content">
        <div class="mc-top"><span><img src="${base}assets/mascot.png" width="29" height="29" alt="">${t('สรุป','Recap')}</span>
        <button type="button" class="mc-trigger" aria-controls="mc-panel" aria-label="${t('เปิดปฏิทิน','Open calendar')}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/></svg></button></div>
        <button type="button" class="mc-date" aria-controls="mc-panel"><span></span>${icon('down')}</button>
        <div class="mc-receipt" aria-live="polite">
          <div class="mc-summary"><div><strong>${t('สรุปประจำวัน','Daily Recap')}</strong><div class="mc-energy"><b></b> kcal</div><span class="mc-cost"></span><small class="mc-meals"></small></div><img alt="" width="84" height="84" loading="lazy" src="${base}assets/motion/receipt-keeper.svg"></div>
          <div class="mc-macros">${[t('โปรตีน','Protein'),t('คาร์บ','Carbs'),t('ไขมัน','Fat')].map(label=>`<div>${label}<b></b></div>`).join('')}</div>
        </div>
        <button type="button" class="mc-reopen" aria-controls="mc-panel">${t('เลือกวันอื่น','Pick another date')}</button>
      </div>
      <div class="mc-dim"></div>
      <div class="mc-panel" id="mc-panel" role="group" aria-label="${t('เลือกวันที่','Choose date')}">
        <div class="mc-grip"></div>
        <div class="mc-head"><div><strong aria-live="polite"></strong><button type="button" class="mc-jump" hidden>${icon('reset')}<span></span></button></div>
          ${nav('prev','next',t('เดือนก่อนหน้า','Previous month'))}${nav('next','next',t('เดือนถัดไป','Next month'))}${nav('close','close',t('ปิดปฏิทิน','Close calendar'))}</div>
        <div class="mc-week" aria-hidden="true">${t(['อา','จ','อ','พ','พฤ','ศ','ส'],['Su','Mo','Tu','We','Th','Fr','Sa']).map(w=>`<span>${w}</span>`).join('')}</div>
        <div class="mc-days"></div>
      </div>
    </div>
  </section>`;
}
