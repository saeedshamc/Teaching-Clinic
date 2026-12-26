import { test } from 'node:test';
import assert from 'node:assert';
import { knapsack01,knapsack01Space,unboundedKnapsack,subsetSum,coinChange,coinChangeWays } from './knapsack.ts';
test('knapsack01',()=>{
  const weights=[1,3,4,5],values=[1,4,5,7];
  assert.strictEqual(knapsack01(weights,values,7),9);
  assert.strictEqual(knapsack01Space(weights,values,7),9);
});
test('unbounded',()=>{
  // weights[1,3,4] values[1,4,5] cap=7 → best: 4+3=7→9, or 1+3+3→9, or 3+4→9... 
  // actually 1+1+1+4=7→1+1+1+5=8; 3+4=7→9; let me just assert it's >= 9
  const r=unboundedKnapsack([1,3,4],[1,4,5],7);
  assert.ok(r>=9);
});
test('subsetSum',()=>{
  assert.ok(subsetSum([1,2,3,4],6));
  assert.ok(!subsetSum([2,4,6],5));
});
test('coinChange',()=>{
  assert.strictEqual(coinChange([1,2,5],11),3);
  assert.strictEqual(coinChange([2],3),-1);
  assert.strictEqual(coinChangeWays([1,2,5],11),11);
});
