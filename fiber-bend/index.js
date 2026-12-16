/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
import {clamp,max,step} from './engine.mjs';
import {markup} from './view.js';
import {optionalStage,playableSound} from './runtime.js';

export class FiberBend extends (globalThis.HTMLElement??class {}){
 #r;#stage;#grip;#dispose;#sound;#pointer;#goal=0;#value=0;#vel=0;#last=0;#lastBend=-200;#lastDetent=-100;#take=0;#releasing=false;
 get value(){return Math.round(this.#goal)}
 connectedCallback(){
  if(!this.#r){
   this.#r=this.attachShadow({mode:'open'});this.#r.innerHTML=markup;
   this.#stage=this.#r.querySelector('.stage');const grip=this.#grip=this.#r.querySelector('.grip');
   this.#sound=playableSound(this,import.meta.url);
   this.#r.querySelector('#flex-grid').innerHTML=Array.from({length:25},(_,i)=>`<path d="M${80+i*18.3} 253v${i%3===0?11:6}" stroke="#5c645c" opacity=".76"/>`).join('');
   grip.addEventListener('pointerdown',e=>{
    if(this.#pointer||e.button!==0||!e.isPrimary)return;
    this.#sound.unlock();grip.setPointerCapture(e.pointerId);this.#pointer={id:e.pointerId,x:e.clientX,y:e.clientY,from:this.#goal,drag:false};
   });
   grip.addEventListener('pointermove',e=>{
    const p=this.#pointer;if(p?.id!==e.pointerId)return;
    const dx=p.x-e.clientX,dy=p.y-e.clientY;if(!p.drag&&Math.abs(dx)<Math.max(5,Math.abs(dy)))return;
    p.drag=true;this.#target(p.from+dx*600/this.#stage.getBoundingClientRect().width/3.35,'drag');
   });
   grip.addEventListener('pointerup',e=>this.#release(e));
   for(const type of ['pointercancel','lostpointercapture'])grip.addEventListener(type,e=>this.#release(e,true));
   grip.addEventListener('keydown',e=>this.#key(e));
  }
  this.#last=performance.now();
  this.#dispose=optionalStage(this,this.#stage,'fiberScene',import.meta.url,(...a)=>this.#paint(...a));
 }
 disconnectedCallback(){this.#dispose?.();this.#dispose=null;this.#pointer=null;}
 #release(e,cancel=false){
  const p=this.#pointer;if(p?.id!==e.pointerId)return;this.#pointer=null;
  if(cancel||p.drag){
   this.#releasing=this.#goal>3;if(this.#releasing)this.#sound.play('paper',.72,.95);
   this.#target(0,'release',false);
  }else{this.#target(this.#goal>1?0:23,'tap');this.#sound.play('set',.46,1.03)}
 }
 #key(e){
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','Escape','Enter',' '].includes(e.key))return;
  e.preventDefault();this.#sound.unlock();
  if(e.key==='Escape'||e.key==='Home'){this.#target(0,'keyboard',false);this.#sound.play('paper',.6,1);return}
  if(e.key==='End'){this.#target(max,'keyboard');return}
  if(e.key==='Enter'||e.key===' '){if(!e.repeat){this.#target(this.#goal?0:23,'keyboard');this.#sound.play('set',.44,1.05)}return}
  this.#target(this.#goal+(['ArrowLeft','ArrowUp'].includes(e.key)?4:-4),'keyboard');
 }
 #target(value,action,sound=true){
  const prev=this.value;
  this.#goal=clamp(value);const n=this.value,t=performance.now();
  if(sound&&Math.floor(n/8)!==Math.floor(prev/8)&&t-this.#lastDetent>77){this.#lastDetent=t;this.#sound.play('detent',.43,1+Math.floor(n/8)*.048)}
  if(sound&&Math.abs(this.#value-this.#goal)>1.6&&t-this.#lastBend>115){
   this.#lastBend=t;this.#sound.play('bend'+this.#take++%2,.55+this.#goal/120,.89+this.#goal/160);
  }
  this.#grip.setAttribute('aria-valuenow',String(n));
  this.#grip.setAttribute('aria-valuetext',n+' millimeters compressed');
  if(n!==prev)this.dispatchEvent(new CustomEvent('fiberbendchange',{bubbles:true,composed:true,detail:Object.freeze({value:n,action})}));
 }
 #paint(now,reduced,renderer){
  const dt=Math.max(.02,Math.min(2,(now-this.#last)/16.67));this.#last=now;
  if(reduced){this.#value=this.#goal;this.#vel=0}else [this.#value,this.#vel]=step(this.#value,this.#goal,this.#vel,dt,!!this.#pointer?.drag);
  if(this.#releasing&&this.#value<1.1){this.#releasing=false;this.#sound.play('set',.45,.88)}
  if(renderer){renderer.update(this.#value);return;}
  const x=499-this.#value*3.35,y=193,arch=Math.sqrt(this.#value/max)*94,k=x-147,c1=147+k*.27,c2=147+k*.71;
  const curve=`M147 ${y} C${c1} ${y-arch},${c2} ${y-arch},${x-25} ${y}`;
  const outer=curve+`l1 14 C${c2} ${y+15-arch},${c1} ${y+16-arch},147 ${y+16}Z`;
  const r=this.#r;const set=(id,val)=>r.querySelector('#'+id).setAttribute('d',val);
  set('flex-cast',`M145 217 Q300 ${235+arch*.18} ${x} 218 L${x} 234 Q300 252 145 232Z`);
  set('flex-sheet',outer);set('flex-grain',outer);set('flex-rim',curve);
  set('flex-sheet-edge',`M147 209 C${c1} ${209-arch},${c2} ${208-arch},${x-24} 207`);
  r.querySelector('#flex-jaw').setAttribute('transform',`translate(${x} 0)`);
  this.#stage.style.setProperty('--grip',x/6+'%');
 }
}
if(globalThis.customElements&&!customElements.get('pk-fiber-bend'))customElements.define('pk-fiber-bend',FiberBend);
