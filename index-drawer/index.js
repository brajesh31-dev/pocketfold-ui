/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
import {drawerProgress, settleDrawer} from './engine.mjs';

const name = 'pk-index-drawer';
const samples = [
  ['linen-tape', 'Linen tape', '#c6b396'],
  ['indigo-glaze', 'Indigo glaze', '#4d5069'],
  ['terracotta', 'Terracotta', '#a45d47'],
  ['slate', 'Slate', '#737b79'],
  ['sage-weave', 'Sage weave', '#94977b'],
  ['glass', 'Glass', '#b9c7bc']
];
const template = `
<style>
:host{display:block;min-width:0;color:var(--pk-drawer-ink,#28241e);font:400 .9rem/1.45 system-ui,sans-serif}
*,*:before,*:after{box-sizing:border-box}
button,input{font:inherit}
button{color:inherit}
.case{--edge:#c7b9a2;--mono:560 .66rem/1.35 ui-monospace,monospace;position:relative;margin:0;padding:clamp(13px,4%,29px);background:var(--pk-drawer-paper,#ede6d8);border:1px solid var(--edge);border-radius:2px;box-shadow:0 5px 0 #d9cbb5,0 8px 16px #55402116}
.header{display:flex;justify-content:space-between;align-items:flex-start;gap:.6rem;margin-bottom:clamp(14px,5%,24px)}
.kicker,.marks{font:var(--mono);letter-spacing:.13em;text-transform:uppercase;margin:0}
h3{font:400 clamp(1.85rem,5vw,3.6rem)/.94 Georgia,serif;letter-spacing:-.055em;margin:.24em 0 0}
.marks{color:#605443;text-align:right;border-inline-start:1px solid var(--edge);padding-inline-start:.62rem;flex-shrink:0}
.slot{display:flex;flex-direction:column;position:relative;overflow:hidden;background:#d8ccb6;border:1px solid #b7a790;border-radius:2px;box-shadow:inset 0 4px 13px #59462928}
.draw{order:-1;display:grid;grid-template-rows:var(--track,0fr);transition:grid-template-rows .56s cubic-bezier(.26,.76,.22,1)}
.visual{min-height:0;overflow:hidden;margin-inline:9px;background:#f9f4e9;border-inline:1px solid #c9b89e;box-shadow:0 0 8px #5d4a302e}
.bin{padding:clamp(10px,4%,24px)}
fieldset{border:0;padding:0;margin:0;min-width:0}
legend{margin:0 0 .6rem;padding:0;font:var(--mono);letter-spacing:.12em;text-transform:uppercase;color:#645442}
.swatches{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(5px,2%,11px)}
label{display:block;position:relative;min-width:0;cursor:pointer;border:1px solid #d2c3ae;background:#fffaf1;padding:clamp(3px,1vw,7px)}
label:has(input:checked){border-color:#825033;box-shadow:inset 0 0 0 1px #825033}
label:has(input:focus-visible),button:focus-visible{outline:2px solid #714027;outline-offset:-3px}
input{position:absolute;opacity:0;pointer-events:none}
.swatch{display:block;aspect-ratio:1.28;background-color:var(--base);background-image:var(--sheet,none);background-position:var(--x) var(--y);background-size:300% 200%;border-radius:1px}
.caption{display:block;font:560 .66rem/1.3 system-ui,sans-serif;padding:.28rem 0 .08rem}
.pull{position:relative;width:100%;min-height:65px;display:grid;grid-template-columns:1fr minmax(36px,1.2fr) 1fr;align-items:center;gap:4px;touch-action:none;user-select:none;border:0;border-top:1px solid #c5b597;border-bottom:3px solid #ad9777;padding:8px clamp(6px,3%,16px);cursor:grab;background:#e3d6bd;box-shadow:inset 0 1px 0 #fff8e8;text-align:left}
.pull:hover{background:#e9ddc3}
.dragging .pull{cursor:grabbing}
.dragging .draw{transition:none}
.serial,.action{font:var(--mono);letter-spacing:.055em;text-transform:uppercase}
.action{text-align:right;color:#4d3929}
.handle{margin-inline:auto;width:min(100%,95px);height:25px;border:1px solid #864f36;border-top-color:#ad7356;border-radius:3px 3px 8px 8px;background:var(--pk-drawer-copper,#b47959);box-shadow:inset 0 3px 0 #e5b194,0 3px 0 #794a32,0 5px 6px #69432344;display:flex;align-items:center;justify-content:space-around;color:#562f24}
.handle:before,.handle:after{content:'';width:4px;height:4px;border-radius:50%;background:currentColor;box-shadow:0 1px 0 #e3aa8e}
.footer{border-top:1px solid var(--edge);display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between;margin-top:.9rem;padding-top:.61rem;font:var(--mono);color:#5e5242}
.footer output{color:#594129;font-weight:700}
@media(prefers-reduced-motion:reduce){.draw{transition:none}}
@media(forced-colors:active){label:has(input:checked){outline:1px solid Highlight;outline-offset:-2px}.handle{border:2px solid ButtonText}}
</style>
<section class="case" aria-label="Material archive">
  <div class="header"><div><p class="kicker">Working archive / 02</p><h3>Materials</h3></div><p class="marks">MAT.<br>001–006</p></div>
  <div class="slot">
    <button class="pull" type="button" aria-expanded="false" aria-controls="materials"><span class="serial" aria-hidden="true">TRAY 01</span><span class="handle" aria-hidden="true"></span><span class="action">Open drawer</span></button>
    <div class="draw" id="materials" inert><div class="visual"><div class="bin">
     <fieldset><legend>Material specimens</legend><div class="swatches">${samples.map(([id, label, color], i) => `<label><input type="radio" name="material" value="${id}"><span class="swatch" aria-hidden="true" style="--base:${color};--x:${(i % 3) * 50}%;--y:${i < 3 ? 0 : 100}%"></span><span class="caption">${label}</span></label>`).join('')}</div></fieldset>
    </div></div></div>

  </div>
  <div class="footer"><span>Six studio materials</span><output>No specimen selected</output></div>
</section>`;

