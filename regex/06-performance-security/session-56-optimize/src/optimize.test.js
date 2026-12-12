'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { PAIRS, measure, compare, sameResult, table } = require('./optimize');

test('هر جفت نتیجهٔ یکسان می‌دهد', () => {
  for (const pair of PAIRS) {
    assert.strictEqual(pair.slow.test(pair.input), pair.fast.test(pair.input), pair.name);
  }
});

test('sameResult', () => {
  assert.strictEqual(sameResult(/<.*?>/, /<[^>]*>/, ['<a>', 'x', '<b>c</b>']), true);
});

test('sameResult با تفاوت', () => {
  assert.strictEqual(sameResult(/^a/, /^b/, ['abc']), false);
});

test('measure عدد می‌دهد', () => {
  const ms = measure(/^a+$/, 'aaa', 10);
  assert.strictEqual(typeof ms, 'number');
  assert.ok(ms >= 0);
});

test('compare', () => {
  const row = compare(PAIRS[0], 10);
  assert.strictEqual(row.name, 'گروه بی‌نام');
  assert.strictEqual(row.same, true);
  assert.ok(row.slowMs >= 0);
});

test('table', () => {
  const rows = table(PAIRS.slice(0, 2));
  assert.strictEqual(rows.length, 2);
  assert.ok(rows.every((row) => row.same));
});

test('گروه بی‌نام با نام', () => {
  const named = /^(?<word>\w+)$/;
  const plain = /^\w+$/;
  assert.strictEqual(named.test('abc'), plain.test('abc'));
});
