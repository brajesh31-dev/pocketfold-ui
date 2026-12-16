/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
import {arrangeStack,peekPose,phaseAt,samplePose} from './engine.mjs';

const defaultItems=[
  {id:'negative-space',label:'Negative space',motif:'orbit',tone:'ice'},
  {id:'material',label:'Material',motif:'ribs',tone:'peach'},
  {id:'alignment',label:'Alignment',motif:'frame',tone:'mint'},
  {id:'light',label:'Light study',motif:'sun',tone:'lilac'},
  {id:'edge',label:'Edge tension',motif:'edge',tone:'butter'},
  {id:'contrast',label:'Contrast',motif:'ring',tone:'sand'}
];
const motifs={orbit:'<circle cx="24" cy="24" r="5"/><ellipse cx="24" cy="24" rx="18" ry="9" transform="rotate(-28 24 24)"/>',ribs:'<path d="M6 34Q24 5 42 34M11 34Q24 12 37 34M16 34Q24 19 32 34"/>',frame:'<path d="M7 15V7h8m18 0h8v8m0 18v8h-8m-18 0H7v-8M15 24h18m-9-9v18"/>',sun:'<circle cx="24" cy="24" r="9"/><path d="M24 4v7m0 26v7M4 24h7m26 0h7M10 10l5 5m18 18 5 5m0-28-5 5M15 33l-5 5"/>',edge:'<path d="M7 37 24 8l17 29Zm8-7h18m-9-15v22"/>',ring:'<circle cx="20" cy="24" r="13"/><circle cx="28" cy="24" r="13"/><path d="M24 12v24"/>'};
const tones={ice:'#dceafa',peach:'#f5dfd1',mint:'#dae9dc',lilac:'#e5def5',butter:'#f6eac9',sand:'#eee4d5'};
const MAX_ITEMS=8;
const base='pk-foldout-stack';
const simple=(value,max)=>typeof value==='string'?value.trim().slice(0,max):'';

export function normalizeItems(input) {
  const out=[],seen=new Set();
  for(const item of (Array.isArray(input)?input.slice(0,50):[])){
    const id=simple(item?.id,40),label=simple(item?.label,46);
    if(!/^[a-z0-9][a-z0-9-]*$/i.test(id)||!label||seen.has(id))continue;
    seen.add(id);
    const motif=Object.hasOwn(motifs,item.motif)?item.motif:'frame';
    const tone=Object.hasOwn(tones,item.tone)?item.tone:'ice';
    out.push(Object.freeze({id,label,motif,tone}));
    if(out.length>=MAX_ITEMS)break;
  }
  return Object.freeze(out);
}

const style=`
:host{display:block;--pk-paper:#fffdf8;--pk-blue:#294983;--pk-ink:#182331;--pk-rule:#d5d9d7;--pk-muted:#51606b;color:var(--pk-ink);font-family:system-ui,sans-serif;min-width:0}
*{box-sizing:border-box}
.scene{position:relative;isolation:isolate;min-height:390px;margin:0;overflow:hidden;background:
linear-gradient(#d5d9d757 1px,transparent 1px) 0 0/32px 32px,
linear-gradient(90deg,#d5d9d757 1px,transparent 1px) 0 0/32px 32px,
radial-gradient(ellipse at 47% 35%,#fffdfa,#f2f3ee 78%);}
.scene::before,.scene::after{position:absolute;z-index:0;color:#657388;font:11px ui-monospace,monospace;pointer-events:none}
.scene::before{content:'＋';top:14px;left:16px}.scene::after{content:'＋';right:16px;bottom:14px}
.layer{position:absolute;inset:0;z-index:2;pointer-events:none}
.piece{position:absolute;left:0;top:0;transform-origin:center;display:grid;place-items:center;border:1px solid #243a4f38;background:var(--tone);color:#172837;box-shadow:0 3px 2px #21344b14,0 8px 14px #20334c20}
.tile{width:clamp(53px,10vw,78px);height:clamp(59px,11vw,83px);border-radius:12px;padding:8px 6px 5px;gap:1px;grid-template-rows:1fr auto}
.tile svg{width:clamp(25px,4vw,40px);height:auto;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.tile span{font-size:8px;font-weight:670;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.chip{width:max-content;max-width:140px;padding:6px 11px;border-radius:999px;white-space:nowrap;font-size:12px;font-weight:700}
.chip span{max-width:100%;overflow:hidden;text-overflow:ellipsis}
.folder{position:absolute;z-index:4;bottom:22px;left:50%;transform:translateX(-50%);width:min(362px,calc(100% - 38px));height:136px;isolation:isolate;cursor:pointer;text-align:left;background:none;border:0;padding:0;font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}
.folder:focus-visible{outline:3px solid var(--pk-blue);outline-offset:7px;border-radius:14px}
.back{z-index:1;position:absolute;bottom:26px;height:126px;left:50%;width:min(362px,calc(100% - 38px));transform:translateX(-50%);border:1px solid #b4bbaf;border-radius:15px 23px 12px 12px;background:linear-gradient(155deg,#eaece1,#d4ddcf);box-shadow:0 6px 16px #172c331a;pointer-events:none}
.folder svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1;overflow:visible;filter:drop-shadow(0 8px 8px #182c4424)}
.front{fill:var(--pk-paper);stroke:#a7b1a9;stroke-width:1}
.seam{stroke:#cbd2c8;stroke-width:1;stroke-dasharray:2 4}
.copy{position:absolute;inset:40px 23px 16px;display:grid;grid-template-columns:minmax(0,1fr) 37px;gap:10px;align-items:center}
.label small,.label strong,.label em{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.label small{font:650 9px ui-monospace,monospace;letter-spacing:.16em;color:var(--pk-blue);text-transform:uppercase}
.label strong{font:500 clamp(21px,4vw,32px)/1.12 Georgia,serif;margin:4px 0}
.label em{font:450 12px/1.25 system-ui,sans-serif;color:var(--pk-muted)}
.action{display:grid;place-items:center;width:37px;height:37px;border:1px solid #b9c8dc;background:#e9eff8;border-radius:50%;color:var(--pk-blue);font-size:22px;line-height:1}
.folder[aria-expanded=true] .action{color:white;background:var(--pk-blue);border-color:var(--pk-blue)}
.assist{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}
@media(forced-colors:active){.folder,.piece,.action{border:1px solid ButtonText}.front{fill:Canvas;stroke:ButtonText}.action{color:ButtonText}}
`;

