import { test } from 'node:test';
import assert from 'node:assert';
import { matrixChainOrder, burstBalloons, tspBitmask, partitionKEqual, maxSumRectangle } from './dp_interval.ts';

test('matrixChain', () => assert.strictEqual(matrixChainOrder([10, 20, 30, 40]), 18000));
test('burstBalloons', () => assert.strictEqual(burstBalloons([3, 1, 5, 8]), 167));
test('tsp', () => {
  const dist = [[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]];
  assert.strictEqual(tspBitmask(dist), 80);
});
test('partitionK', () => {
  assert.ok(partitionKEqual([4, 3, 2, 3, 5, 2, 1], 4));
  assert.ok(!partitionKEqual([4, 3, 2, 3, 5, 2, 1], 3));
});
test('maxSumRectangle', () => {
  const matrix = [[1, 2, -1, -4, 5], [4, -2, -5, -3, -4], [-1, 3, 1, -1, 5], [-4, -5, -2, -3, -1]];
  assert.strictEqual(maxSumRectangle(matrix), 8);
});
