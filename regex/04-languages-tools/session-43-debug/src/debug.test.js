'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { compileError, measure, riskScore, linearCheck, riskyCheck, diagnose } = require('./debug');

test('compileError برای الگوی سالم', () => {
  assert.strictEqual(compileError('a+b'), null);
});

test('compileError برای گروه ناقص', () => {
  assert.strictEqual(compileError('a('), 'SyntaxError');
});

test('compileError برای quantifier بی‌پایه', () => {
  assert.strictEqual(compileError('*a'), 'SyntaxError');
});

test('compileError برای flag نامعتبر', () => {
  assert.strictEqual(compileError('a', 'q'), 'SyntaxError');
});

test('riskScore', () => {
  assert.strictEqual(riskScore('^(a+)+$'), 2);
  assert.strictEqual(riskScore('^a+$'), 0);
  assert.strictEqual(riskScore('(a|ab)+'), 1);
});

test('measure عدد می‌دهد', () => {
  const ms = measure(() => linearCheck('aaa'));
  assert.strictEqual(typeof ms, 'number');
  assert.ok(ms >= 0);
});

test('linearCheck و riskyCheck', () => {
  assert.strictEqual(linearCheck('aaa'), true);
  assert.strictEqual(linearCheck('aaab'), false);
  assert.strictEqual(riskyCheck('aaa'), true);
  assert.strictEqual(riskyCheck('aaab'), false);
});

test('diagnose', () => {
  assert.deepStrictEqual(diagnose('^(a+)+$'), {
    pattern: '^(a+)+$',
    error: null,
    flatten: true,
    alternatives: false,
    anchors: true,
    risk: 2,
  });
});