export class FoldoutStack extends (globalThis.HTMLElement??class{}) {
  static observedAttributes=['title-text','description','trigger','presentation','scatter'];
  #root;#scene;#button;#items=normalizeItems(defaultItems);#nodes=[];#poses=[];#job=0;#observer;#media;#motionChange;
  #pinned=false;#hover=false;#suppressed=false;#initial=true;#shown=false;
  get items(){return this.#items}
  set items(input){this.#items=normalizeItems(input);if(this.#scene)this.#rebuild()}
  get open(){return this.#pinned||this.#hover}
  set open(value){this.#pinned=Boolean(value);this.#hover=false;this.#sync('api',false)}
  get value(){return Object.freeze({open:this.open,pinned:this.#pinned,items:this.#items})}

  connectedCallback(){
    if(!this.#root){
      this.#root=this.attachShadow({mode:'open'});
      this.#root.innerHTML='<style>'+style+'</style><figure class="scene" part="stage"><div class="back" aria-hidden="true"></div><div class="layer" aria-hidden="true"></div><button class="folder" part="folder" type="button" aria-expanded="false" aria-controls="contents"><svg viewBox="0 0 362 136" preserveAspectRatio="none" aria-hidden="true"><path class="front" d="M.5 34Q.5 18 16 18h110c14 0 21 9 30 20h189q16 0 16 16v64q0 17-17 17H17Q.5 135 .5 118Z"/><path class="seam" d="M17 119h328"/></svg><span class="copy"><span class="label"><small></small><strong></strong><em></em></span><span class="action" aria-hidden="true">+</span></span></button><ul class="assist" id="contents" hidden></ul></figure>';
      this.#scene=this.#root.querySelector('.scene');
      this.#button=this.#root.querySelector('.folder');
      this.#button.addEventListener('pointerenter',event=>{
        if(event.pointerType==='mouse'&&this.getAttribute('trigger')!=='click'&&!this.#suppressed&&!this.#pinned){this.#hover=true;this.#sync('pointer',true)}
      });
      this.#scene.addEventListener('pointerleave',()=>{
        this.#suppressed=false;
        if(this.#hover){this.#hover=false;this.#sync('pointer',true)}
      });
      this.#button.addEventListener('click',event=>{
        this.#pinned=!this.#pinned;this.#hover=false;
        if(!this.#pinned)this.#suppressed=true;
        this.#sync(event.detail===0?'keyboard':'click',true);
      });
      this.#scene.addEventListener('keydown',event=>{
        if(event.key==='Escape'&&this.open){event.preventDefault();this.#pinned=false;this.#hover=false;this.#suppressed=true;this.#sync('escape',true)}
      });
    }
    this.#media=this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)');
    this.#motionChange=()=>this.#layout(false);
    this.#media?.addEventListener?.('change',this.#motionChange);
    if(globalThis.ResizeObserver){this.#observer=new ResizeObserver(()=>this.#layout(false));this.#observer.observe(this.#scene);}
    this.#rebuild();
  }

  disconnectedCallback(){
    this.#observer?.disconnect();this.#media?.removeEventListener?.('change',this.#motionChange);
    this.ownerDocument.defaultView?.cancelAnimationFrame(this.#job);this.#job=0;
  }

  attributeChangedCallback(name){
    if(!this.#scene)return;
    if(name==='presentation')this.#rebuild();
    else if(name==='trigger'){this.#hover=false;this.#sync('configuration',false);}
    else{this.#labels();if(name==='scatter')this.#layout(false);}
  }

  #labels(){
    const title=simple(this.getAttribute('title-text'),52)||'Material studies';
    const descr=simple(this.getAttribute('description'),86)||'Samples from the studio index';
    const set=(sel,value)=>this.#root.querySelector(sel).textContent=value;
    set('.label strong',title);set('.label em',descr);
    set('.label small','Index 01 / '+String(this.#items.length).padStart(2,'0')+' pieces');
    set('.action',this.open?'−':'+');
    this.#button.setAttribute('aria-label',title+': '+descr);
  }

  #rebuild(){
    const doc=this.ownerDocument,layer=this.#root.querySelector('.layer'),list=this.#root.querySelector('ul');
    const chips=this.getAttribute('presentation')==='chips';
    this.#nodes=this.#items.map(item=>{
      const piece=doc.createElement('div'),label=doc.createElement('span');
      piece.className='piece '+(chips?'chip':'tile');piece.style.setProperty('--tone',tones[item.tone]);
      if(!chips)piece.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true">'+motifs[item.motif]+'</svg>';
      label.textContent=item.label;piece.append(label);return piece;
    });
    layer.replaceChildren(...this.#nodes);
    list.replaceChildren(...this.#items.map(item=>{const li=doc.createElement('li');li.textContent=item.label;return li}));
    this.#initial=true;this.#sync('configuration',false);this.#layout(false);
  }

  #sync(source,emit){
    if(!this.#scene)return;
    const changed=this.#shown!==this.open;
    this.#shown=this.open;
    this.#button.setAttribute('aria-expanded',String(this.open));
    this.#root.querySelector('ul').hidden=!this.open;
    this.#labels();
    if(changed)this.#layout(true);
    if(emit)this.dispatchEvent(new CustomEvent('foldoutstackchange',{detail:Object.freeze({...this.value,source}),bubbles:true,composed:true}));
  }

  #layout(animate){
    if(!this.#scene||!this.#nodes.length)return;
    const w=this.#scene.clientWidth;if(w<30)return;
    const raw=this.getAttribute('scatter'),scatter=raw===null?.56:Math.max(0,Math.min(1,Number(raw)||0));
    const content=this.#nodes.map((node,i)=>({id:this.#items[i].id,width:node.offsetWidth,height:node.offsetHeight}));
    const probe=arrangeStack(content,w,390,scatter);
    // Apply the height independently of open/closed state, preserving surrounding layout.
    this.#scene.style.minHeight=probe.minStageHeight+'px';
    const h=this.#scene.clientHeight,layout=arrangeStack(content,w,h,scatter);
    const target=this.#nodes.map((_,i)=>this.open?{...layout.positions[i],scale:1,opacity:1}:peekPose(i,this.#nodes.length,w,h));
    const view=this.ownerDocument.defaultView;
    if(this.#job)view.cancelAnimationFrame(this.#job);this.#job=0;
    const before=this.#poses.length===target.length?this.#poses:target;
    const paint=next=>{
      this.#poses=next;
      next.forEach(({x,y,rotation,scale,opacity},i)=>{
        const node=this.#nodes[i];node.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) rotate('+rotation+'deg) scale('+scale+')';
        node.style.opacity=opacity;node.style.zIndex=String(this.open?target.length-i:i+1);
      });
    };
    if(!animate||this.#initial||this.#media?.matches||!view){paint(target);this.#initial=false;return;}
    const open=this.open,started=view.performance.now(),duration=open?540:290;
    const step=now=>{
      const elapsed=now-started;
      paint(target.map((to,i)=>samplePose(before[i],to,phaseAt(elapsed,{duration,open,delay:(open?i:target.length-1-i)*(open?31:17)}),open)));
      if(elapsed<duration+(target.length-1)*(open?31:17))this.#job=view.requestAnimationFrame(step);else{paint(target);this.#job=0;}
    };
    this.#job=view.requestAnimationFrame(step);
  }
}
if(globalThis.customElements&&!customElements.get(base))customElements.define(base,FoldoutStack);
