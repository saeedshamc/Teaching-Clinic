import { test } from 'node:test';
import assert from 'node:assert';
import { reverseInPlace, rotate, dedupeSorted, moveZeros, maxSubarray, twoSumSorted, isPalindrome } from './array_utils.ts';

test('reverse', () => { const a=[1,2,3,4]; reverseInPlace(a); assert.deepStrictEqual(a,[4,3,2,1]); });
test('rotate', () => { assert.deepStrictEqual(rotate([1,2,3,4,5],2),[4,5,1,2,3]); assert.deepStrictEqual(rotate([1,2,3],0),[1,2,3]); });
test('dedupe', () => assert.deepStrictEqual(dedupeSorted([1,1,2,2,3]),[1,2,3]));
test('moveZeros', () => assert.deepStrictEqual(moveZeros([0,1,0,3,12]),[1,3,12,0,0]));
test('maxSubarray', () => assert.strictEqual(maxSubarray([-2,1,-3,4,-1,2,1,-5,4]),6));
test('twoSum', () => { assert.deepStrictEqual(twoSumSorted([2,7,11,15],9),[0,1]); assert.strictEqual(twoSumSorted([1,2,3],10),null); });
test('palindrome', () => { assert.ok(isPalindrome('A man, a plan, a canal: Panama')); assert.ok(!isPalindrome('hello')); });
