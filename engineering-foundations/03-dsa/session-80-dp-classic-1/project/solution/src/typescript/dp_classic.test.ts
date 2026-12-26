import { test } from 'node:test';
import assert from 'node:assert';
import { longestIncreasingSubsequence,lisBinarySearch,longestCommonSubsequence,editDistance,maxSubarray,maxProductSubarray,uniquePaths } from './dp_classic.ts';
test('lis',()=>{
  assert.strictEqual(longestIncreasingSubsequence([10,9,2,5,3,7,101,18]),4);
  assert.strictEqual(lisBinarySearch([10,9,2,5,3,7,101,18]),4);
});
test('lcs',()=>{
  assert.strictEqual(longestCommonSubsequence('abcde','ace'),3);
  assert.strictEqual(longestCommonSubsequence('abc','def'),0);
});
test('editDistance',()=>{
  assert.strictEqual(editDistance('kitten','sitting'),3);
  assert.strictEqual(editDistance('','abc'),3);
});
test('maxSubarray',()=>{
  assert.strictEqual(maxSubarray([-2,1,-3,4,-1,2,1,-5,4]),6);
});
test('maxProduct',()=>{
  assert.strictEqual(maxProductSubarray([2,3,-2,4]),6);
  assert.strictEqual(maxProductSubarray([-2,0,-1]),0);
});
test('uniquePaths',()=>{
  assert.strictEqual(uniquePaths(3,7),28);
});
