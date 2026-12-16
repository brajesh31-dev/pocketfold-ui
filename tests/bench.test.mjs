import assert from 'node:assert/strict';
import test from 'node:test';
import {clamp,step as fiber} from '../fiber-bend/engine.mjs';
import {reading,tilt,step as balance} from '../folio-balance/engine.mjs';
test('Fiber moves toward a bounded target and springs back',()=>{
 assert.equal(clamp(NaN),0);assert.equal(clamp(100),36);
 let a=[0,0];for(let i=0;i<80;i++)a=fiber(a[0],24,a[1]);
 assert(Math.abs(a[0]-24)<.15);
 for(let i=0;i<80;i++)a=fiber(a[0],0,a[1]);
 assert(a[0]<.15);
});
test('Balance uses the two stock masses and steadily settles',()=>{
 assert.deepEqual(reading([3,2]),{left:24,right:24,balanced:true});
 assert(tilt([1,2])>0);assert(tilt([3,1])<0);
 let a=[0,0];for(let i=0;i<120;i++)a=balance(a[0],tilt([3,1]),a[1]);
 assert(Math.abs(a[0]-tilt([3,1]))<.15);
});
