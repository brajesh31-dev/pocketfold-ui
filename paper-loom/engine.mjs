/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
export const size=4;
export const plain=Object.freeze(Array.from({length:size**2},(_,i)=>(Math.floor(i/size)+i%size)%2===0));
export function crossing(state,i){
 if(!Number.isInteger(i)||i<0||i>=state.length)return state;
 return Object.freeze(state.map((x,j)=>i===j?!x:x));
}
