import { test } from 'node:test';
import assert from 'node:assert';
import { wordBreak,minWordBreak,longestPalindromicSubstring,palindromePartitioningMinCuts,maxProfitJobScheduling } from './dp_classic2.ts';
test('wordBreak',()=>{
  assert.ok(wordBreak('leetcode',['leet','code']));
  assert.ok(!wordBreak('catsandog',['cats','dog','sand','and','cat']));
});
test('minWordBreak',()=>{
  assert.strictEqual(minWordBreak('leetcode',['leet','code']),2);
  assert.strictEqual(minWordBreak('catsandog',['cats','dog','sand','and','cat']),-1);
});
test('longestPalindrome',()=>{
  assert.ok(['bab','aba'].includes(longestPalindromicSubstring('babad')));
  assert.strictEqual(longestPalindromicSubstring('cbbd'),'bb');
});
test('palindromePartitioning',()=>{
  assert.strictEqual(palindromePartitioningMinCuts('aab'),1);
  assert.strictEqual(palindromePartitioningMinCuts('a'),0);
});
test('maxProfitJobs',()=>{
  assert.strictEqual(maxProfitJobScheduling([1,2,3,3],[3,4,5,6],[50,10,40,70]),120);
});
