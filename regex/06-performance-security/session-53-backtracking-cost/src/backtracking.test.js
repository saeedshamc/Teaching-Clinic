'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { CASES, timeIt, measure, doublingSteps, matches } = require('./backtracking');

test('الگوهای ساده', () => {
  assert.strictEqual(/^a+$/.test('aaaa'), true);
  assert.strictEqual(/^a+$/.test('aaab'), false);
});

test('نتیجهٔ الگوهای کند هم درست است', () => {
  const { slow } = CASES.find((item) => item.slow);
  assert.strictEqual(slow, true);
  assert.strictEqual(/^(a+)+$/.test('aaa'), true);
});

test('timeIt عدد برمی‌گرداند', () => {
  const elapsed = timeIt(() => /^a+$/.test('aaaa'), 100);
  assert.strictEqual(typeof elapsed, 'number');
  assert.ok(elapsed >= 0);
});

test('measure پذیرش', () => {
  const ms = measure(/^a+$/, 'aaaa', 10);
  assert.ok(ms >= 0 && ms < 1000);
});

test('doublingSteps', () => {
  const steps = doublingSteps(/^a+$/, (n) => `${'a'.repeat(n)}b`, [4, 8]);
  assert.deepStrictEqual(steps.map((step) => step.size), [4, 8]);
  assert.ok(steps.every((step) => typeof step.ms === 'number'));
});

test('matches', () => {
  assert.deepStrictEqual(matches(/^a+$/, ['a', 'b']), [true, false]);
});
