'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { report, riskScore, safeAlternatives, linearCheck } = require('../../solutions/solutions');

test('report الگوی سالم', () => {
  const result = report('^a+$', 'aaa');
  assert.strictEqual(result.matched, true);
  assert.strictEqual(result.risk, 0);
});

test('report الگوی خراب', () => {
  const result = report('a(');
  assert.strictEqual(result.error, 'SyntaxError');
  assert.strictEqual(result.matched, false);
});

test('riskScore', () => {
  assert.strictEqual(riskScore('^(a+)+$'), 2);
});

test('بازنویسی پرخطر', () => {
  assert.strictEqual(safeAlternatives('^(a+)+$'), '^a+$');
  assert.strictEqual(linearCheck('aaaa'), true);
});
