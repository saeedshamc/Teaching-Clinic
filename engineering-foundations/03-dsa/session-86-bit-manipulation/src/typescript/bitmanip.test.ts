import { test } from 'node:test';
import assert from 'node:assert';
import { countSetBits,isPowerOfTwo,singleNumber,singleNumberII,reverseBits,missingNumber,maximumXor,countBits } from './bitmanip.ts';
test('countSetBits',()=>{
  assert.strictEqual(countSetBits(7),3);
  assert.strictEqual(countSetBits(8),1);
});
test('isPowerOfTwo',()=>{
  assert.ok(isPowerOfTwo(16));
  assert.ok(!isPowerOfTwo(18));
});
test('singleNumber',()=>{
  assert.strictEqual(singleNumber([4,1,2,1,2]),4);
});
test('singleNumberII',()=>{
  assert.strictEqual(singleNumberII([2,2,3,2]),3);
});
test('reverseBits',()=>{
  assert.strictEqual(reverseBits(1,8),128);
});
test('missingNumber',()=>{
  assert.strictEqual(missingNumber([3,0,1]),2);
});
test('maximumXor',()=>{
  assert.strictEqual(maximumXor([3,10,5,25,2]),28);
});
