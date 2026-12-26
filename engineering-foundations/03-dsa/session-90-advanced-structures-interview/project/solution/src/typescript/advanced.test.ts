import { test } from 'node:test';
import assert from 'node:assert';
import { LRUCache,minWindow,longestConsecutive,slidingWindowMax } from './advanced.ts';
test('lru',()=>{
  const cache=new LRUCache(2);
  cache.put(1,1);cache.put(2,2);
  assert.strictEqual(cache.get(1),1);
  cache.put(3,3);
  assert.strictEqual(cache.get(2),-1);
});
test('minWindow',()=>{
  assert.strictEqual(minWindow('ADOBECODEBANC','ABC'),'BANC');
  assert.strictEqual(minWindow('a','a'),'a');
});
test('longestConsecutive',()=>{
  assert.strictEqual(longestConsecutive([100,4,200,1,3,2]),4);
});
test('slidingWindowMax',()=>{
  assert.deepStrictEqual(slidingWindowMax([1,3,-1,-3,5,3,6,7],3),[3,3,5,5,6,7]);
});
