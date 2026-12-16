import './fiber-bend/index.js';
import './folio-balance/index.js';
import './watermark-lift/index.js?edition=cards-02';
import './carbon-duplex/index.js?edition=cards-02';
import './foldout-stack/index.js?edition=photo-02';
import './gatefold-proof/index.js?edition=cards-01';
import './paper-loom/index.js?edition=studio-05';

import {photos,notes} from './foldout-stack/demo-data.js?edition=photo-02';

const stack=document.querySelector('#material-folder'),field=document.querySelector('#field-folder');
stack.items=photos;field.items=notes;
stack.setAttribute('scatter','.68');field.setAttribute('scatter','.74');
const status=document.querySelector('#stack-status'),range=document.querySelector('#scatter'),value=document.querySelector('#spread-value');
document.querySelectorAll('input[type=radio]').forEach(r=>r.addEventListener('change',()=>{if(r.checked)stack.setAttribute(r.name,r.value)}));
range.addEventListener('input',()=>{stack.setAttribute('scatter',String(Number(range.value)/100));value.textContent=range.value+'%';});
stack.addEventListener('foldoutstackchange',({detail})=>{status.textContent=detail.pinned?'Pinned open':detail.open?'Previewing':'Closed';});
document.querySelector('#reset').addEventListener('click',()=>{
 stack.open=false;
 for(const [name,initial] of [['presentation','tiles'],['trigger','hover']]){
  document.querySelector('input[name="'+name+'"][value="'+initial+'"]').checked=true;
  stack.setAttribute(name,initial);
 }
 range.value='68';range.dispatchEvent(new Event('input'));status.textContent='Closed';
});

const labelFolder=({pinned,open})=>pinned?'Pinned open':open?'Previewing':'Closed';
field.addEventListener('foldoutstackchange',({detail})=>{
 document.querySelector('#field-status').textContent=labelFolder(detail);
});
document.querySelector('pk-gatefold-proof').addEventListener('gatefoldchange',({detail:{left,right}})=>{
 document.querySelector('#gatefold-status').textContent=left&&right?'Cover closed':left?'Left wing folded':right?'Right wing folded':'Flat sheet';
});
document.querySelector('pk-paper-loom').addEventListener('paperloomchange',({detail:{value}})=>{
 const count=value.filter((vertical,i)=>vertical!==((Math.floor(i/4)+i%4)%2===0)).length;
 document.querySelector('#loom-status').textContent=count?count+' '+(count===1?'crossing':'crossings')+' changed':'Plain weave';
});
document.querySelector('pk-watermark-lift').addEventListener('watermarkliftchange',({detail})=>{
 document.querySelector('#watermark-lift-status').textContent=detail.value+'% into light'+(detail.visible?' · watermark visible':'');
});
document.querySelector('pk-carbon-duplex').addEventListener('carbonduplexchange',({detail})=>{
 const n=detail.value.length;
 document.querySelector('#carbon-duplex-status').textContent=n?n+' '+(n===1?'stroke':'strokes')+' transferred':'Blank sheet';
});
const instruments=[document.querySelector('pk-fiber-bend'),document.querySelector('pk-folio-balance')];
const switchButton=document.querySelector('#bench-sound');
switchButton.addEventListener('click',()=>{
 const enabled=switchButton.getAttribute('aria-pressed')!=='true';
 switchButton.setAttribute('aria-pressed',String(enabled));switchButton.textContent=enabled?'Sound on':'Sound off';
 for(const instrument of instruments)instrument.toggleAttribute('sound',enabled);
});
instruments[0].addEventListener('fiberbendchange',({detail:{value}})=>{
 document.querySelector('#fiber-bend-status').textContent=value+' mm · '+(value<2?'strip flat':value<18?'gentle bow':'full bow');
});
instruments[1].addEventListener('foliobalancechange',({detail:{left,right,balanced}})=>{
 document.querySelector('#folio-balance-status').textContent=left+' g left · '+right+' g right'+(balanced?' · balanced':'');
});
const componentPrompts={
 'fiber-bend':'Support direct dragging, keyboard compression, and spring return. Keep the reduced-motion and no-WebGL paths usable. Play the optional material sounds only after a user opts in.',
 'folio-balance':'Let users tap either suspended pan to change the load, keep both readings visible, and report balance. Support keyboard, reduced motion, and optional sound.',
 'watermark-lift':'Use the native slider to bring the sheet into the light and reveal its watermark. Preserve keyboard and touch support.',
 'carbon-duplex':'Transfer every mark on the original directly to the carbon sheet. Keep pointer input, keyboard drawing, and undo.' ,
 'foldout-stack':'Keep the folder anchored as its contents fan out. Support hover preview, click/tap to pin, keyboard activation, Escape to close, and reduced motion.',
 'gatefold-proof':'Make the two paper wings directly clickable and independently foldable. Support keyboard, touch, Escape to lay the proof flat, and reduced motion.',
 'paper-loom':'Let users change individual over-under crossings without resetting others. Support arrow-key navigation, touch, a reset action, and reduced motion.'
};
for(const card of document.querySelectorAll('.component-card')){
 const feedback=card.querySelector('.copy-feedback'),fallback=card.querySelector('.copy-fallback');
 card.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{
  const slug=card.id;
  const install='git clone https://github.com/brajesh31-dev/pocketfold-ui.git\nnpm install ./pocketfold-ui/'+slug;
  const prompt='Integrate the Pocketfold UI <pk-'+slug+'> element without changing its internal behavior. Use the source and API notes at https://github.com/brajesh31-dev/pocketfold-ui/tree/main/'+slug+'. '+componentPrompts[slug];
  const content=button.dataset.copy==='install'?install:prompt;
  fallback.hidden=true;
  try{
   await navigator.clipboard.writeText(content);
   feedback.textContent=button.dataset.copy==='install'?'Source install commands copied.':'Prompt copied.';
  }catch{
   fallback.hidden=false;fallback.value=content;fallback.focus();fallback.select();
   feedback.textContent='Clipboard unavailable. Copy the selected text.';
  }
 }));
}
