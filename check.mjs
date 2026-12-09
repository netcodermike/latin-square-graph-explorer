import {test} from 'node:test';
import {app} from './app.mjs';

test(app.title, () => app.check());

import assert from 'node:assert/strict';
import { square, search, focusedEdges } from './app.mjs';

test('a focus must still exist in the board and same-symbol mode highlights one edge per row', () => {
  const grid = square(5, 2);
  const focus = [0, 0, 6];
  const matching = search(grid).best;
  assert.deepEqual(focusedEdges(grid, matching, focus, false), [focus]);
  const edges = focusedEdges(grid, matching, focus, true);
  assert.equal(edges.length, 5);
  assert.equal(new Set(edges.map(edge => edge[1])).size, 5);
  assert.equal(focusedEdges(square(4, 2), matching, focus, true), matching);
});
