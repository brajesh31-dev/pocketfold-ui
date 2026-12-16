import assert from 'node:assert/strict';
import test from 'node:test';
import {drawerProgress, settleDrawer} from '../index-drawer/engine.mjs';

test('progress follows displacement from either committed position and stays in bounds', () => {
  assert.equal(drawerProgress(40, 100), .4);
  assert.equal(drawerProgress(-25, 100, true), .75);
  assert.equal(drawerProgress(-200, 100, true), 0);
  assert.equal(drawerProgress(200, 100), 1);
  assert.equal(drawerProgress(Infinity, 100, true), 1);
  assert.equal(drawerProgress(30, 0), 0);
});

test('settling requires useful motion or a decisive flick in either direction', () => {
  assert.equal(settleDrawer(.40), false);
  assert.equal(settleDrawer(.41), true);
  assert.equal(settleDrawer(.6, 0, true), true);
  assert.equal(settleDrawer(.59, 0, true), false);
  assert.equal(settleDrawer(.14, .9), true);
  assert.equal(settleDrawer(.86, -.9, true), false);
  assert.equal(settleDrawer(.12, 2), false);
  assert.equal(settleDrawer(.88, -2, true), true);
  assert.equal(settleDrawer(NaN, 0, true), true);
});
