import { test } from 'node:test';
import assert from 'node:assert';
import { mergeSort,quickSort,powerDivide,countInversions,masterTheorem } from './divide_conquer.ts';
test('mergeSort',()=>assert.deepStrictEqual(mergeSort([5,2,8,1,9,3]),[1,2,3,5,8,9]));
test('quickSort',()=>assert.deepStrictEqual(quickSort([5,2,8,1,9,3]),[1,2,3,5,8,9]));
test('power',()=>assert.strictEqual(powerDivide(2,10),1024));
test('inversions',()=>assert.strictEqual(countInversions([2,4,1,3,5]),3));
test('master',()=>assert.ok(masterTheorem(2,2,1).includes('log')));
