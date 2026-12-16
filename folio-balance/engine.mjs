/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
export const masses=Object.freeze([8,12]);
export function reading(counts){
 const [left,right]=counts.map((n,i)=>n*masses[i]);
 return Object.freeze({left,right,balanced:left===right});
}
export function tilt(counts){
 const {left,right}=reading(counts);
 return Math.max(-14,Math.min(14,(right-left)*.85));
}
export function step(value,goal,velocity,dt=1){
 const next=(velocity+(goal-value)*.105*dt)*Math.pow(.86,dt);
 return [value+next*dt,next];
}
