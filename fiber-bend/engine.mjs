/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
export const max=36;
export function clamp(value){return Number.isFinite(value)?Math.min(max,Math.max(0,value)):0}
export function step(value,goal,velocity,dt=1,drag=false){
 const next=(velocity+(goal-value)*.11*dt)*Math.pow(drag ? .83 : .74,dt);
 return [Math.max(0,value+next*dt),next];
}
