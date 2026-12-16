/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
import {limit,point,syncStroke,shape} from './engine.mjs';
const css=`
:host{display:block;color:#283e48;font:13px/1.42 system-ui,sans-serif}*{box-sizing:border-box}
.board{max-width:450px;margin:auto;padding:14px 0 13px}.pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:center;gap:clamp(7px,3%,16px);min-height:214px}
.sheet{position:relative;margin:0;min-width:0;padding:7px;background:#f9f2e5 var(--grain) center/cover;border:1px solid #c9c2b1;border-radius:2px;box-shadow:0 5px 9px #38434825}
.copy{background:#e9e8db;border-color:#98acb5;transform:translateY(4px);box-shadow:3px 4px 0 -1px #6f8a96,5px 8px 13px -5px #2f47596b}
.pair figcaption{display:block;border:0;padding:3px 0 6px;font:600 .55rem ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase;color:#354d57}
.pad{position:relative;display:block;width:100%;aspect-ratio:1;border:1px solid #8c918b6b;border-radius:1px;overflow:hidden;background:repeating-linear-gradient(0deg,transparent 0 13px,#6a8a972d 13px 14px)}
svg{display:block;width:100%;height:100%;color:#273f4d}svg path{fill:none;stroke:currentColor;stroke-width:1.15;stroke-linecap:round;stroke-linejoin:round}.copy svg{color:#446b86;opacity:.83}.copy path{stroke-width:1.45}
.editor{cursor:crosshair;touch-action:none;user-select:none}.editor:focus-visible{outline:2px solid #244c68;outline-offset:3px}
.cross{position:absolute;display:none;left:var(--px);top:var(--py);width:9px;height:9px;border:1px solid #2b5570;border-radius:50%;transform:translate(-50%,-50%);pointer-events:none}.editor:focus-visible .cross{display:block}
.tools{display:flex;align-items:center;justify-content:space-between;gap:5px;padding-top:.4rem;color:#43585e}.tools output{font-size:.7rem}.undo{font:600 .66rem system-ui;background:none;border:0;color:#294353;text-decoration:underline;min-height:44px;cursor:pointer}.undo:disabled{opacity:.52;cursor:default}.undo:focus-visible{outline:2px solid #284b63}
@media(max-width:400px){.pair{min-height:175px}}
`;
const ns='http://www.w3.org/2000/svg',blank=Object.freeze([]);
export class CarbonDuplex extends (globalThis.HTMLElement??class {}){
 #r;#value=blank;#draft=[];#pointer;#key=false;#cursor=point(50,50);
 get value(){return this.#value}
 connectedCallback(){
 if(this.#r)return;const r=this.#r=this.attachShadow({mode:'open'});
 r.innerHTML=`<style>${css}</style><div class="board">
 <div class="pair"><figure class="sheet"><figcaption>Original / Draw here</figcaption><div class="pad editor" tabindex="0" role="group" aria-label="Draw on the original" aria-describedby="keys"><svg viewBox="0 0 100 100" aria-hidden="true"></svg><span class="cross" aria-hidden="true"></span></div></figure>
 <figure class="sheet copy"><figcaption>Carbon / Duplicate</figcaption><div class="pad"><svg viewBox="0 0 100 100" aria-hidden="true"></svg></div></figure></div>
 <div class="tools"><output aria-live="polite">Blank sheet</output><button type="button" class="undo" disabled>Undo stroke</button></div><span id="keys" hidden>Arrow keys move the pen. Space starts or finishes a stroke. Escape cancels a stroke.</span></div>`;
 r.querySelector('.sheet').style.setProperty('--grain',`url("${new URL('./carbon-stock.webp',import.meta.url)}")`);
 const surface=r.querySelector('.editor');
 const at=e=>{const b=surface.getBoundingClientRect();return point((e.clientX-b.left)/b.width*100,(e.clientY-b.top)/b.height*100)};
 surface.addEventListener('pointerdown',e=>{
  if(this.#pointer!=null||this.#key||!e.isPrimary||e.button!==0||this.#value.length>=limit)return;
  this.#pointer=e.pointerId;surface.setPointerCapture(e.pointerId);this.#draft=[at(e)];this.#render();
 });
 surface.addEventListener('pointermove',e=>{if(e.pointerId===this.#pointer){this.#add(at(e));this.#render()}});
 surface.addEventListener('pointerup',e=>{if(e.pointerId===this.#pointer){this.#add(at(e));this.#pointer=undefined;this.#finish(false,'pointer')}});
 for(const name of ['pointercancel','lostpointercapture'])surface.addEventListener(name,e=>{if(e.pointerId===this.#pointer){this.#pointer=undefined;this.#finish(true,'pointer')}});
 surface.addEventListener('keydown',e=>{
  if(this.#pointer!=null)return;
  if(e.key==='Escape'&&this.#key){e.preventDefault();this.#finish(true,'keyboard');return;}
  if(e.key===' '||e.key==='Enter'){
   e.preventDefault();if(e.repeat)return;
   if(this.#key)this.#finish(false,'keyboard');else if(this.#value.length<limit){this.#key=true;this.#draft=[this.#cursor];this.#render()}return;
  }
  const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(!dir)return;e.preventDefault();
  const step=e.shiftKey?10:4;this.#cursor=point(this.#cursor[0]+dir[0]*step,this.#cursor[1]+dir[1]*step);
  if(this.#key)this.#add(this.#cursor);this.#render();
 });
 surface.addEventListener('blur',()=>{if(this.#key)this.#finish(false,'keyboard')});
 r.querySelector('.undo').addEventListener('click',()=>{
  if(!this.#value.length||this.#pointer!=null)return;
  this.#value=Object.freeze(this.#value.slice(0,-1));this.#render();this.#emit('undo','control');
  if(!this.#value.length)surface.focus();
 });
 this.#render();
 }
 #add(next){
  const last=this.#draft.at(-1);
  if(this.#draft.length<240&&(!last||Math.hypot(next[0]-last[0],next[1]-last[1])>=.45))this.#draft.push(next);
 }
 #finish(cancel,source){const old=this.#value;
  if(!cancel)this.#value=syncStroke(this.#value,this.#draft);
  this.#draft=[];this.#key=false;this.#render();if(this.#value!==old)this.#emit('draw',source);
 }
 #render(){
  const strokes=this.#draft.length?[...this.#value,this.#draft]:this.#value;
  const r=this.#r,surface=r.querySelector('.editor');
  for(const svg of r.querySelectorAll('svg'))svg.replaceChildren(...strokes.map(line=>{
   const path=document.createElementNS(ns,'path');path.setAttribute('d',shape(line));return path;
  }));
  surface.style.setProperty('--px',this.#cursor[0]+'%');surface.style.setProperty('--py',this.#cursor[1]+'%');
  const n=this.#value.length;
  r.querySelector('output').textContent=n===limit?'32 strokes · undo to continue':n?n+' '+(n===1?'stroke':'strokes')+' transferred':'Blank sheet';
  r.querySelector('.undo').disabled=!n;
 }
 #emit(action,source){this.dispatchEvent(new CustomEvent('carbonduplexchange',{detail:Object.freeze({value:this.#value,action,source}),bubbles:true,composed:true}))}
}
if(globalThis.customElements&&!customElements.get('pk-carbon-duplex'))customElements.define('pk-carbon-duplex',CarbonDuplex);
