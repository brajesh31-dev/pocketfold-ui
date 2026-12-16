import test from 'node:test';
import assert from 'node:assert/strict';
import {arrangeStack,peekPose,phaseAt,samplePose,seededUnit} from '../foldout-stack/engine.mjs';
import {normalizeItems} from '../foldout-stack/index.js';
const pieces=Array.from({length:8},(_,i)=>({id:'p'+i,width:65+(i%3)*11,height:74}));
test('packing is deterministic, bounded and row cells do not overlap',()=>{
 for(const width of [290,348,630,970]){
  const {positions,minStageHeight}=arrangeStack(pieces,width,390,.75);
  assert.deepEqual(positions,arrangeStack(pieces,width,390,.75).positions);
  const ext=positions.map((p,i)=>{
   const {width:w,height:h}=pieces[i],a=p.rotation*Math.PI/180;
   return {x:p.x,y:p.y,w:Math.abs(Math.cos(a))*w+Math.abs(Math.sin(a))*h,h:Math.abs(Math.sin(a))*w+Math.abs(Math.cos(a))*h};
  });
  ext.forEach((a,i)=>{
   assert(a.x-a.w/2>=0&&a.x+a.w/2<=width);
   assert(a.y-a.h/2>=0&&a.y+a.h/2<=Math.max(390,minStageHeight)-138);
   ext.slice(i+1).forEach(b=>assert(Math.abs(a.x-b.x)>=(a.w+b.w)/2||Math.abs(a.y-b.y)>=(a.h+b.h)/2));
  });
 }
 assert.equal(seededUnit('folio'),seededUnit('folio'));
});
test('peek and spread retain stable order and motion settles exactly',()=>{
 assert(peekPose(0,5,420,390).x<peekPose(4,5,420,390).x);
 for(const open of [true,false]){
  assert.equal(phaseAt(0,{delay:25,open}),0);
  assert.equal(phaseAt(1000,{delay:25,open}),1);
  assert.equal(phaseAt(0,{reduced:true,open}),1);
 }
 const a={x:1,y:2,rotation:3,scale:.8,opacity:1},b={x:7,y:9,rotation:5,scale:1,opacity:1};
 const halfway=samplePose(a,b,.46,true);
 assert.deepEqual(samplePose(halfway,a,0,false),halfway);
 const pose=samplePose(a,b,1,true);
 for(const k of Object.keys(b))assert(Math.abs(pose[k]-b[k])<1e-9);
});
test('eight stable IDs, literal labels, safe motif and tone defaults',()=>{
 const result=normalizeItems([{id:'a',label:'<b>literal</b>',motif:'__proto__'},{id:'a',label:'Duplicate'},{id:' bad',label:'trimmed'},{id:'not ok',label:'Rejected'},...pieces]);
 assert.equal(result[0].label,'<b>literal</b>');assert.equal(result[0].motif,'frame');
 assert.equal(result.filter(x=>x.id==='a').length,1);assert(!result.some(x=>x.id==='not ok'));
 assert.deepEqual(normalizeItems(null),[]);assert(Object.isFrozen(result));assert(Object.isFrozen(result[0]));
 assert.equal(normalizeItems(Array.from({length:30},(_,i)=>({id:'tile'+i,label:'Tile'}))).length,8);
 const media=normalizeItems([{id:'sample',label:'Sample',image:{url:'https://example.test/tiles.webp',cols:3,rows:2,col:10,row:0}},{id:'fallback',label:'Fallback',image:{url:'javascript:alert(1)'}}]);
 assert.deepEqual(media[0].image,{url:'https://example.test/tiles.webp',cols:3,rows:2,col:2,row:0});
 assert.equal('image' in media[1],false);assert(Object.isFrozen(media[0].image));

});
