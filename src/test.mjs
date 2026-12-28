import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {createDemo} from '../docs/demo.js';

const site=new URL('../docs/',import.meta.url);
for(const lang of ['th','en']){
  const prefix=lang==='en'?'en/':'';
  for(const path of ['','faq/','privacy/']){
    const page=new URL(prefix+path+'index.html',site);
    test(lang+' '+(path||'home')+' links and content',()=>{
      const html=readFileSync(page,'utf8');
      assert.ok(html.includes('<html lang="'+lang+'">'));
      assert.equal([...html.matchAll(/<h1 /g)].length,1);
      assert.match(html,/name="viewport"/);
      assert.doesNotMatch(html,/undefined|\[object Object\]|\/Users\/|window\.openai|localhost/);
      if(path==='privacy/') {
        assert.equal([...html.matchAll(/<article /g)].length,9);
        assert.match(html,/GitHub Pages/);
        assert.doesNotMatch(html,/\bdraft\b|ฉบับร่าง|will identify the publisher|เราจะระบุชื่อผู้เผยแพร่/i);
        const date=lang==='th'?'29 ธันวาคม 2569':'29 December 2026';
        assert.ok(html.includes('<time datetime="2026-12-29">'+date+'</time>'));
        for(const block of [html.match(/<dl class="policy-details">([\s\S]*?)<\/dl>/)?.[1],html.match(/<article id="contact"[^>]*>([\s\S]*?)<\/article>/)?.[1]]){
          assert.match(block,/Theeraparp Realmbuppha/);
          assert.ok(block.includes('<a href="mailto:teerpap2538@gmail.com">teerpap2538@gmail.com</a>'));
        }
        assert.match(html,/Gmail/);
        assert.match(html,lang==='th'?/ผู้ควบคุมข้อมูลส่วนบุคคล/:/data controller/);
        assert.ok(html.includes('href="'+(lang==='th'?'../en/privacy/':'../../privacy/')+'"'));
      }
      if(path==='faq/') assert.equal([...html.matchAll(/<details /g)].length,6);
      for(const [,ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
        if(ref.startsWith('#'))assert.ok(html.includes('id="'+ref.slice(1)+'"'),ref);
        else if(ref.startsWith('mailto:'))assert.equal(ref,'mailto:teerpap2538@gmail.com');
        else if(!ref.startsWith('https:')){
          const resolved=new URL(ref.endsWith('/')?ref+'index.html':ref,page);
          assert.ok(resolved.href.startsWith(site.href),ref);
          assert.ok(statSync(resolved).size>0,ref);
        }
      }
    });
  }
  test(lang+' all 64 lunch combinations and daily totals',()=>{
    const demo=createDemo(lang,'./');
    for(let mask=0;mask<64;mask++){
      const foods=[0,1,2,3,4,5].filter(i=>mask&(1<<i));
      demo.s.foods=foods;
      const sum=items=>foods.reduce((total,i)=>total+items[i],0);
      const price=sum([65,10,45,15,12,18]),cal=sum([507,78,5,138,105,125]);
      const receipt=demo.market();
      assert.ok(receipt.includes('class="money">'+price+' THB'));
      assert.ok(receipt.includes('<b>'+cal+' kcal</b>'));
      assert.equal([...receipt.matchAll(/aria-pressed="true"/g)].length,foods.length);
      demo.s.shot=0;
      assert.ok(demo.phone().includes('<b>'+(245-price)+'</b> THB'));
      demo.s.shot=2;
      assert.ok(demo.phone().includes((465+cal).toLocaleString('en-US')+' kcal'));
      for(const shot of [0,1,2]){
        demo.s.shot=shot;
        const html=demo.balance();
        assert.doesNotMatch(html,/undefined|NaN/);
        for(const [,ref] of html.matchAll(/src="([^"]+)"/g))assert.ok(statSync(new URL(ref,site)).size>0);
      }
    }
  });
}
