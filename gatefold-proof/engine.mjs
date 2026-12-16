/** @license MIT - Copyright (c) 2026 Brajesh Kumar */
export const flat=Object.freeze({left:false,right:false});
export function fold(state,side){
 if(side!=='left'&&side!=='right')return state;
 return Object.freeze({...state,[side]:!state[side]});
}
