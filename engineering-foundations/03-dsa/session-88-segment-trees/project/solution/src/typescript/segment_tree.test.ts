import { test } from 'node:test';
import assert from 'node:assert';
import { SegmentTree, SegmentTreeLazy } from './segment_tree.ts';

test('basicQuery', () => {
  const st = new SegmentTree([1, 3, 5, 7, 9, 11]);
  assert.strictEqual(st.query(0, 5), 36);
  assert.strictEqual(st.query(1, 3), 15);
});

test('update', () => {
  const st = new SegmentTree([1, 2, 3, 4, 5]);
  st.update(2, 10);
  assert.strictEqual(st.query(0, 4), 22);
});

test('lazyRangeUpdate', () => {
  const st = new SegmentTreeLazy([1, 2, 3, 4, 5]);
  st.rangeUpdate(1, 3, 10);
  assert.strictEqual(st.query(0, 4), 45);
  st.rangeUpdate(0, 4, 1);
  assert.strictEqual(st.query(0, 4), 50);
});
