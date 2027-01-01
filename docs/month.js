import { days } from './sample-days.js';

const section = document.querySelector('#kw-calendar');
if (section) {
  const get = s => section.querySelector(s);
  const th = document.documentElement.lang.startsWith('th');
  const format = options => new Intl.DateTimeFormat(th ? 'th-TH-u-ca-buddhist-nu-latn' : 'en-US', { timeZone:'UTC', ...options });
  const month = format({year:'numeric',month:'long'});
  const full = format({weekday:'long', year:'numeric',month:'long',day:'numeric'});
  const short = format({year:'numeric',month:'short',day:'numeric'});
  const number = new Intl.NumberFormat('en-US');
  const grid = get('.mc-days');
  const panel = get('.mc-panel');
  const jump = get('.mc-jump');
  const dates = Object.keys(days).sort();
  const key = date => date.toISOString().slice(0,10);
  const asDate = id => new Date(id+'T12:00:00Z');
  const start = d => Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1, 12);
  const min = start(asDate(dates[0])), max = start(asDate(dates.at(-1)));
  let chosen = '2026-12-27';
  try {
    const saved = sessionStorage.getItem('kin-example-day');
    if (dates.includes(saved)) chosen = saved;
  } catch {}
  let page = start(asDate(chosen));
  function receipt() {
    const [energy,cost,p,c,f,count] = days[chosen];
    get('.mc-date span').textContent = full.format(asDate(chosen));
    get('.mc-energy b').textContent = number.format(energy);
    get('.mc-cost').textContent = th ? 'ใช้ไป '+cost+' THB · งบ 300 THB' : cost+' THB spent · 300 THB budget';
    get('.mc-meals').textContent = th ? count+' มื้อที่บันทึก' : count+(count===1?' meal logged':' meals logged');
    get('.mc-macros').querySelectorAll('b').forEach((item,i)=>item.textContent=[p,c,f][i]+(th?' ก.':' g'));
  }
  function render() {
    const first = new Date(page);
    const last = new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,0)).getUTCDate();
    const offset = first.getUTCDay();
    get('.mc-head strong').textContent = month.format(first);
    get('.mc-prev').disabled = page===min;
    get('.mc-next').disabled = page===max;
    jump.hidden = page===start(asDate(chosen));
    jump.querySelector('span').textContent=short.format(asDate(chosen));
    grid.replaceChildren();
    grid.style.gridTemplateRows='repeat('+Math.ceil((last+offset)/7)+',1fr)';
    for(let n=1;n<=last;n++) {
      const date=new Date(page);
      date.setUTCDate(n);
      const id=key(date);
      const day=document.createElement('button');
      day.type='button';
      day.dataset.day=id;
      day.setAttribute('aria-label',full.format(date));
      day.setAttribute('aria-pressed',String(id===chosen));
      day.disabled=!days[id];
      if(n===1)day.style.gridColumnStart=offset+1;
      day.tabIndex=-1;
      day.textContent=n;
      grid.append(day);
    }
    (grid.querySelector('[aria-pressed=true]') || grid.querySelector(':enabled')).tabIndex=0;
  }
  function move(step) {
    const at=new Date(page);
    at.setUTCMonth(at.getUTCMonth()+step);
    page=Math.max(min,Math.min(max,+at));
    render();
  }
  function show(open,focus=true) {
    get('.mc-content').inert=open;
    panel.hidden=!open;
    get('.mc-dim').hidden=!open;
    section.querySelectorAll('[aria-controls=mc-panel]').forEach(el=>el.setAttribute('aria-expanded',String(open)));
    if(open) {page=start(asDate(chosen));render();}
    if(focus)(open?grid.querySelector('[tabindex="0"]'):get('.mc-date')).focus({preventScroll:true});
  }
  grid.addEventListener('keydown',event=>{
    const step={ArrowRight:1,ArrowLeft:-1,ArrowDown:7,ArrowUp:-7}[event.key];
    if(!step)return;
    event.preventDefault();
    const next=asDate(event.target.dataset.day);
    next.setUTCDate(next.getUTCDate()+step);
    if(!days[key(next)])return;
    if(page!==start(next)){page=start(next);render();}
    grid.querySelector('[tabindex="0"]').tabIndex=-1;
    const nextCell=grid.querySelector('[data-day="'+key(next)+'"]');
    nextCell.tabIndex=0;
    nextCell.focus({preventScroll:true});
  });
  section.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!panel.hidden){e.preventDefault();show(false);}
  });
  let press,ignoreClick=false;
  panel.addEventListener('pointerdown',e=>{press=[e.clientX,e.clientY,e.target.closest('.mc-head,.mc-grip')];ignoreClick=false;});
  panel.addEventListener('pointercancel',()=>{press=null;});
  panel.addEventListener('pointerup',e=>{
    if(!press)return;
    const dx=e.clientX-press[0],dy=e.clientY-press[1];
    if(Math.abs(dx)>38 && Math.abs(dx)>Math.abs(dy)*1.4){move(dx>0?-1:1);ignoreClick=true;}
    else if(press[2] && dy>45 && dy>Math.abs(dx)*1.4){show(false);ignoreClick=true;}
    press=null;
  });
  get('.mc-device').addEventListener('click',e=>{
    if(ignoreClick&&e.detail){ignoreClick=false;return;}
    const b=e.target.closest('button');
    if(!b){if(e.target.closest('.mc-dim'))show(false);return;}
    if(b.dataset.day){
      chosen=b.dataset.day;
      try{sessionStorage.setItem('kin-example-day',chosen);}catch{}
      receipt();show(false);
    }else if(b.matches('.mc-prev,.mc-next')){
      move(b.matches('.mc-prev')?-1:1);
      if(b.disabled)jump.focus({preventScroll:true});
    }else if(b===jump)show(true);
    else show(!b.matches('.mc-close'));
  });
  receipt();show(true,false);section.hidden=false;
}
