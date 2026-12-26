import { test } from 'node:test';
import assert from 'node:assert';
import { FenwickTree,FenwickTree2D } from './fenwick.ts';
test('basic',()=>{
  const ft=new FenwickTree([1,2,3,4,5]);
  assert.strictEqual(ft.query(0),1);
  assert.strictEqual(ft.query(4),15);
  assert.strictEqual(ft.rangeQuery(1,3),9);
});
test('update',()=>{
  const ft=new FenwickTree([1,2,3,4,5]);
  ft.update(2,10);
  assert.strictEqual(ft.query(4),25);
});
test('fenwick2d',()=>{
  const ft=new FenwickTree2D([[1,2,3],[4,5,6],[7,8,9]]);
  assert.strictEqual(ft.query(2,2),45);
  assert.strictEqual(ft.rangeQuery(0,0,1,1),12);
});
