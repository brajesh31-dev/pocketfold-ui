export const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number.isFinite(v)?v:min));
export function pointAt(x,y,rect){
 return {x:clamp((x-rect.left)/Math.max(1,rect.width),0,1),y:clamp((y-rect.top)/Math.max(1,rect.height),0,1)};
}
export function lensGeometry(width,height,x,y,zoom){
 const diameter=Math.min(152,width*.38,height*.55),z=clamp(zoom,1.5,4);
 const px=width*clamp(x,0,1),py=height*clamp(y,0,1);
 return {diameter,left:px-diameter/2,top:py-diameter/2,backgroundWidth:width*z,backgroundHeight:height*z,backgroundX:diameter/2-px*z,backgroundY:diameter/2-py*z};
}
