'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { suggest, audit, countRisky, compare } = require('./solutions');

test('suggest', () => {
  assert.deepStrictEqual(suggest('^a+$'), []);
  assert.strictEqual(suggest('^(a+)+$').length, 1);
  assert.strictEqual(suggest('^(a|aa)+$').length, 1);
});

test('audit', () => {
  const rows = audit(['^(a+)+$', '^a+$']);
  assert.strictEqual(rows[0].risky, true);
  assert.strictEqual(rows[1].risky, false);
  assert.deepStrictEqual(rows[0].reasons, ['nested-quantifier']);
});

test('countRisky', () => {
  assert.strictEqual(countRisky(['^(a+)+$', '^(a|aa)+$', '^a+$']), 2);
});

test('compare', () => {
  const rows = compare(/^(a+)+$/, /^a+$/, ['aaa', 'aaab']);
  assert.deepStrictEqual(rows.map((row) => row.same), [true, true]);
  assert.strictEqual(rows[0].safe, true);
});

test('compare با ورودی ناموفق', () => {
  const rows = compare(/^(a+)+$/, /^a+$/, [`${'a'.repeat(16)}b`]);
  assert.strictEqual(rows[0].risky, false);
  assert.strictEqual(rows[0].same, true);
});

test('audit از فهرست خالی', () => {
  assert.deepStrictEqual(audit([]), []);
});
