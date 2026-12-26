import { test } from 'node:test';
import assert from 'node:assert';
import { bubbleSort,selectionSort,insertionSort,isSorted } from './basic_sorts.ts';
test('bubble',()=>assert.deepStrictEqual(bubbleSort([5,3,8,1]),[1,3,5,8]));
test('selection',()=>assert.deepStrictEqual(selectionSort([5,3,8,1]),[1,3,5,8]));
test('insertion',()=>assert.deepStrictEqual(insertionSort([5,3,8,1]),[1,3,5,8]));
test('random',()=>{
  const a=Array.from({length:50},(_,i)=>(i*37)%100);
  for(const s of [bubbleSort,selectionSort,insertionSort])assert.ok(isSorted(s(a)));
});
