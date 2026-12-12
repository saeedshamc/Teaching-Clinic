'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { suggestions, speedup, fastest, anchoredValidation, table, PAIRS } = require('../../solutions/solutions');

test('بازبینی الگو', () => {
  const notes = suggestions('(a|b|c).*?');
  assert.ok(notes.length >= 2);
});

test('الگوی تمیز', () => {
  assert.deepStrictEqual(suggestions('^[a-z]+$'), []);
});

test('مقایسه', () => {
  const result = speedup(/needle/, /^needle/, `${'x'.repeat(200)}hay`);
  assert.strictEqual(result.same, true);
});

test('سریع‌ترین', () => {
  const best = fastest([/^a+$/, /^a+$/], 'aaa');
  assert.ok(best.ms >= 0);
});

test('لنگر', () => {
  assert.strictEqual(anchoredValidation('[a-z]+'), '^(?:[a-z]+)$');
});

test('جدول جفت‌ها', () => {
  const rows = table(PAIRS.slice(0, 2));
  assert.strictEqual(rows.length, 2);
  assert.ok(rows.every((row) => row.same));
});
