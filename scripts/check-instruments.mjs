import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';
const port=4598,root=process.env.POCKETFOLD_URL??'http://127.0.0.1:'+port+'/';
const host=process.env.POCKETFOLD_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{env:{...process.env,PORT:String(port)},stdio:'ignore'});
const browserOptions={executablePath:process.env.POCKETFOLD_CHROMIUM||undefined,
 proxy:process.env.POCKETFOLD_PROXY&&process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY}:undefined};
let browser,fallback;
try{
 for(let i=0;;i++){try{if((await fetch(root)).ok)break}catch{}if(i===45)throw Error('Gallery unavailable');await new Promise(r=>setTimeout(r,70))}
 browser=await chromium.launch({...browserOptions,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--autoplay-policy=no-user-gesture-required']});
 const p=await browser.newPage({viewport:{width:1280,height:850},ignoreHTTPSErrors:true});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.benchPlayed=0;const s=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...args){window.benchPlayed++;return s.apply(this,args)}});
 await p.goto(root);
 const g=p.locator('pk-fiber-bend'),f=p.locator('pk-folio-balance');
 assert.equal(await p.locator('.component-card').count(),7);
 const grip=g.getByRole('slider',{name:'Compress paper strip'});
 await grip.scrollIntoViewIfNeeded();
 await g.locator('[data-render="3d"]').waitFor({timeout:30000});
 await grip.press('End');assert.equal(await grip.getAttribute('aria-valuenow'),'36');
 await grip.press('Escape');assert.equal(await grip.getAttribute('aria-valuenow'),'0');
 assert.equal(await p.evaluate(()=>window.benchPlayed),0);
 const rect=await grip.boundingBox();assert(rect);
 const x=rect.x+rect.width/2,y=rect.y+rect.height/2;
 await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x-75,y,{steps:7});
 assert((await g.evaluate(e=>e.value))>10);
 await p.mouse.up();assert.equal(await g.evaluate(e=>e.value),0);
 const toggle=p.getByRole('button',{name:'Instrument sound'});
 await toggle.click();assert.equal(await toggle.getAttribute('aria-pressed'),'true');
 await f.scrollIntoViewIfNeeded();await f.locator('[data-render="3d"]').waitFor({timeout:30000});
 await f.getByRole('button',{name:/Add cotton/}).click();await f.getByRole('button',{name:/Add cotton/}).click();
 await f.getByRole('button',{name:/Add vellum/}).click();
 assert.deepEqual(await f.evaluate(e=>e.value),{left:24,right:24,balanced:true,counts:[3,2]});
 assert.equal(await p.locator('#folio-balance-status').innerText(),'24 g left · 24 g right · balanced');
 await p.waitForFunction(()=>window.benchPlayed>0);
 await toggle.click();assert.equal(await toggle.getAttribute('aria-pressed'),'false');assert.equal(await f.getAttribute('sound'),null);
 assert.deepEqual(errs,[]);
 fallback=await chromium.launch({...browserOptions,args:['--disable-webgl']});
 const phone=await fallback.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce',ignoreHTTPSErrors:true});
 await phone.goto(root);
 const mg=phone.locator('pk-fiber-bend');
 await mg.getByRole('slider').tap();assert.equal(await mg.evaluate(e=>e.value),23);
 await mg.getByRole('slider').tap();assert.equal(await mg.evaluate(e=>e.value),0);
 assert.equal(await mg.locator('.stage').getAttribute('data-render'),'svg');
 const mf=phone.locator('pk-folio-balance');await mf.getByRole('button',{name:/Add vellum/}).tap();
 assert.equal((await mf.evaluate(e=>e.value)).right,24);
 await mf.getByRole('button',{name:/Add vellum/}).press('Enter');
 assert.equal((await mf.evaluate(e=>e.value)).right,36);
 assert(await phone.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 for(const slug of ['fiber-bend','folio-balance'])for(const file of ['demo.html','THREE-LICENSE.txt','assets/paper.webp','assets/paper.wav']){
  assert((await fetch(new URL(slug+'/'+file,root))).ok);
 }
 console.log('Verified seven cards, actual WebGL, direct drag return, balancing, opt-in audio playback, touch, keyboard, and no-WebGL fallback.');
}finally{await fallback?.close();await browser?.close();host?.kill()}
