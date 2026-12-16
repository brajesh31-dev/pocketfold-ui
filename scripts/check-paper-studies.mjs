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
 await p.goto(root);
 const g=p.locator('pk-gatefold-proof'),l=p.locator('pk-paper-loom');
 assert.equal(await p.locator('pk-foldout-stack').count(),2);
 assert.equal(await p.locator('pk-index-drawer, pk-specimen-loupe').count(),0);
 const left=g.getByRole('button',{name:'Left fold'}),right=g.getByRole('button',{name:'Right fold'});
 await left.press('Enter');assert.deepEqual(await g.evaluate(e=>e.value),{left:true,right:false});
 await right.press('Space');assert.deepEqual(await g.evaluate(e=>e.value),{left:true,right:true});
 await left.press('Enter');assert.deepEqual(await g.evaluate(e=>e.value),{left:false,right:true});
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
 await m.getByRole('button',{name:/Crossing 3, 3/}).tap();
 assert.equal((await m.locator('pk-paper-loom').evaluate(e=>e.value))[10],false);
 assert(await m.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.deepEqual(errors,[]);
 const home=new URL(root);
 for(const [slug,photos] of [['gatefold-proof',['left','center','right']],['paper-loom',['warp','weft','fiber']]]){
  for(const path of ['demo.html',...photos.map(x=>'images/'+x+'.webp')]) assert((await p.request.get(new URL(slug+'/'+path,home).href)).ok(),slug+'/'+path);
 }
 console.log('Verified both Foldout examples, independent gate folds, four-cell weave, actual phone taps, keyboard and standalone routes.');
}finally{await browser?.close();server?.kill()}
