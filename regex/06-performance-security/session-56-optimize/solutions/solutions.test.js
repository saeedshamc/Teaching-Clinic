'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { suggestions, speedup, fastest, anchoredValidation } = require('./solutions');

test('suggestions', () => {
  assert.ok(suggestions('(a|b|c)').some((note) => note.includes('کلاس کاراکتر')));
  assert.ok(suggestions('(\\w+)').some((note) => note.includes('non-capturing')));
  assert.ok(suggestions('a.*?b').some((note) => note.includes('تنبل')));
  assert.ok(suggestions('\\d{3}').some((note) => note.includes('لنگر')));
});

test('الگوی کامل پیشنهاد کمی دارد', () => {
  assert.deepStrictEqual(suggestions('^\\d{3}$'), []);
});

test('speedup', () => {
  const result = speedup(/needle/, /^needle/, `${'x'.repeat(500)}hay`);
  assert.strictEqual(result.same, true);
  assert.strictEqual(typeof result.ratio, 'number');
});

test('fastest', () => {
  const best = fastest([/a/, /b/], 'a');
  assert.ok(best.ms >= 0);
  assert.ok(best.pattern instanceof RegExp);
});

test('anchoredValidation', () => {
  assert.strictEqual(anchoredValidation('\\d+'), '^(?:\\d+)$');
  assert.strictEqual(anchoredValidation('^\\d+$'), '^\\d+$');
});

test('نتیجهٔ لنگر عوض نمی‌شود', () => {
  const plain = /^\d+$/;
  const wrapped = new RegExp(anchoredValidation('\\d+'));
  assert.strictEqual(plain.test('123'), wrapped.test('123'));
  assert.strictEqual(plain.test('12a'), wrapped.test('12a'));
});
