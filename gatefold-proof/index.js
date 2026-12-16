/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
import {flat,fold} from './engine.mjs';
const css=`
:host{display:block;min-width:0;color:#29312d;font:13px/1.45 system-ui,sans-serif}*{box-sizing:border-box}
.stage{display:grid;place-items:center;min-height:268px;padding:14px 0;perspective:760px}
.sheet{position:relative;width:100%;height:clamp(164px,27vw,235px);display:grid;grid-template-columns:1fr 2fr 1fr;grid-template-rows:minmax(0,1fr);isolation:isolate;filter:drop-shadow(0 8px 11px #3f352328)}
.center,.face{border:1px solid #c5bca8;background:#faf5e8}.center{grid-column:2;min-width:0;min-height:0;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:4px;padding:8px;text-align:center}.center img{width:100%;height:100%;min-height:0;object-fit:cover}.center span,.face span{font:600 .54rem/1.2 ui-monospace,monospace;letter-spacing:.09em;text-transform:uppercase}
.flap{position:absolute;top:0;bottom:0;width:25%;transform-style:preserve-3d;transition:transform .64s cubic-bezier(.2,.65,.23,1);z-index:2}.flap.left{left:0;transform-origin:right center}.flap.right{right:0;transform-origin:left center}.flap.left.closed{transform:rotateY(180deg)}.flap.right.closed{transform:rotateY(-180deg)}
.face{position:absolute;inset:0;backface-visibility:hidden;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:7px;align-content:space-between;padding:7px;overflow:hidden}.left .front{background:#e3e9e6}.right .front{background:#e5dfcd}.face img{width:100%;height:100%;object-fit:cover;min-height:0}.back{transform:rotateY(180deg);background:#dedfce;display:grid;place-items:center;align-content:center;grid-template-rows:auto;border-color:#aeb3a0;padding:6px}.left .back{border-right-style:dashed}.right .back{border-left-style:dashed}.back em{font:400 clamp(14px,3vw,27px)/.9 Georgia,serif;font-style:normal;text-align:center}
.tray{display:flex;align-items:center;gap:4px 8px;flex-wrap:wrap;border-bottom:1px solid #d9d6cc;padding-bottom:2px}.tray button{font:600 .65rem/1.2 system-ui,sans-serif;min-height:44px;border:0;background:transparent;color:inherit;padding:0 5px;text-decoration:underline;text-underline-offset:.2em;cursor:pointer}.tray button:hover,.tray button[aria-pressed=true]{background:#e5e8df}.tray button:focus-visible{outline:2px solid #234e67;outline-offset:2px}.tray output{margin-left:auto;color:#52584d;font-size:.67rem}
@media(max-width:400px){.stage{min-height:194px}.tray output{width:100%;margin:0 0 .3rem}}@media(prefers-reduced-motion:reduce){.flap{transition:none}}
`;
export class GatefoldProof extends (globalThis.HTMLElement??class {}){
 #r;#value=flat;
 get value(){return this.#value}
 connectedCallback(){
 if(this.#r)return;const r=this.#r=this.attachShadow({mode:'open'});
 r.innerHTML=`<style>${css}</style><div class="stage" aria-hidden="true"><div class="sheet"><div class="flap left"><div class="face front"><img alt=""><span>Plate A</span></div><div class="face back"><em>Material</em></div></div><div class="center"><img alt=""><span>Plate 04 / Pigment and form</span></div><div class="flap right"><div class="face front"><img alt=""><span>Plate B</span></div><div class="face back"><em>studies.</em></div></div></div></div><div class="tray"><button type="button" data-wing="left" aria-pressed="false">Left fold</button><button type="button" data-wing="right" aria-pressed="false">Right fold</button><button type="button" class="flat">Lay flat</button><output aria-live="polite"></output></div>`;
 ['left','center','right'].forEach(part=>r.querySelector('.'+part+' img').src=new URL('images/'+part+'.webp',import.meta.url));
 for(const b of r.querySelectorAll('[data-wing]'))b.addEventListener('click',()=>this.#apply(fold(this.#value,b.dataset.wing),b.dataset.wing));
 r.querySelector('.flat').addEventListener('click',()=>this.#apply(flat,'reset'));
 r.addEventListener('keydown',e=>{if(e.key==='Escape')this.#apply(flat,'reset')});
 this.#render();
 }
 #render(){
 for(const side of ['left','right']){this.#r.querySelector('.'+side).classList.toggle('closed',this.#value[side]);this.#r.querySelector('[data-wing='+side+']').setAttribute('aria-pressed',String(this.#value[side]));}
 const {left,right}=this.#value;this.#r.querySelector('output').textContent=left&&right?'Cover closed':left?'Left folded':right?'Right folded':'Three panels visible';
 }
 #apply(next,action){
 if(next===this.#value||(next.left===this.#value.left&&next.right===this.#value.right))return;
 this.#value=next;this.#render();this.dispatchEvent(new CustomEvent('gatefoldchange',{bubbles:true,composed:true,detail:Object.freeze({...next,action})}));
 }
}
if(globalThis.customElements&&!customElements.get('pk-gatefold-proof'))customElements.define('pk-gatefold-proof',GatefoldProof);
