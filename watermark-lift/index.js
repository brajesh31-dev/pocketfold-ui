/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
import {lightValue,reveal} from './engine.mjs';
const css=`
:host{display:block;color:#283e48;font:13px/1.42 system-ui,sans-serif}*{box-sizing:border-box}
.study{max-width:450px;margin:auto;padding:14px 0 13px}
.bench{position:relative;display:grid;place-items:center;isolation:isolate;height:clamp(192px,27vw,265px);overflow:hidden;border:1px solid #b8b3a5;border-radius:5px 5px 3px 3px;background:linear-gradient(140deg,#d3d5ca,#c4ccca);box-shadow:inset 0 1px 0 #fff9,0 7px 12px -10px #253942}
.window{position:absolute;inset:12px 17%;border-radius:2px;background:#fdf5dd;opacity:calc(.22 + var(--lit)*.78);box-shadow:0 0 28px #fff5d9}
.sheet{position:absolute;isolation:isolate;width:clamp(110px,44%,213px);aspect-ratio:5/6;top:50%;left:50%;transform:translate(calc(-50% + var(--x)*1px),-50%) rotate(calc(var(--angle)*1deg));border:1px solid #c8bdab;background:#ede5d6 var(--grain) center/cover;box-shadow:1px 4px 10px #2d312d49;display:grid;place-items:center;container-type:inline-size;pointer-events:none}
.sheet:before{content:'';position:absolute;inset:0;background:#fff4d6;opacity:calc(var(--lit)*.46);pointer-events:none}
.sheet:after{content:'';position:absolute;inset:9px;border:1px solid #8d896333;pointer-events:none}
.mark{width:64%;color:#675e3d;opacity:var(--lit);z-index:1;text-align:center}.mark svg{display:block;margin:auto;width:68%;height:auto;fill:none;stroke:currentColor;stroke-width:1.2}.mark span{font:600 clamp(6px,6cqi,11px) ui-monospace,monospace;letter-spacing:.15em}
.stock{position:absolute;bottom:16px;font:600 .55rem ui-monospace,monospace;letter-spacing:.13em;color:#625c4b}
.rail{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:7px;margin-top:10px;color:#41535a}
.rail span{font:600 .57rem ui-monospace,monospace;letter-spacing:.065em;text-transform:uppercase;white-space:nowrap}
input{appearance:none;width:100%;min-width:0;height:44px;border:0;margin:0;background:transparent;cursor:ew-resize;touch-action:pan-y}
input:focus-visible{outline:2px solid #244961;outline-offset:2px;border-radius:2px}
input::-webkit-slider-runnable-track{height:6px;border:1px solid #999b8d;background:#d4d5c8;border-radius:6px}
input::-moz-range-track{height:5px;border:1px solid #999b8d;background:#d4d5c8;border-radius:6px}
input::-webkit-slider-thumb{appearance:none;width:34px;height:27px;margin-top:-11px;border-radius:4px;background:linear-gradient(#aebec0,#627d85);border:1px solid #49636c;box-shadow:0 2px 3px #21394344}
input::-moz-range-thumb{width:34px;height:25px;border-radius:4px;background:#6f8c94;border:1px solid #49636c}
@media(forced-colors:active){input{appearance:auto}.sheet{outline:1px solid CanvasText}}
`;
export class WatermarkLift extends (globalThis.HTMLElement??class {}){
 #r;#value=0;
 get value(){return this.#value}
 connectedCallback(){
 if(this.#r)return;
 const r=this.#r=this.attachShadow({mode:'open'});r.innerHTML=`<style>${css}</style>
 <div class="study" style="--lit:0;--x:-39;--angle:-8">
  <div class="bench" aria-hidden="true"><div class="window"></div><div class="sheet"><div class="mark"><svg viewBox="0 0 84 95"><path d="M41 83C44 54 52 38 69 23M44 65C38 39 28 32 11 24M42 57C34 26 39 15 48 7C58 22 55 42 42 57ZM44 57C51 34 61 24 77 21C75 41 61 53 44 57ZM43 63C24 57 12 50 8 30C24 30 36 42 43 63Z"/><path d="M24 77h36M28 85h28"/></svg><span>POCKETFOLD</span></div><span class="stock">RAG STOCK / 04</span></div></div>
  <label class="rail"><span>In shade</span><input type="range" min="0" max="100" step="1" value="0" aria-label="Move sheet into light"><span>In light</span></label>
 </div>`;
 r.querySelector('.sheet').style.setProperty('--grain',`url("${new URL('./cotton-grain.webp',import.meta.url)}")`);
 const input=r.querySelector('input');
 input.addEventListener('input',()=>{this.#value=lightValue(input.valueAsNumber);this.#render();this.#emit('input')});
 input.addEventListener('change',()=>this.#emit('commit'));
 input.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.#value!==0){e.preventDefault();this.#value=0;this.#render();this.#emit('reset')}});
 this.#render();
 }
 #render(){
 const p=this.#value,t=p/100,r=this.#r,s=r.querySelector('.study').style,input=r.querySelector('input');
 s.setProperty('--lit',String(reveal(p)));s.setProperty('--x',String(-39+t*48));s.setProperty('--angle',String(-8+t*8));
 input.value=String(p);input.setAttribute('aria-valuetext',p+' percent into light');
 }
 #emit(action){this.dispatchEvent(new CustomEvent('watermarkliftchange',{detail:Object.freeze({value:this.#value,visible:reveal(this.#value)>.55,action}),bubbles:true,composed:true}))}
}
if(globalThis.customElements&&!customElements.get('pk-watermark-lift'))customElements.define('pk-watermark-lift',WatermarkLift);
