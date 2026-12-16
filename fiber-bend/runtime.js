/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
const cacheKey=Symbol.for('pocketfold.bench.renderer.v1');
const soundKey=Symbol.for('pocketfold.bench.audio.v1');
export function optionalStage(host,stage,name,root,paint){
 let active=true,renderer=null,frame=0,pending=false,visible=true;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const rendererURL=new URL('bench-renderer.js',root).href;
 const bitmaps={paper:new URL('assets/paper.webp',root).href,brass:new URL('assets/brass.webp',root).href};
 const tick=now=>{
  frame=0;
  if(!active||!visible||document.hidden)return;
  paint(now,motion.matches,renderer);
  frame=requestAnimationFrame(tick);
 };
 const wake=()=>{if(active&&visible&&!document.hidden&&!frame)frame=requestAnimationFrame(tick)};
 const access=()=>{
  if(!active||pending||renderer||host.hasAttribute('no-3d'))return;
  pending=true;
  (globalThis[cacheKey]??=import(rendererURL)).then(module=>{
   if(!active)return;
   renderer=module[name](stage,bitmaps,()=>motion.matches);
   stage.dataset.render='3d';wake();
  }).catch(()=>{
   if(active){stage.querySelector('.material-render')?.remove();stage.dataset.render='svg';}
  });
 };
 stage.dataset.render='svg';
 const observer=new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;if(visible){access();wake();}
 },{rootMargin:'140px'});
 observer.observe(host);document.addEventListener('visibilitychange',wake);
 wake();
 return ()=>{active=false;observer.disconnect();document.removeEventListener('visibilitychange',wake);cancelAnimationFrame(frame);renderer?.dispose();delete stage.dataset.render;};
}
export function playableSound(host,root){
 const state=()=>globalThis[soundKey]??=( {context:null,buffers:new Map()} );
 function context(){
  if(!host.hasAttribute('sound'))return null;
  try{const S=state();return S.context??=new (window.AudioContext||window.webkitAudioContext)()}catch{return null}
 }
 function unlock(){context()?.resume().catch(()=>{});}
 async function play(name,volume=.6,speed=1){
  const ctx=context();if(!ctx)return;
  try {
   await ctx.resume();
   const url=new URL('assets/'+name+'.wav',root).href;
   const buffers=state().buffers;
   if(!buffers.has(url)) buffers.set(url,fetch(url).then(r=>{if(!r.ok)throw Error('Audio unavailable');return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)));
   const buffer=await buffers.get(url);
   if(!host.isConnected||!host.hasAttribute('sound'))return;
   const voice=ctx.createBufferSource(),gain=ctx.createGain();
   voice.buffer=buffer;voice.playbackRate.value=speed;gain.gain.value=volume;
   voice.connect(gain);gain.connect(ctx.destination);voice.start();
  }catch{}
 }
 return {play,unlock};
}
