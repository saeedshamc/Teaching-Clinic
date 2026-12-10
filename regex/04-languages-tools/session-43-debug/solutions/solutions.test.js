'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { compileError, riskScore, report, safeAlternatives, linearCheck } = require('./solutions');

test('compileError', () => {
  assert.strictEqual(compileError('a+'), null);
  assert.strictEqual(compileError('a('), 'SyntaxError');
  assert.strictEqual(compileError('*a'), 'SyntaxError');
});

test('riskScore', () => {
  assert.strictEqual(riskScore('^(a+)+$'), 2);
  assert.strictEqual(riskScore('^a+$'), 0);
  assert.strictEqual(riskScore('(a|ab)+'), 1);
});

test('report ساختار درست', () => {
  const result = report('^a+$', 'aaa');
  assert.strictEqual(result.matched, true);
  assert.strictEqual(result.error, null);
  assert.strictEqual(typeof result.ms, 'number');
});

test('safeAlternatives', () => {
  assert.strictEqual(safeAlternatives('^(a+)+$'), '^a+$');
  assert.strictEqual(safeAlternatives('^a+$'), '^a+$');
});

test('نسخهٔ امن همان نتیجه را می‌دهد', () => {
  assert.strictEqual(linearCheck('aaa'), true);
  assert.strictEqual(linearCheck('aaab'), false);
});
