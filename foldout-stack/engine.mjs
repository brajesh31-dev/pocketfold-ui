/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const valid=(v,fallback)=>Number.isFinite(v)?v:fallback;

export function seededUnit(key) {
  let hash=2166136261;
  for(const letter of String(key)){hash^=letter.codePointAt(0);hash=Math.imul(hash,16777619);}
  return (hash>>>0)/4294967296;
}

export function arrangeStack(items,width,height,scatter=.55) {
  const edge=14,gap=12,rowGap=7;
  const available=Math.max(1,width-edge*2);
  const amount=clamp(valid(scatter,.55),0,1);
  const visualItems=items.map(({id,width:w,height:h},index)=>{
    const span=Math.max(1,(items.length-1)/2);
    const relative=(index-(items.length-1)/2)/span;
    const degrees=relative*(5+amount*9)+(seededUnit(id+':turn')-.5)*4*amount;
    const radians=Math.abs(degrees*Math.PI/180);
    const rotatedW=w*Math.cos(radians)+h*Math.sin(radians);
    const rotatedH=h*Math.cos(radians)+w*Math.sin(radians);
    return {id,index,degrees,slot:Math.min(available,Math.ceil(rotatedW)+8),extent:Math.ceil(rotatedH)};
  });
  const rows=[];
  let row={items:[],width:0,height:0};
  // Do not turn the fan into a desktop strip. Tiles form two nested tiers;
  // long chips still wrap based on their real measured widths.
  const cap=visualItems.length>=5?Math.ceil(visualItems.length/2):visualItems.length;
  for(const item of visualItems){
    const extra=row.items.length?gap:0;
    if(row.items.length&&(row.items.length>=cap||row.width+extra+item.slot>available)){
      rows.push(row);row={items:[],width:0,height:0};
    }
    row.width+=item.slot+(row.items.length?gap:0);
    row.height=Math.max(row.height,item.extent);
    row.items.push(item);
  }
  if(row.items.length)rows.push(row);
  const curve=10+Math.round(amount*8);
  const extent=rows.reduce((sum,r)=>sum+r.height+curve,0)+Math.max(0,rows.length-1)*rowGap;
  const minStageHeight=Math.max(355,extent+160);
  const stageHeight=Math.max(height,minStageHeight);
  const mouth=stageHeight-132;
  let top=Math.max(12,mouth-extent-8);
  const positions=[];
  rows.forEach((r,tier)=>{
    const slack=Math.max(0,available-r.width);
    const sway=(tier%2===0?-1:1)*Math.min(slack*.2,18)*amount;
    let left=edge+slack/2+sway;
    r.items.forEach((item,j)=>{
      const rel=r.items.length===1?0:2*j/(r.items.length-1)-1;
      const uneven=(seededUnit(item.id+':rise')-.5)*3*amount;
      const x=left+item.slot/2;
      const y=top+r.height/2+Math.max(0,Math.min(curve,curve*rel*rel+uneven));
      positions[item.index]={x,y,rotation:item.degrees,row:tier};
      left+=item.slot+gap;
    });
    top+=r.height+curve+rowGap;
  });
  return {positions,minStageHeight};
}

export function peekPose(index,count,width,height) {
  const offset=index-(count-1)/2;
  const uneven=(seededUnit(index+':peek')-.5)*9;
  return {
    x:width/2+offset*Math.min(35,Math.max(13,width/11)),
    y:height-113+Math.abs(offset)*2+uneven,
    rotation:offset*8,
    scale:.84,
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
