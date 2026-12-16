/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const valid=(v,fallback)=>Number.isFinite(v)?v:fallback;

export function seededUnit(key) {
  let hash=2166136261;
  for(const letter of String(key)){hash^=letter.codePointAt(0);hash=Math.imul(hash,16777619);}
  return (hash>>>0)/4294967296;
}

export function arrangeStack(items,width,height,scatter=.5) {
  const padding=14,gap=11;
  const available=Math.max(1,width-2*padding);
  const rows=[];
  let row={items:[],width:0,height:0};
  const amount=clamp(valid(scatter,.5),0,1);
  const prepared=items.map(({id,width:w,height:h},index)=>{
    const degrees=(seededUnit(id+':turn')-.5)*16*amount;
    const inset=Math.ceil(Math.max(w,h)*Math.abs(Math.sin(degrees*Math.PI/180))/2)+3;
    return {id,index,degrees,w,h,slot:Math.min(available,w+2*inset),extent:h+2*inset};
  });
  for(const item of prepared) {
    const extra=row.items.length?gap:0;
    if(row.items.length&&row.width+extra+item.slot>available){rows.push(row);row={items:[],width:0,height:0};}
    row.width+=item.slot+(row.items.length?gap:0);
    row.height=Math.max(row.height,item.extent);
    row.items.push(item);
  }
  if(row.items.length)rows.push(row);
  const desired=rows.reduce((sum,r)=>sum+r.height,0)+Math.max(0,rows.length-1)*gap;
  // Expanded rows sit above the folder. Small containers grow through minStageHeight.
  const minStageHeight=Math.max(390,desired+208);
  const stageHeight=Math.max(height,minStageHeight);
  const floor=stageHeight-152;
  let top=Math.max(12,(floor-desired)*.46);
  const positions=[];
  for(const r of rows) {
    const slack=available-r.width;
    const sway=(seededUnit(r.items[0].id+':row')-.5)*Math.min(24,slack)*amount;
    let left=padding+slack*.5+sway;
    for(const item of r.items) {
      const x=left+item.slot/2;
      const y=top+r.height/2;
      positions[item.index]={x,y,rotation:item.degrees,row:rows.indexOf(r)};
      left+=item.slot+gap;
    }
    top+=r.height+gap;
  }
  return {positions,minStageHeight};
}

export function peekPose(index,count,width,height) {
  const offset=index-(count-1)/2;
  return {
    x:width/2+offset*Math.min(24,Math.max(9,width/17)),
    y:height-132+Math.abs(offset)*1.7,
    rotation:offset*5,
    scale:.76,
    opacity:1
  };
}

export function phaseAt(elapsed,{delay=0,duration=570,open=true,reduced=false}={}) {
  const t=clamp((elapsed-delay)/duration,0,1);
  if(reduced||t>=1)return 1;
  if(t<=0)return 0;
  if(!open)return 1-Math.pow(1-t,3);
  // A brief acceleration and a single shallow overshoot, then a continuous settle.
  const s=1.38;
  return 1+(s+1)*Math.pow(t-1,3)+s*Math.pow(t-1,2);
}

export function samplePose(from,to,progress,open) {
  const t=clamp(progress,0,1.12);
  const linear=(key)=>from[key]+(to[key]-from[key])*t;
  const lift=open?Math.sin(Math.PI*clamp(t,0,1))*9:0;
  return {x:linear('x'),y:linear('y')-lift,rotation:linear('rotation'),scale:linear('scale'),opacity:clamp(linear('opacity'),0,1)};
}
