import test from 'node:test';
import assert from 'node:assert/strict';
import {pointAt,lensGeometry} from '../specimen-loupe/engine.mjs';
test('pointer coordinates normalize and clamp to rendered media',()=>{
 assert.deepEqual(pointAt(150,100,{left:50,top:30,width:200,height:140}),{x:.5,y:.5});
 assert.deepEqual(pointAt(-1,900,{left:50,top:30,width:200,height:140}),{x:0,y:1});
});
test('sample pixel maps to lens center at multiple sizes and zooms',()=>{
 for(const [w,h,z] of [[450,300,2.5],[300,200,4],[900,600,1.5]]){
  const x=.23,y=.81,g=lensGeometry(w,h,x,y,z);
  assert.equal(g.left+g.diameter/2,w*x);
  assert(Math.abs(x*g.backgroundWidth+g.backgroundX-g.diameter/2)<1e-9);
  assert(Math.abs(y*g.backgroundHeight+g.backgroundY-g.diameter/2)<1e-9);
 }
});
