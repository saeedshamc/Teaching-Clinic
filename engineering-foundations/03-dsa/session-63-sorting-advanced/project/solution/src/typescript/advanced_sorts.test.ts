import { test } from 'node:test';
import assert from 'node:assert';
import { heapSort,countingSort,radixSort,bucketSort,isSorted } from './advanced_sorts.ts';
test('heap',()=>assert.deepStrictEqual(heapSort([4,10,3,5,1]),[1,3,4,5,10]));
test('counting',()=>assert.deepStrictEqual(countingSort([4,2,2,8,3,3,1]),[1,2,2,3,3,4,8]));
test('radix',()=>assert.deepStrictEqual(radixSort([170,45,75,90,802,24,2,66]),[2,24,45,66,75,90,170,802]));
test('bucket',()=>assert.ok(isSorted(bucketSort([0.42,0.32,0.33,0.52,0.37,0.47,0.51]))));
test('random',()=>{
  const a=Array.from({length:200},(_,i)=>(i*7919)%1000);
  for(const s of [heapSort,countingSort,radixSort])assert.ok(isSorted(s(a)));
});
