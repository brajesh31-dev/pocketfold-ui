export type Motif='orbit'|'ribs'|'frame'|'sun'|'edge'|'ring';
export type Tone='ice'|'peach'|'mint'|'lilac'|'butter'|'sand';
export interface FoldoutItem {id:string;label:string;motif?:Motif;tone?:Tone}
export interface FoldoutState {readonly open:boolean;readonly pinned:boolean;readonly items:readonly Readonly<FoldoutItem>[]}
export interface FoldoutChange extends FoldoutState {readonly source:'pointer'|'keyboard'|'click'|'escape'}
export function normalizeItems(input:unknown):readonly Readonly<FoldoutItem>[];
export class FoldoutStack extends HTMLElement {
 get items():readonly Readonly<FoldoutItem>[];set items(value:readonly FoldoutItem[]);
 open:boolean;readonly value:Readonly<FoldoutState>;
}
declare global {
 interface HTMLElementTagNameMap {'pk-foldout-stack':FoldoutStack}
 interface HTMLElementEventMap {foldoutstackchange:CustomEvent<Readonly<FoldoutChange>>}
}
