'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { CASES, runCase, runMatrix, docRow, docTable, legacyPatterns } = require('./spec');

test('پنج مورد تعریف شده', () => {
  assert.strictEqual(CASES.length, 5);
});

test('ماتریس کامل پاس می‌شود', () => {
  const matrix = runMatrix(CASES);
  assert.strictEqual(matrix.failed, 0);
  assert.strictEqual(matrix.total, 11);
  assert.strictEqual(matrix.passed, matrix.total);
});

test('مورد شکست‌دار تشخیص داده می‌شود', () => {
  const broken = { name: 'خراب', pattern: '^\\d+$', positives: ['12a'], negatives: ['1'] };
  const result = runCase(broken);
  assert.deepStrictEqual(result.failures, ['مثبت شکست: 12a', 'منفی شکست: 1']);
  assert.strictEqual(result.total, 2);
});

test('docRow', () => {
  assert.strictEqual(docRow(CASES[0]), '| عدد | `^\\d+$` | `123` | `12a` |');
});

test('docTable سر ستون دارد', () => {
  const table = docTable(CASES);
  assert.ok(table.startsWith('| نیاز | الگو | مثبت | منفی |'));
  assert.strictEqual(table.split('\n').length, 2 + CASES.length);
});

test('legacyPatterns', () => {
  const rows = legacyPatterns();
  assert.strictEqual(rows.length, 3);
  assert.strictEqual(rows[1].new, 'a+');
});

test('flag در ماتریس اثر دارد', () => {
  const matrix = runMatrix([{ name: 'i', pattern: '^cat$', positives: ['Cat'], negatives: ['dog'] }], 'i');
  assert.strictEqual(matrix.failed, 0);
});
