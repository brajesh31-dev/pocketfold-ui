import test from 'node:test';
import assert from 'node:assert/strict';
import {flat,fold} from '../gatefold-proof/engine.mjs';
import {plain,crossing} from '../paper-loom/engine.mjs';
test('Fold or reopen either wing independently',()=>{
 const left=fold(flat,'left'),both=fold(left,'right');
 assert.deepEqual(left,{left:true,right:false});
 assert.deepEqual(both,{left:true,right:true});
 assert.deepEqual(fold(both,'left'),{left:false,right:true});
 assert.deepEqual(fold(both,'right'),left);
 assert.equal(fold(left,'center'),left);
 assert(Object.isFrozen(both));
});
test('Four independent weave edits leave all untouched crossings unchanged',()=>{
 const indices=[0,5,6,15],mixed=indices.reduce(crossing,plain);
 assert.deepEqual(mixed.flatMap((v,i)=>v!==plain[i]?[i]:[]),indices);
 assert.deepEqual(indices.reduce(crossing,mixed),plain);
 assert.equal(crossing(plain,-1),plain);
 assert(Object.isFrozen(mixed));
});
