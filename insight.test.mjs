import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inspect} from './app.mjs';

test('Matching conflicts by row',()=>{
  const grid=[[[0],[1]],[[1],[0]]];
  assert.equal(inspect(grid,[])[0][2],2);
  assert.equal(inspect(grid,[[0,0,0]])[1][2],0);
});
