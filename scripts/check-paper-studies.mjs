import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';
const port=4572,remote=process.env.POCKETFOLD_URL,root=remote||'http://127.0.0.1:'+port+'/';
const server=remote?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{env:{...process.env,PORT:String(port)},stdio:'ignore'});
let browser;
try{
 for(let i=0;;i++){try{if((await fetch(root)).ok)break}catch{}if(i===40)throw Error('Pages unavailable');await new Promise(r=>setTimeout(r,75))}
 browser=await chromium.launch({executablePath:process.env.POCKETFOLD_CHROMIUM||undefined});
 const errors=[];
 const p=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
 p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{
  window.copiedCardText=null;
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>{if(window.blockCopy)throw new Error('Copy blocked');window.copiedCardText=value}}});
 });
 await p.goto(root);
 const g=p.locator('pk-gatefold-proof'),l=p.locator('pk-paper-loom');
 const cards=p.locator('.component-card');
 assert.deepEqual(await cards.locator('h2').allTextContents(),['Foldout Stack','Gatefold Proof','Paper Loom','Watermark Lift','Carbon Duplex','Fiber Bend','Folio Balance']);
 assert.deepEqual(await cards.locator('.card-heading code').allTextContents(),['<pk-foldout-stack>','<pk-gatefold-proof>','<pk-paper-loom>','<pk-watermark-lift>','<pk-carbon-duplex>','<pk-fiber-bend>','<pk-folio-balance>']);
 assert.equal(await p.locator('#foldout-stack .controls').count(),1);
 assert.equal(await cards.getByRole('link',{name:'Standalone demo',exact:true}).count(),0);
 for(const [i,slug] of ['foldout-stack','gatefold-proof','paper-loom','watermark-lift','carbon-duplex','fiber-bend','folio-balance'].entries()){
  const card=cards.nth(i);
  assert.equal(await card.getByRole('link',{name:'Docs',exact:true}).getAttribute('href'),slug+'/README.md');
  await card.getByRole('button',{name:'Copy install'}).click();
  assert((await p.evaluate(()=>window.copiedCardText)).endsWith('npm install ./pocketfold-ui/'+slug));
  await card.getByRole('button',{name:'Copy a prompt'}).click();
  assert((await p.evaluate(()=>window.copiedCardText)).includes('<pk-'+slug+'>'));
 }
 await p.evaluate(()=>window.blockCopy=true);
 await cards.nth(2).getByRole('button',{name:'Copy a prompt'}).click();
 assert(await cards.nth(2).getByRole('textbox',{name:'Text to copy'}).isVisible());
 assert((await cards.nth(2).getByRole('textbox',{name:'Text to copy'}).inputValue()).includes('<pk-paper-loom>'));
 await p.evaluate(()=>window.blockCopy=false);
 assert.equal(await p.locator('pk-foldout-stack').count(),2);
 assert.equal(await p.locator('pk-index-drawer, pk-specimen-loupe').count(),0);
 const left=g.getByRole('button',{name:'Left fold'}),right=g.getByRole('button',{name:'Right fold'});
 assert.equal(await g.locator('.sheet button').count(),2);
 assert.equal(await g.locator('.tray button').count(),0);
 await left.click();assert.deepEqual(await g.evaluate(e=>e.value),{left:true,right:false});
 await right.press('Space');assert.deepEqual(await g.evaluate(e=>e.value),{left:true,right:true});
 await left.click();assert.deepEqual(await g.evaluate(e=>e.value),{left:false,right:true});
 await right.press('Escape');assert.deepEqual(await g.evaluate(e=>e.value),{left:false,right:false});
 const before=await l.evaluate(e=>e.value);
 const cells=l.getByRole('button',{name:/Crossing/});
 for(const i of [0,5,6,15])await cells.nth(i).press('Enter');
 const after=await l.evaluate(e=>e.value);
 assert.deepEqual(after.flatMap((v,i)=>v!==before[i]?[i]:[]),[0,5,6,15]);
 await cells.nth(0).press('ArrowRight');
 assert(await cells.nth(1).evaluate(b=>b===b.getRootNode().activeElement));
 await l.getByRole('button',{name:'Reset weave'}).press('Enter');
 assert.deepEqual(await l.evaluate(e=>e.value),before);
 assert(await g.locator('img').evaluateAll(ims=>ims.length===3&&ims.every(i=>i.complete&&i.naturalWidth>100)));
 const m=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 m.on('pageerror',e=>errors.push(e.message));await m.goto(root);
 await m.getByRole('button',{name:'Right fold'}).tap();
 assert.equal((await m.locator('pk-gatefold-proof').evaluate(e=>e.value)).right,true);
 await m.getByRole('button',{name:'Right fold'}).tap();
 assert.equal((await m.locator('pk-gatefold-proof').evaluate(e=>e.value)).right,false);
 await m.getByRole('button',{name:/Crossing 3, 3/}).tap();
 assert.equal((await m.locator('pk-paper-loom').evaluate(e=>e.value))[10],false);
 assert(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const portrait=await m.locator('.component-card').evaluateAll(cards=>cards.map(c=>({left:c.getBoundingClientRect().left,top:c.offsetTop})));
 assert(portrait.every(c=>c.left===portrait[0].left)&&portrait.every((c,i)=>i===0||c.top>portrait[i-1].top));
 assert.equal(await p.locator('#gatefold-status').innerText(),'Flat sheet');
 assert.equal(await p.locator('#loom-status').innerText(),'Plain weave');
 if(process.env.POCKETFOLD_CARD_CAPTURE){
  await p.locator('#workbench').screenshot({path:'/tmp/pocketfold-cards-desktop.png'});
  await m.locator('#workbench').screenshot({path:'/tmp/pocketfold-cards-phone.png'});
 }
 assert.deepEqual(errors,[]);
 const home=new URL(root);
 for(const [slug,photos] of [['gatefold-proof',['left','center','right']],['paper-loom',['warp','weft','fiber']]]){
  for(const path of ['demo.html',...photos.map(x=>'images/'+x+'.webp')]) assert((await p.request.get(new URL(slug+'/'+path,home).href)).ok(),slug+'/'+path);
 }
 console.log('Verified the seven responsive cards, copy actions and fallback, both Foldout examples, independent gate folds, four-cell weave and phone taps.');
}finally{await browser?.close();server?.kill()}
