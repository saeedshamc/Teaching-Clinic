import { test } from 'node:test';
import assert from 'node:assert';
import { classify } from './classify.ts';

const gen = {
  linear: (): Array<[number,number]> => [10,100,1000,5000].map(n => [n, n*5]),
  quad: (): Array<[number,number]> => [10,100,1000,2000].map(n => [n, n*n]),
  log: (): Array<[number,number]> => [16,256,4096,65536].map(n => [n, Math.log2(n)]),
  nlogn: (): Array<[number,number]> => [10,100,1000,5000].map(n => [n, n*Math.log2(n)]),
};

test('linear', () => assert.strictEqual(classify(gen.linear()), 'O(n)'));
test('quadratic', () => assert.strictEqual(classify(gen.quad()), 'O(n^2)'));
test('log', () => assert.strictEqual(classify(gen.log()), 'O(log n)'));
test('nlogn', () => assert.strictEqual(classify(gen.nlogn()), 'O(n log n)'));
