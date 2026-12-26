import { test } from 'node:test';
import assert from 'node:assert';
import { subsets,permutations,combinationSum,nQueens,generateParentheses } from './backtracking.ts';
test('subsets',()=>{
  const result=subsets([1,2,3]);
  assert.strictEqual(result.length,8);
  assert.ok(result.some(s=>s.length===0));
});
test('permutations',()=>{
  const result=permutations([1,2,3]);
  assert.strictEqual(result.length,6);
});
test('combinationSum',()=>{
  const result=combinationSum([2,3,6,7],7);
  assert.ok(result.length>=2);
});
test('nQueens',()=>{
  assert.strictEqual(nQueens(4).length,2);
});
test('generateParentheses',()=>{
  const result=generateParentheses(3);
  assert.strictEqual(result.length,5);
});
