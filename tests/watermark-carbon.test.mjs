import test from 'node:test';
import assert from 'node:assert/strict';
import {lightValue,reveal} from '../watermark-lift/engine.mjs';
import {limit,point,syncStroke,shape} from '../carbon-duplex/engine.mjs';
test('Light is clamped and reveals gradually without overshoot',()=>{
 assert.equal(lightValue(NaN),0);assert.equal(lightValue(134),100);
 assert.equal(reveal(-15),0);assert.equal(reveal(100),1);
 assert(reveal(51)>reveal(38));assert(reveal(51)<1);
});
test('Carbon records immutable bounded strokes with a visible single-point dot',()=>{
 const points=[[-3,47.444],[42,110]];
 const state=syncStroke([],points);
 assert.deepEqual(state,[[[0,47.4],[42,100]]]);
 assert(Object.isFrozen(state)&&Object.isFrozen(state[0])&&Object.isFrozen(state[0][0]));
 assert.equal(shape(state[0]),'M0,47.4 L42,100');
 assert.match(shape([point(24,80)]),/^M24,80l/);
 const full=Array.from({length:limit},()=>points);
 assert.equal(syncStroke(full,points),full);
});
