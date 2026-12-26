import { test } from 'node:test';
import assert from 'node:assert';
import { fibMemo,fibDp,climbingStairs,houseRobber,minCostClimbingStairs,decodeWays } from './dp_intro.ts';
test('fib',()=>{
  assert.strictEqual(fibMemo(10),55);
  assert.strictEqual(fibDp(10),55);
});
test('climbing',()=>{
  assert.strictEqual(climbingStairs(2),2);
  assert.strictEqual(climbingStairs(5),8);
});
test('houseRobber',()=>{
  assert.strictEqual(houseRobber([1,2,3,1]),4);
  assert.strictEqual(houseRobber([2,7,9,3,1]),12);
});
test('minCost',()=>{
  assert.strictEqual(minCostClimbingStairs([10,15,20]),15);
});
test('decodeWays',()=>{
  assert.strictEqual(decodeWays('12'),2);
  assert.strictEqual(decodeWays('226'),3);
});
