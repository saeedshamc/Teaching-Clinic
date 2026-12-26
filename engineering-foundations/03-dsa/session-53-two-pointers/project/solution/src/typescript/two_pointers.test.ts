import { test } from 'node:test';
import assert from 'node:assert';
import { twoSumSorted, threeSum, containerWater, isPalindromeTwoPtr, removeDuplicates, sortColors } from './two_pointers.ts';

test('twoSum', () => assert.deepStrictEqual(twoSumSorted([2,7,11,15],9),[0,1]));
test('twoSum none', () => assert.strictEqual(twoSumSorted([1,2,3],10),null));
test('threeSum', () => {
  const r = threeSum([-1,0,1,2,-1,-4]).map(t=>[...t].sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]);
  assert.deepStrictEqual(r,[[-1,-1,2],[-1,0,1]]);
});
test('container', () => assert.strictEqual(containerWater([1,8,6,2,5,4,8,3,7]),49));
test('palindrome', () => assert.ok(isPalindromeTwoPtr('A man, a plan, a canal: Panama')));
test('dedupe', () => assert.deepStrictEqual(removeDuplicates([1,1,2,2,3,3,3]),[1,2,3]));
test('colors', () => assert.deepStrictEqual(sortColors([2,0,2,1,1,0]),[0,0,1,1,2,2]));
