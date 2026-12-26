import { test } from 'node:test';
import assert from 'node:assert';
import { mergeSort,mergeSortBottomUp,llSort,llBuild,llToList,quickSortHoare,quickSortRandom,isSorted } from './sorts_advanced.ts';
test('mergeSort',()=>assert.ok(isSorted(mergeSort([5,3,8,1,9]))));
test('mergeBottomUp',()=>assert.ok(isSorted(mergeSortBottomUp([5,3,8,1,9,2,7]))));
test('llSort',()=>assert.deepStrictEqual(llToList(llSort(llBuild([4,2,1,3]))),[1,2,3,4]));
test('quickHoare',()=>assert.ok(isSorted(quickSortHoare([5,3,8,1,9,2,7,4,6,0]))));
test('quickRandom',()=>assert.ok(isSorted(quickSortRandom([9,8,7,6,5,4,3,2,1,0]))));
