/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
import {reading,tilt,step} from './engine.mjs';
import {markup} from './view.js';
import {optionalStage,playableSound} from './runtime.js';

const ns='http://www.w3.org/2000/svg',stocks=['cotton','vellum'],sides=['left','right'];
export class FolioBalance extends (globalThis.HTMLElement??class {}){
 #r;#stage;#dispose;#sound;#counts=[1,1];#angle=0;#vel=0;#last=0;#pending=false;
 get value(){return Object.freeze({...reading(this.#counts),counts:Object.freeze([...this.#counts])})}
 connectedCallback(){
  if(!this.#r){
   const r=this.#r=this.attachShadow({mode:'open'});r.innerHTML=markup;
   this.#stage=r.querySelector('.stage');this.#sound=playableSound(this,import.meta.url);
   sides.forEach((side,i)=>{
    r.querySelector('#balance-'+side).innerHTML='<path d="M0 0L-74 101M0 0l74 101" stroke="#6a5b47" stroke-width="1.5" fill="none"/><path d="M-73 101Q0 128 73 101l-6 11Q0 145-67 112Z" fill="url(#bal-gold)" stroke="#766346"/><ellipse cx="0" cy="101" rx="74" ry="14" fill="#d6c296" stroke="#968260"/><ellipse cx="0" cy="99" rx="69" ry="11" fill="#b6a581" stroke="#f0dcb1"/><g class="stack"></g><path d="M-69 105Q0 128 69 105" stroke="#f7e4b4" stroke-width="1.8" fill="none" opacity=".8"/>';
    r.querySelector('[data-side="'+side+'"]').addEventListener('click',()=>this.#load(i));
   });
   this.#sync();
  }
  this.#last=performance.now();
  this.#dispose=optionalStage(this,this.#stage,'balanceScene',import.meta.url,(...a)=>this.#paint(...a));
 }
 disconnectedCallback(){this.#dispose?.();this.#dispose=null}
 #load(i){
  this.#sound.unlock();this.#counts[i]=(this.#counts[i]+1)%4;this.#pending=true;
  this.#sound.play('paper',.64,i?.96:1.08);this.#sync();
  this.dispatchEvent(new CustomEvent('foliobalancechange',{bubbles:true,composed:true,detail:this.value}));
 }
 #sync(){
  for(const [i,side] of sides.entries()){
   const n=this.#counts[i],b=this.#r.querySelector('[data-side="'+side+'"]'),stack=this.#r.querySelector('#balance-'+side+' .stack');
   stack.replaceChildren();
   for(let j=0;j<n;j++){
    const g=document.createElementNS(ns,'g');g.setAttribute('transform',`translate(${j%2?3:-3} ${100-j*11})`);
    g.innerHTML=`<path d="M-52-7h104l-8 10h-104Z" fill="${i?'#a9bac0':'#c9b697'}" stroke="${i?'#798e95':'#9d8969'}"/><path d="M-52-8h104l-8 9h-104Z" fill="${i?'#d8e0db':'#f4e8ce'}" stroke="${i?'#7e9195':'#baa685'}"/><path d="M-52-1h92" stroke="#f7efdb" opacity=".5"/>`;
    stack.append(g);
   }
   b.setAttribute('aria-label',(n===3?'Clear ':'Add ')+stocks[i]+(n===3?' pan':' sheet')+' ('+n+' on pan)');
  }
 }
 #paint(now,reduced,renderer){
  const dt=Math.max(.02,Math.min(2,(now-this.#last)/16.67));this.#last=now;const goal=tilt(this.#counts);
  if(reduced){this.#angle=goal;this.#vel=0}else [this.#angle,this.#vel]=step(this.#angle,goal,this.#vel,dt);
  if(this.#pending&&Math.abs(this.#vel)<.25&&Math.abs(this.#angle-goal)<.55){this.#pending=false;this.#sound.play('seat',.55,1)}
  if(renderer){renderer.update(this.#angle,this.#counts);return;}
  const a=this.#angle,r=a*Math.PI/180;
  this.#r.querySelector('#beam').setAttribute('transform',`rotate(${a} 300 140)`);
  for(const [i,dist] of [-168,168].entries()){
   const y=140+Math.sin(r)*dist,x=300+Math.cos(r)*dist,side=sides[i];
   this.#r.querySelector('#balance-'+side).setAttribute('transform',`translate(${x} ${y})`);
   this.#r.querySelector('[data-side="'+side+'"]').style.setProperty('--pan-top',(y+85)/3.9+'%');
  }
 }
}
if(globalThis.customElements&&!customElements.get('pk-folio-balance'))customElements.define('pk-folio-balance',FolioBalance);
