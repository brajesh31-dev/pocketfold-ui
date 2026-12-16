export interface LoupeState { readonly x:number; readonly y:number; readonly zoom:number; readonly active:boolean }
export class SpecimenLoupe extends HTMLElement { readonly value:Readonly<LoupeState>; reset():void }
declare global {
 interface HTMLElementTagNameMap {'pk-specimen-loupe':SpecimenLoupe}
 interface HTMLElementEventMap {specimenloupechange:CustomEvent<Readonly<LoupeState & {source:string}>>}
}
