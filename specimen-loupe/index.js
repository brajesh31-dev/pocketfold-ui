import {clamp,pointAt,lensGeometry} from './engine.mjs';
const css=`
:host{display:block;color:#292925;font:14px/1.5 system-ui,sans-serif;min-width:0}
*{box-sizing:border-box}figure{margin:0}.surface{position:relative;overflow:hidden;aspect-ratio:3/2;background:#e6dfd3;touch-action:pan-y;cursor:crosshair}.surface.engaged{touch-action:none}
img{display:block;width:100%;height:100%;object-fit:fill}.lens{position:absolute;pointer-events:none;border:1px solid #213b51;border-radius:50%;background-color:#e8e0d3;background-repeat:no-repeat;background-origin:border-box;box-shadow:0 3px 14px #211e1960,0 0 0 3px #f9f7efb3}.lens:after,.lens:before{content:"";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#fffdf2;box-shadow:0 0 2px #172a3f}.lens:before{width:17px;height:1px}.lens:after{width:1px;height:17px}
.tools{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem .8rem;padding:.65rem 0;border-bottom:1px solid #cdc8bb}.tools label{display:flex;align-items:center;gap:.35rem}input{max-width:95px;accent-color:#294357}button{font:inherit;color:#263845;background:transparent;border:1px solid #a8aba5;padding:.3rem .62rem;min-height:44px;cursor:pointer;touch-action:manipulation}.surface:focus-visible,button:focus-visible,input:focus-visible{outline:2px solid #244564;outline-offset:3px}figcaption{font:600 10px/1.5 ui-monospace,monospace;letter-spacing:.10em;text-transform:uppercase;color:#4c585a;padding-top:.65rem}output{min-width:2.3ch}.sr{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;white-space:nowrap}
`;
export class SpecimenLoupe extends (globalThis.HTMLElement??class {}){
 static observedAttributes=['src','alt','image-src','image-alt'];
 #r;#surface;#lens;#photo;#x=.5;#y=.5;#zoom=2.5;#active=false;#pointer;#ro;
 get value(){return Object.freeze({x:this.#x,y:this.#y,zoom:this.#zoom,active:this.#active})}
 connectedCallback(){
  if(!this.#r){
   const r=this.#r=this.attachShadow({mode:'open'});
   r.innerHTML='<style>'+css+'</style><figure><div class="surface" tabindex="0" role="group" aria-label="Image inspection area" aria-describedby="help"><img draggable="false"><span class="lens" hidden aria-hidden="true"></span></div><div class="tools"><button type="button" aria-pressed="false">Inspect</button><label>Zoom <input type="range" aria-label="Zoom" min="1.5" max="4" step=".5" value="2.5"><output aria-hidden="true">2.5×</output></label><button type="button" class="reset">Reset</button></div><figcaption id="help">Hover or turn on Inspect to drag. Arrow keys move the lens. Escape closes.</figcaption><span class="sr" role="status"></span></figure>';
   this.#surface=r.querySelector('.surface');this.#lens=r.querySelector('.lens');this.#photo=r.querySelector('img');
   const surface=this.#surface;
   this.#photo.addEventListener('load',()=>{
    const {naturalWidth,naturalHeight}=this.#photo;
    if(naturalWidth&&naturalHeight)surface.style.aspectRatio=naturalWidth+' / '+naturalHeight;
   });
   this.#photo.addEventListener('error',()=>surface.style.removeProperty('aspect-ratio'));
   const move=e=>{const p=pointAt(e.clientX,e.clientY,surface.getBoundingClientRect());this.#x=p.x;this.#y=p.y;this.#active=true;this.#paint()};
   surface.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||this.#pointer===e.pointerId)move(e)});
   surface.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!surface.classList.contains('engaged')&&this.#pointer===undefined){this.#active=false;this.#paint()}});
   surface.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    if(e.pointerType!=='mouse'&&!surface.classList.contains('engaged')){move(e);this.#change('tap');return;}
    this.#pointer=e.pointerId;surface.setPointerCapture(e.pointerId);move(e);
   });
   const release=e=>{if(this.#pointer!==e.pointerId)return;this.#pointer=undefined;this.#change('pointer')};
   surface.addEventListener('pointerup',release);surface.addEventListener('pointercancel',release);surface.addEventListener('lostpointercapture',release);
   // Preserve a native click/keyboard path, but recognise a deliberate touch
   // release on a control after a captured drag, which can suppress click.
   const bindControl=(button,action)=>{
    let contact,ignoreClickUntil=0;
    button.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.isPrimary)contact={id:e.pointerId,x:e.clientX,y:e.clientY}});
    button.addEventListener('pointercancel',()=>{contact=undefined});
    button.addEventListener('pointerup',e=>{
     const start=contact;contact=undefined;
     if(!start||e.pointerId!==start.id||Math.hypot(e.clientX-start.x,e.clientY-start.y)>12)return;
     const b=button.getBoundingClientRect();
     if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)return;
     ignoreClickUntil=performance.now()+500;action();
    });
    button.addEventListener('click',e=>{if(e.detail!==0&&performance.now()<ignoreClickUntil)return;action()});
   };
   bindControl(r.querySelector('button'),()=>{const on=!surface.classList.contains('engaged');surface.classList.toggle('engaged',on);this.#active=on;this.#change('toggle')});
   bindControl(r.querySelector('.reset'),()=>this.reset('reset'));
   r.querySelector('input').addEventListener('input',e=>{this.#zoom=Number(e.target.value);this.#active=true;this.#change('zoom')});
   r.addEventListener('keydown',e=>{
    if(e.key==='Escape'){this.reset('escape');return;}
    const step={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(e.target!==surface)return;
    if(e.key==='Enter'||e.key===' '){e.preventDefault();const on=!this.#active;surface.classList.toggle('engaged',on);this.#active=on;this.#change('keyboard');return;}
    if(!step)return;
    const distance=e.shiftKey ? .12 : .04;
    e.preventDefault();this.#x=clamp(this.#x+step[0]*distance,0,1);this.#y=clamp(this.#y+step[1]*distance,0,1);this.#active=true;this.#change('keyboard');
   });
  }
  this.#ro=new ResizeObserver(()=>this.#paint());this.#ro.observe(this.#surface);this.attributeChangedCallback();
 }
 disconnectedCallback(){this.#ro?.disconnect()}
 attributeChangedCallback(){
  if(!this.#photo)return;
  this.#photo.alt=this.getAttribute('alt')??this.getAttribute('image-alt')??'';
  const source=this.getAttribute('src')??this.getAttribute('image-src');
  try{const url=new URL(source||'',this.ownerDocument.baseURI);if(source&&['http:','https:'].includes(url.protocol)&&!url.username&&!url.password){this.#photo.src=url.href;this.#lens.style.backgroundImage='url('+JSON.stringify(url.href)+')';return;}}catch{}
  this.#photo.removeAttribute('src');this.#lens.style.backgroundImage='';this.#surface.style.removeProperty('aspect-ratio');
 }
 reset(source='api'){this.#x=.5;this.#y=.5;this.#zoom=2.5;this.#active=false;this.#surface?.classList.remove('engaged');if(this.#r)this.#change(source)}
 #paint(){
  if(!this.#r)return;
  const {width,height}=this.#surface.getBoundingClientRect();
  const g=lensGeometry(width,height,this.#x,this.#y,this.#zoom);
  Object.assign(this.#lens.style,{width:g.diameter+'px',height:g.diameter+'px',left:g.left+'px',top:g.top+'px',backgroundSize:g.backgroundWidth+'px '+g.backgroundHeight+'px',backgroundPosition:g.backgroundX+'px '+g.backgroundY+'px'});
  this.#lens.hidden=!this.#active;this.#r.querySelector('output').textContent=this.#zoom+'×';
  this.#r.querySelector('input').value=String(this.#zoom);
  this.#r.querySelector('button').setAttribute('aria-pressed',String(this.#surface.classList.contains('engaged')));
 }
 #change(source){this.#paint();this.#r.querySelector('[role=status]').textContent=this.#active?'Lens at '+Math.round(this.#x*100)+' percent across, '+Math.round(this.#y*100)+' percent down; zoom '+this.#zoom+' times.':'Lens closed.';this.dispatchEvent(new CustomEvent('specimenloupechange',{bubbles:true,composed:true,detail:Object.freeze({...this.value,source})}))}
}
if(globalThis.customElements&&!customElements.get('pk-specimen-loupe'))customElements.define('pk-specimen-loupe',SpecimenLoupe);
