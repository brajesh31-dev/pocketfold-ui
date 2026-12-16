import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';

const port=Number(process.env.POCKETFOLD_STUDIO_PORT??4566);
const root=process.env.POCKETFOLD_URL??'http://127.0.0.1:'+port+'/';
const host=process.env.POCKETFOLD_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
const errors=[];
const setup=async options=>{
 const p=await browser.newPage(options);
 p.on('pageerror',e=>errors.push(e.message));
 assert((await p.goto(root))?.ok());
 await p.evaluate(async()=>Promise.all(['pk-index-drawer','pk-specimen-loupe'].map(n=>customElements.whenDefined(n))));
 return p;
};
try{
 for(let i=0;;i++){try{if((await fetch(root)).ok)break;}catch{}if(i===50)throw Error('Workbench not ready');await new Promise(r=>setTimeout(r,70));}
 browser=await chromium.launch({executablePath:process.env.POCKETFOLD_CHROMIUM||undefined});
 const page=await setup({viewport:{width:1440,height:1080}});
 await page.evaluate(()=>{
  window.archiveEvents=[];
  for(const type of ['indexdrawerchange','specimenloupechange'])document.addEventListener(type,e=>window.archiveEvents.push([type,e.detail,Object.isFrozen(e.detail)]));
 });
 const drawer=page.locator('#material-drawer'),open=drawer.getByRole('button',{name:'Open drawer'}),close=drawer.getByRole('button',{name:'Close drawer'});
 assert.equal(await open.getAttribute('aria-expanded'),'false');
 await open.press('Enter');
 assert.equal(await close.getAttribute('aria-expanded'),'true');
 await drawer.getByText('Indigo glaze',{exact:true}).click();
 assert.equal(await drawer.evaluate(el=>el.selected),'indigo-glaze');
 await close.press('Escape');
 assert.equal(await open.getAttribute('aria-expanded'),'false');
 await open.scrollIntoViewIfNeeded();
 const grip=await open.boundingBox();assert(grip);
 await page.mouse.move(grip.x+grip.width/2,grip.y+grip.height/2);
 await page.mouse.down();
 await page.mouse.move(grip.x+grip.width/2,grip.y+grip.height/2+125,{steps:9});
 await page.mouse.up();
 assert.equal(await drawer.evaluate(el=>el.open),true);
 assert(await page.evaluate(()=>window.archiveEvents.some(([name,{action,source},frozen])=>name==='indexdrawerchange'&&action==='open'&&source==='drag'&&frozen)));
 await close.press('Escape');

 const loupe=page.locator('#material-loupe'),surface=loupe.getByRole('group',{name:'Image inspection area'});
 await surface.scrollIntoViewIfNeeded();
 assert(await loupe.locator('img').evaluate(el=>el.complete&&el.naturalWidth>900));
 await surface.press('ArrowRight');
 const first=await loupe.evaluate(el=>el.value);assert(first.x>.5&&first.active);
 await surface.press('Shift+ArrowDown');
 const next=await loupe.evaluate(el=>el.value);assert(next.y>.58&&next.active);
 await loupe.getByRole('slider',{name:'Zoom'}).press('ArrowRight');
 assert((await loupe.evaluate(el=>el.value.zoom))>2.5);
 await surface.press('Escape');
 assert.deepEqual(await loupe.evaluate(el=>el.value),{x:.5,y:.5,zoom:2.5,active:false});
 assert(await page.evaluate(()=>window.archiveEvents.some(([name,d,frozen])=>name==='specimenloupechange'&&d.source==='keyboard'&&frozen)));
 await page.close();

 const phone=await setup({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 const md=phone.locator('#material-drawer'),ml=phone.locator('#material-loupe');
 await md.getByRole('button',{name:'Open drawer'}).tap();
 assert.equal(await md.getByRole('button',{name:'Close drawer'}).getAttribute('aria-expanded'),'true');
 await md.getByText('Glass',{exact:true}).tap();
 assert.equal(await md.evaluate(el=>el.selected),'glass');
 await md.getByRole('button',{name:'Close drawer'}).tap();
 await ml.getByRole('button',{name:'Inspect',exact:true}).tap();
 const glass=ml.getByRole('group',{name:'Image inspection area'});
 await glass.scrollIntoViewIfNeeded();const b=await glass.boundingBox();assert(b);
 const client=await phone.context().newCDPSession(phone);
 const touch=(type,x,y)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
 await touch('touchStart',b.x+b.width*.54,b.y+b.height*.5);
 await touch('touchMove',b.x+b.width*.74,b.y+b.height*.56);
 await touch('touchEnd',0,0);
 assert((await ml.evaluate(el=>el.value.x))>.65);
 await ml.getByRole('button',{name:'Reset',exact:true}).tap();
 assert.equal(await ml.evaluate(el=>el.value.active),false);
 assert(await phone.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.deepEqual(errors,[]);
 for(const url of ['index-drawer/demo.html','specimen-loupe/demo.html','assets/drawer-samples.webp','assets/loupe-specimen.webp']) assert((await phone.request.get(new URL(url,root).href)).ok(),url);
 console.log('Verified drawer keyboard, selection, real drag and touch; loupe photo, keyboard pan/zoom, real touch drag, reset, narrow layout and standalone links.');
}finally{await browser?.close();host?.kill();}
