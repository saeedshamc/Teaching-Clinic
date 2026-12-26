import { test } from 'node:test';
import assert from 'node:assert';
import { maxSumFixed, longestUniqueSubstring, minWindowSubstring, countAnagrams, longestWithKDistinct } from './sliding_window.ts';
test('maxSum',()=>assert.strictEqual(maxSumFixed([2,1,5,1,3,2],3),9));
test('maxSum k>n',()=>assert.strictEqual(maxSumFixed([1,2],5),null));
test('unique',()=>{assert.strictEqual(longestUniqueSubstring('abcabcbb'),3);assert.strictEqual(longestUniqueSubstring('bbbbb'),1);});
test('minWindow',()=>assert.strictEqual(minWindowSubstring('ADOBECODEBANC','ABC'),'BANC'));
test('anagrams',()=>assert.strictEqual(countAnagrams('cbaebabacd','abc'),2));
test('kDistinct',()=>assert.strictEqual(longestWithKDistinct('eceba',2),3));
