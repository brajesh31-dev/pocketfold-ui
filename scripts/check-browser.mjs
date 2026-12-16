import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';

const port=Number(process.env.POCKETFOLD_PORT??4559);
const root=process.env.POCKETFOLD_URL??'http://127.0.0.1:'+port+'/';
const host=process.env.POCKETFOLD_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
try{
 for(let i=0;;i++){try{if((await fetch(root)).ok)break;}catch{}if(i===50)throw Error('Workbench not ready');await new Promise(r=>setTimeout(r,70));}
 browser=await chromium.launch({executablePath:process.env.POCKETFOLD_CHROMIUM||undefined});
 const desktop=await browser.newPage({viewport:{width:1280,height:920}});
 const errors=[];desktop.on('pageerror',e=>errors.push(e.message));
 assert((await desktop.goto(root))?.ok());
 const stack=desktop.locator('#material-folder'),folder=stack.getByRole('button',{name:/Material studies/});
 await folder.waitFor();const anchor=()=>folder.evaluate(e=>e.getBoundingClientRect().y-e.closest('.scene').getBoundingClientRect().y);
 const before=await anchor();
 assert.equal(await folder.getAttribute('aria-expanded'),'false');
 await folder.hover();assert.equal(await folder.getAttribute('aria-expanded'),'true');
 await folder.click();await desktop.mouse.move(5,5);
 assert.deepEqual(await stack.evaluate(el=>[el.value.open,el.value.pinned]),[true,true]);
 assert.equal(await desktop.locator('#stack-status').innerText(),'Pinned open');
 await folder.press('Escape');assert.equal(await folder.getAttribute('aria-expanded'),'false');
 assert(await folder.evaluate(e=>e===e.getRootNode().activeElement));
 await folder.press('Enter');assert.equal(await folder.getAttribute('aria-expanded'),'true');
 await folder.press('Space');assert.equal(await folder.getAttribute('aria-expanded'),'false');
 await desktop.getByText('Interaction settings',{exact:true}).click();
 await desktop.getByRole('radio',{name:'Text chips'}).check();
 await desktop.getByRole('radio',{name:'Click only'}).check();
 await folder.hover();assert.equal(await folder.getAttribute('aria-expanded'),'false');
 await folder.click();assert.equal(await folder.getAttribute('aria-expanded'),'true');
 assert.equal(await stack.locator('.chip').count(),6);
 await desktop.getByRole('button',{name:'Reset view'}).click();
 assert.equal(await folder.getAttribute('aria-expanded'),'false');
 assert.equal(await stack.locator('.tile').count(),6);
 await folder.press('Enter');const after=await anchor();assert(Math.abs(before-after)<1);
 await desktop.close();
 const phone=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 phone.on('pageerror',e=>errors.push(e.message));
 assert((await phone.goto(new URL('foldout-stack/demo.html',root).href))?.ok());
 const mobile=phone.locator('pk-foldout-stack'),trigger=mobile.getByRole('button');
 await trigger.tap();assert.equal(await trigger.getAttribute('aria-expanded'),'true');
 assert.equal(await mobile.evaluate(el=>el.shadowRoot.querySelector('.layer').getAnimations({subtree:true}).length),0);
 assert.equal(await mobile.evaluate(el=>el.shadowRoot.querySelector('ul').hidden),false);
 await trigger.tap();assert.equal(await trigger.getAttribute('aria-expanded'),'false');
 assert(await phone.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.deepEqual(errors,[]);
 console.log('Verified pointer preview/pin, native keys, focus, mode switching, anchor stability and 390px touch/reduced motion.');
}finally{await browser?.close();host?.kill();}
