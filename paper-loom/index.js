/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
import {plain,crossing,size} from './engine.mjs';
const css=`
:host{display:block;min-width:0;color:#29312d;font:13px/1.45 system-ui,sans-serif}*{box-sizing:border-box}
.stage{display:grid;place-items:center;min-height:268px;padding:8px 0}.board{width:min(86%,273px);padding:18px;background:#e4decd;border:1px solid #c8baa3;border-radius:4px;box-shadow:0 3px 0 -1px #c6b89e,0 10px 18px -10px #3d2b1f63}
.weave{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border:1px solid #b6a88f;aspect-ratio:1;box-shadow:inset 0 3px 10px #3a291d41}
.cell{position:relative;appearance:none;display:block;padding:0;margin:0;min-width:0;min-height:0;background:#e7dbc5;border:0;cursor:pointer;isolation:isolate}
.cell:before,.cell:after{content:'';position:absolute;display:block;transition:box-shadow .24s,filter .24s;transform-origin:center;pointer-events:none;background-blend-mode:soft-light;background-size:cover}
.cell:before{inset:0 9%;z-index:1;background-image:linear-gradient(90deg,#183a503f 0,transparent 14%,#ffffff27 53%,#162d3c38 98%),var(--warp-img);background-color:var(--warp)}
.cell:after{inset:9% 0;z-index:2;background-image:linear-gradient(#6a3f2439 0,transparent 14%,#ffffff31 53%,#703a293c 98%),var(--weft-img);background-color:var(--weft);box-shadow:0 2px 4px #39291a50}
.cell[aria-pressed=true]:before{z-index:3;box-shadow:2px 0 3px #30241861}.cell[aria-pressed=true]:after{box-shadow:none}.cell:hover{filter:brightness(1.09);z-index:5}.cell:focus-visible{outline:2px solid #173f64;outline-offset:-2px;z-index:6}
.tray{display:flex;align-items:center;gap:8px;min-height:47px;border-bottom:1px solid #d9d6cc}.tray output{font-size:.67rem;color:#52584d}.tray button{background:transparent;color:inherit;border:0;margin-left:auto;min-height:44px;text-decoration:underline;cursor:pointer;white-space:nowrap;font:600 .65rem system-ui}.tray button:focus-visible{outline:2px solid #224d68;outline-offset:2px}.pulse:before,.pulse:after{animation:pulse .3s ease-out}@keyframes pulse{45%{filter:brightness(1.12)}}@media(prefers-reduced-motion:reduce){.cell:before,.cell:after{transition:none;animation:none}}@media(max-width:400px){.stage{min-height:195px}.board{width:min(76%,235px);padding:12px}}
`;
export class PaperLoom extends (globalThis.HTMLElement??class {}){
 #r;#value=plain;
 get value(){return this.#value}
 connectedCallback(){
 if(this.#r)return;const r=this.#r=this.attachShadow({mode:'open'});
 r.innerHTML=`<style>${css}</style><div class="stage"><div class="board"><div class="weave" role="group" aria-label="Paper weave crossings"></div></div></div><div class="tray"><output aria-live="polite">Alternating plain weave</output><button type="button" class="reset">Reset weave</button></div>`;
 const board=r.querySelector('.weave');
 for(const [i,over] of plain.entries()){
 const b=document.createElement('button');b.className='cell';b.type='button';b.tabIndex=i===0?0:-1;
 b.style.setProperty('--warp',['#bbc6bf','#9fb1c1','#c1cbb7','#a4b7c3'][i%size]);
 b.style.setProperty('--weft',['#d8bc97','#e3cfac','#cb9c83','#e4d3bd'][Math.floor(i/size)]);
 const art=['warp','weft','fiber'];
 b.style.setProperty('--warp-img',`url("${new URL('images/'+art[i%2===0?0:2]+'.webp',import.meta.url)}")`);
 b.style.setProperty('--weft-img',`url("${new URL('images/'+art[Math.floor(i/size)%2===0?1:2]+'.webp',import.meta.url)}")`);
 b.addEventListener('click',()=>{this.#focus(i,false);this.#value=crossing(this.#value,i);this.#render();b.classList.remove('pulse');void b.offsetWidth;b.classList.add('pulse');this.#report(i);this.#emit(i)});
 b.addEventListener('keydown',e=>{const moves={ArrowLeft:i%size>0?i-1:i,ArrowRight:i%size<size-1?i+1:i,ArrowUp:i>=size?i-size:i,ArrowDown:i<size*(size-1)?i+size:i};
 if(!Object.hasOwn(moves,e.key))return;e.preventDefault();this.#focus(moves[e.key],true)});
 board.append(b);
 }
 r.querySelector('.reset').addEventListener('click',()=>{const changed=this.#value.some((x,i)=>x!==plain[i]);this.#value=plain;this.#render();r.querySelector('output').textContent='Alternating plain weave';if(changed)this.#emit(null)});
 this.#render();
 }
 #buttons(){return this.#r.querySelectorAll('.cell')}
 #focus(i,focus){for(const [n,b] of this.#buttons().entries())b.tabIndex=n===i?0:-1;if(focus)this.#buttons()[i].focus()}
 #render(){for(const [i,b] of this.#buttons().entries()){b.setAttribute('aria-label',`Crossing ${1+Math.floor(i/size)}, ${1+i%size}. Vertical strip on top`);b.setAttribute('aria-pressed',String(this.#value[i]))}}
 #report(i){this.#r.querySelector('output').textContent=`Row ${1+Math.floor(i/size)}, column ${1+i%size}: ${this.#value[i]?'vertical':'horizontal'} strip on top`;}
 #emit(index){this.dispatchEvent(new CustomEvent('paperloomchange',{bubbles:true,composed:true,detail:Object.freeze({index,value:this.#value})}))}
}
if(globalThis.customElements&&!customElements.get('pk-paper-loom'))customElements.define('pk-paper-loom',PaperLoom);
