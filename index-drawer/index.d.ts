export type Material = 'linen-tape' | 'indigo-glaze' | 'terracotta' | 'slate' | 'sage-weave' | 'glass';
export interface IndexDrawerChangeDetail {
  readonly open: boolean;
  readonly selected: Material | null;
  readonly action: 'open' | 'close' | 'select';
  readonly source: 'drag' | 'pointer' | 'keyboard' | 'control';
}
export declare class IndexDrawer extends HTMLElement {
  open: boolean;
  selected: Material | null;
  imageSrc: string;
}
declare global {
  interface HTMLElementTagNameMap {'pk-index-drawer': IndexDrawer}
  interface HTMLElementEventMap {'indexdrawerchange': CustomEvent<IndexDrawerChangeDetail>}
}
