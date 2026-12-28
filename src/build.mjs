import {mkdirSync, writeFileSync} from 'node:fs';
import {createDemo} from '../docs/demo.js';
import {sections} from './info.mjs';

const origin='https://theeraparp.github.io/kintaorai-site/';
const out=new URL('../docs/',import.meta.url);
const path=(lang,page)=>(lang==='th'?'':'en/')+(page==='home'?'':page+'/');
const pages=['home','faq','privacy'];
const langs=['th','en'];
const topicIDs=['device','health','photos','internet','reminders','backup','deletion','website','contact'];
const logo=createDemo('th','./').logo.replace('aria-hidden="true"','xmlns="http://www.w3.org/2000/svg"').replace('var(--leg)','#351108');
writeFileSync(new URL('assets/icon.svg',out),logo);

function render(lang,page){
  const dir=path(lang,page);
  const base='../'.repeat(dir.split('/').length-1)||'./';
  const other=lang==='th'?'en':'th';
  const {t,icon,brand,logo,android,balance,market,img}=createDemo(lang,base);
  const {faq,privacy,policyDetails,paras}=sections(t);
  const url=(p,l=lang)=>base+path(l,p);
  const labels={
    home:t('หน้าแรก','Home'),
    privacy:t('นโยบายความเป็นส่วนตัว','Privacy policy'),
    faq:t('คำถามที่พบบ่อย','Frequently asked questions')
  };
  const short={...labels,faq:t('คำถามที่พบบ่อย','FAQ'),privacy:t('ความเป็นส่วนตัว','Privacy')};
  const titles={
    home:t('กินเท่าไหร่ • KinTaoRai จดมื้ออาหาร แคลอรี และค่าใช้จ่าย','KinTaoRai • Food diary and meal budget'),
    faq:labels.faq+' | '+brand(),
    privacy:labels.privacy+' | '+brand()
  };
  const desc={
    home:t('จดอาหาร แคลอรี สารอาหาร และค่าใช้จ่ายในแต่ละวันได้ในที่เดียว ใช้งานแบบออฟไลน์ได้ ไม่ต้องสมัครสมาชิก','Track meals, calories, macros and your food budget in one place. Try logging lunch and see the totals change. The Android app works offline without an account.'),
    faq:t('เรื่องที่ควรรู้ก่อนจดมื้อแรกกับกินเท่าไหร่','A few things to know before you log your first meal.'),
    privacy:t('มื้ออาหารของคุณเก็บไว้ในโทรศัพท์ คุณเลือกเองว่าจะแชร์อะไร','Your diary stays on your phone. You choose what to share.')
  };
  const nav=pages.map(p=>'<a href="'+url(p)+'" data-do="'+p+'"'+(p===page?' aria-current="page"':'')+(p==='home'&&page==='privacy'?' class="mobileback"':'')+'>'+short[p]+'</a>').join('');
  const footerLinks=(page==='home'?['faq','privacy']:page==='privacy'?['faq','home']:['home','privacy'])
    .map(p=>'<a href="'+url(p)+'">'+(p==='privacy'?labels[p]:short[p])+'</a>').join('\n');
  function info(){
    const isFaq=page==='faq';
    const top='<div class="subhead"><div><div class="eyebrow">'+icon(isFaq?'book':'shield')+(isFaq?t('เริ่มใช้งาน','Getting started'):t('KinTaoRai · แอป Android และเว็บไซต์','KinTaoRai · Android app and website'))+'</div><h1 class="title">'+labels[page]+'</h1><p class="desc">'+desc[page]+'</p></div>'+img(isFaq?'morning':'startLog')+'</div>';
    if(isFaq){
      const questions=faq().map((x,i)=>'<details name="help" '+(i===0?'open':'')+'><summary>'+icon(x[0])+'<span>'+x[1]+'</span>'+icon('down')+'</summary><div class="article">'+paras(x)+'</div></details>').join('\n');
      return '<div class="info">'+top+'<div class="folds">'+questions+'</div></div>';
    }
    const details=policyDetails().map(([term,value])=>'<div><dt>'+term+'</dt><dd>'+value+'</dd></div>').join('');
    const topics=privacy();
    const anchors=topics.map((x,i)=>'<a href="#'+topicIDs[i]+'">'+icon(x[0])+'<span>'+x[1]+'</span>'+icon('next')+'</a>').join('\n');
    const articles=topics.map((x,i)=>'<article id="'+topicIDs[i]+'" class="article topic"><span class="stamp">'+icon(x[0])+x[1]+'</span><h2>'+x[2]+'</h2>'+paras(x)+'</article>').join('\n');
    return '<div class="info">'+top+'<dl class="policy-details">'+details+'</dl><div class="pgrid"><nav class="pnav" aria-label="'+t('หัวข้อในนโยบาย','Policy topics')+'">'+anchors+'</nav><div class="topics">'+articles+'<div class="next"><a href="#top">'+icon('left')+t('กลับด้านบน','Back to top')+'</a></div></div></div></div>';
  }
  const html=`<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="color-scheme" content="light dark">
  <meta name="referrer" content="no-referrer">
  <meta name="description" content="${desc[page]}">
  <title>${titles[page]}</title>
  <link rel="canonical" href="${origin+dir}">
  ${[...langs,'x-default'].map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+origin+path(l==='x-default'?'th':l,page)+'">').join('\n  ')}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="KinTaoRai">
  <meta property="og:locale" content="${t('th_TH','en_US')}">
  <meta property="og:title" content="${titles[page]}">
  <meta property="og:description" content="${desc[page]}">
  <meta property="og:url" content="${origin+dir}">
  <meta property="og:image" content="${origin}assets/mascot.png">
  <meta property="og:image:alt" content="${t('มาสคอตกินเท่าไหร่','KinTaoRai rice bowl mascot')}">
  <link rel="icon" type="image/svg+xml" href="${base}assets/icon.svg">
  <link rel="apple-touch-icon" href="${base}assets/mascot.png">
  <link rel="preload" href="${base}assets/anuphan-700.ttf" as="font" type="font/ttf" crossorigin>
  <script src="${base}theme.js"></script>
  <link rel="stylesheet" href="${base}site.css">
${page==='home'?'<script type="module" src="'+base+'interactive.js"></script>':''}
</head>
<body id="top">
  <div class="kw" lang="${lang}" data-base="${base}">
    <div class="page">
      <header class="head">
        <a class="word row" href="${url('home')}" aria-label="${t('กินเท่าไหร่ หน้าหลัก','KinTaoRai home')}">${logo}${brand()}</a>
        <nav class="links row" aria-label="${t('เมนูหลัก','Main menu')}">${nav}</nav>
        <div class="settings row">
          <a href="${url(page,other)}" lang="${other}" hreflang="${other}" aria-label="${t('English','ภาษาไทย')}">${icon('globe')}${t('EN','ไทย')}</a>
          <button type="button" id="theme" aria-label="${t('โหมดมืด','Dark mode')}" aria-pressed="false">${icon('moon')}${icon('sun')}</button>
        </div>
      </header>
      <main>${page==='home'?'<div id="daily">'+balance()+'</div>'+market():info()}</main>
      <footer class="foot">
        <span>${android}${t('ใช้ฟรีบน Android เร็ว ๆ นี้','Coming soon · Free on Android')}</span>
        ${footerLinks}
      </footer>
    </div>
  </div>
</body>
</html>\n`;
  mkdirSync(new URL(dir,out),{recursive:true});
  writeFileSync(new URL(dir+'index.html',out),html);
}
for(const lang of langs) for(const page of pages) render(lang,page);
writeFileSync(new URL('sitemap.xml',out),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+langs.flatMap(l=>pages.map(p=>'  <url><loc>'+origin+path(l,p)+'</loc></url>')).join('\n')+'\n</urlset>\n');
