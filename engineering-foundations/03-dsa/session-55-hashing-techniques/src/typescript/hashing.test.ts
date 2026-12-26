import { test } from 'node:test';
import assert from 'node:assert';
import { twoSumHash, groupAnagrams, topKFrequent, subarraySum, longestConsecutive, firstUniqueChar } from './hashing.ts';
test('twoSum',()=>assert.deepStrictEqual(twoSumHash([2,7,11,15],9),[0,1]));
test('anagrams',()=>{
  const r=groupAnagrams(['eat','tea','tan','ate','nat','bat']).map(g=>[...g].sort()).sort((a,b)=>a[0].localeCompare(b[0]));
  assert.deepStrictEqual(r,[['ate','eat','tea'],['bat'],['nat','tan']]);
});
test('topK',()=>assert.deepStrictEqual(topKFrequent([1,1,1,2,2,3],2),[1,2]));
test('subarray',()=>assert.strictEqual(subarraySum([1,1,1],2),2));
test('consecutive',()=>assert.strictEqual(longestConsecutive([100,4,200,1,3,2]),4));
test('unique',()=>assert.strictEqual(firstUniqueChar('leetcode'),'l'));
