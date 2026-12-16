const sheet=new URL('../assets/material-contact-sheet.webp',import.meta.url).href;
export const photos=[
 ['cotton','Cotton fold','ice',0,0],['clay','Terracotta','peach',1,0],['glaze','Sage glaze','mint',2,0],
 ['glass','Veiled glass','lilac',0,1],['linen','Natural linen','butter',1,1],['slate','Black slate','sand',2,1]
].map(([id,label,tone,col,row])=>({id,label,tone,image:{url:sheet,cols:3,rows:2,col,row}}));
export const notes=[
 ['grain','Grain','peach'],['contrast','Contrast','mint'],['balance','Balance','ice'],['edge','Cut edge','lilac'],
 ['light','Raking light','butter'],['negative','Negative space','sand'],['sequence','Sequence','mint']
].map(([id,label,tone])=>({id,label,tone}));
