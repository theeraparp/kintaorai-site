import {createDemo} from './demo.js';
const frame=document.querySelector('.kw');
const {s,market,icon,phone,balance}=createDemo(document.documentElement.lang,frame.dataset.base);
function updateLunch(){
  const frag=document.createElement('template');
  frag.innerHTML=market();
  const get=sel=>frame.querySelector(sel);
  get('.menu').querySelectorAll('button').forEach((b,i)=>{
    const on=s.foods.includes(i);
    if(b.getAttribute('aria-pressed')!==String(on)){
      b.setAttribute('aria-pressed',String(on));
      b.querySelector('.add').innerHTML=icon(on?'check':'plus');
    }
  });
  for(const sel of ['.ticket .items','.ticket .total'])get(sel).replaceChildren(...frag.content.querySelector(sel).childNodes);
  get('.ticket .clear').disabled=!s.foods.length;
  get('.preview-content').innerHTML=phone();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    get('.total .money').animate([{transform:'scale(1.09)'},{transform:'scale(1)'}],{duration:200,easing:'ease-out'});
  }
}

const key='kintaorai-site:demo';
function remember(){
  try {sessionStorage.setItem(key,JSON.stringify({shot:s.shot,foods:s.foods}))}catch {}
}
function showDaily(animate=false){
  const active=document.activeElement?.dataset?.do;
  const daily=document.getElementById('daily');
  daily.innerHTML=balance();
  if(animate){
    daily.querySelector('.preview-content').classList.add('live');
    if(active==='shot'+s.shot)daily.querySelector('[data-do="shot'+s.shot+'"]').focus({preventScroll:true});
  }
}
function restore(){
  let saved;
  try {saved=JSON.parse(sessionStorage.getItem(key))}catch {}
  if(!saved||!Array.isArray(saved.foods)||![0,1,2].includes(saved.shot))return;
  const foods=[...new Set(saved.foods.filter(i=>Number.isInteger(i)&&i>=0&&i<6))];
  if(s.shot===saved.shot&&String(foods)===String(s.foods))return;
  s.shot=saved.shot;
  s.foods=foods;
  showDaily();
  updateLunch();
}
restore();
window.addEventListener('pageshow',restore);
frame.addEventListener('click',e=>{
  const target=e.target.closest('button[data-do]');
  if(!target||target.disabled)return;
  const action=target.dataset.do;
  if(action.startsWith('shot')){
    const next=Number(action.slice(-1));
    if(next===s.shot)return;
    s.shot=next;
    showDaily(true);
  }else{
    if(action==='clear')s.foods=[];
    else if(action.startsWith('food')){
      const id=Number(action.slice(-1));
      s.foods=s.foods.includes(id)?s.foods.filter(i=>i!==id):[...s.foods,id];
    }else return;
    updateLunch();
    if(action==='clear'&&e.detail===0)frame.querySelector('.menu button').focus({preventScroll:true});
  }
  remember();
});
