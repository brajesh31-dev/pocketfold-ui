/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
export const limit=32;
export function point(x,y){
 const clip=n=>Number.isFinite(n)?Math.round(Math.min(100,Math.max(0,n))*10)/10:0;
 return Object.freeze([clip(x),clip(y)]);
}
export function syncStroke(records,stroke){
 if(!stroke.length||records.length>=limit)return records;
 return Object.freeze([...records,Object.freeze(stroke.slice(0,240).map(([x,y])=>point(x,y)))]);
}
export function shape(pts){
 return pts.length===1?`M${pts[0].join(',')}l.01,.01`:
 pts.map((p,i)=>(i?'L':'M')+p.join(',')).join(' ');
}
