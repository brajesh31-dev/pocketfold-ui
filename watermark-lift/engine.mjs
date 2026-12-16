/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
export function lightValue(value){
 return Number.isFinite(value)?Math.min(100,Math.max(0,Math.round(value))):0;
}
export function reveal(value){
 const t=Math.min(1,Math.max(0,(lightValue(value)-18)/66));
 return t*t*(3-2*t);
}