const Base = globalThis.HTMLElement ?? class {};
export class IndexDrawer extends Base {
  static observedAttributes = ['open', 'selected', 'image-src'];
  #root; #tray; #button; #case; #gesture; #suppress = 0;
  constructor() {
    super();
    this.#root = this.attachShadow({mode:'open'});
    this.#root.innerHTML = template;
    this.#case = this.#root.querySelector('.case');
    this.#tray = this.#root.querySelector('.draw');
    this.#button = this.#root.querySelector('.pull');
    this.#button.addEventListener('click', e => {
      if (e.detail && performance.now() < this.#suppress) return;
      this.#setOpen(!this.open, e.detail ? 'pointer' : 'keyboard');
    });
    this.#root.addEventListener('keydown', e => {
      if (e.key === 'Escape' && (this.open || this.#gesture)) {
        e.preventDefault();
        if (this.#gesture) this.#finish(e, true);
        this.#button.focus();
        this.#setOpen(false, 'keyboard');
      }
    });
    this.#root.addEventListener('change', e => {
      const input = e.target;
      if (input.name !== 'material' || !input.checked || this.selected === input.value) return;
      this.selected = input.value;
      this.#emit('select', 'control');
    });
    this.#button.addEventListener('pointerdown', e => this.#start(e));
    this.#button.addEventListener('pointermove', e => this.#move(e));
    this.#button.addEventListener('pointerup', e => this.#finish(e));
    this.#button.addEventListener('pointercancel', e => this.#finish(e, true));
    this.#button.addEventListener('lostpointercapture', e => this.#finish(e, true));
  }
  connectedCallback() {
    for (const key of ['open','selected','imageSrc']) {
      if (!Object.hasOwn(this,key)) continue;
      const value = this[key];
      delete this[key];
      this[key] = value;
    }
    this.#render();
  }
  attributeChangedCallback(name) {
    if (!this.#root) return;
    if (name === 'open' && this.#gesture) this.#finish(null, true);
    this.#render();
  }
  get open() { return this.hasAttribute('open'); }
  set open(value) { this.toggleAttribute('open', Boolean(value)); }
  get selected() {
    const value = this.getAttribute('selected');
    return samples.some(([id]) => id === value) ? value : null;
  }
  set selected(value) {
    if (samples.some(([id]) => id === value)) this.setAttribute('selected', value);
    else this.removeAttribute('selected');
  }
  get imageSrc() { return this.getAttribute('image-src') ?? ''; }
  set imageSrc(value) { if(value) this.setAttribute('image-src', value); else this.removeAttribute('image-src'); }
  #render() {
    const open = this.open;
    if (!this.#gesture) this.#tray.style.setProperty('--track', open ? '1fr' : '0fr');
    if (!open && this.#tray.contains(this.#root.activeElement)) this.#button.focus();
    this.#tray.inert = !open;
    this.#button.setAttribute('aria-expanded', String(open));
    this.#button.querySelector('.action').textContent = open ? 'Close drawer' : 'Open drawer';
    for (const input of this.#root.querySelectorAll('input')) input.checked = input.value === this.selected;
    const selected = samples.find(([id]) => id === this.selected);
    this.#root.querySelector('output').textContent = selected ? `Selected: ${selected[1]}` : 'No specimen selected';
    try {
      const url = new URL(this.imageSrc, this.ownerDocument.baseURI);
      if (!this.imageSrc || !['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw Error();
      this.#case.style.setProperty('--sheet', `url(${JSON.stringify(url.href)})`);
    } catch { this.#case.style.removeProperty('--sheet'); }
  }
  #start(e) {
    if (this.#gesture || !e.isPrimary || e.button !== 0) return;
    const travel = this.#tray.querySelector('.bin').offsetHeight;
    if (!travel) return;
    this.#gesture = {id:e.pointerId,y:e.clientY,t:e.timeStamp,py:e.clientY,travel,drag:false,v:0,progress:Number(this.open)};
    this.#button.setPointerCapture(e.pointerId);
  }
  #move(e) {
    const g = this.#gesture;
    if (!g || g.id !== e.pointerId) return;
    const delta = e.clientY - g.y;
    if (!g.drag && Math.abs(delta) < 7) return;
    g.drag = true;
    this.#case.classList.add('dragging');
    if (e.timeStamp > g.t) g.v = (e.clientY - g.py) / (e.timeStamp - g.t);
    g.py = e.clientY; g.t = e.timeStamp;
    g.progress = drawerProgress(delta, g.travel, this.open);
    this.#tray.style.setProperty('--track', `${g.progress}fr`);
  }
  #finish(e, cancel = false) {
    const g = this.#gesture;
    if (!g || (e && e.pointerId != null && g.id !== e.pointerId)) return;
    this.#gesture = undefined;
    if (this.#button.hasPointerCapture(g.id)) this.#button.releasePointerCapture(g.id);
    this.#case.classList.remove('dragging');
    if (!g.drag) return;
    this.#suppress = performance.now() + 100;
    const delta = Number.isFinite(e?.clientY) ? e.clientY - g.y : g.py - g.y;
    const progress = drawerProgress(delta, g.travel, this.open);
    const next = cancel ? this.open : settleDrawer(progress, e.timeStamp - g.t < 90 ? g.v : 0, this.open);
    this.#setOpen(next, 'drag');
  }
  #setOpen(next, source) {
    if (next === this.open) { this.#render(); return; }
    this.open = next;
    this.#emit(next ? 'open' : 'close', source);
  }
  #emit(action, source) {
    const detail = Object.freeze({open:this.open, selected:this.selected, action, source});
    this.dispatchEvent(new CustomEvent('indexdrawerchange', {detail, bubbles:true, composed:true}));
  }
}
if (globalThis.customElements && !customElements.get(name)) customElements.define(name, IndexDrawer);
