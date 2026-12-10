'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { strictMatrix, failingCases, docFor, docTable, legacyPatterns, runMatrix } = require('./solutions');
const { CASES } = require('../src/spec');

test('strictMatrix', () => {
  const result = strictMatrix(CASES);
  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.failed, 0);
});

test('failingCases خالی', () => {
  assert.deepStrictEqual(failingCases(CASES), []);
});

test('failingCases یک مورد', () => {
  const broken = [{ name: 'x', pattern: '^\\d+$', positives: ['a'], negatives: ['1'] }];
  const failing = failingCases(broken);
  assert.strictEqual(failing.length, 1);
  assert.strictEqual(failing[0].failures.length, 2);
});

test('docFor', () => {
  assert.strictEqual(docFor('عدد'), '| عدد | `^\\d+$` | `123` | `12a` |');
  assert.strictEqual(docFor('ناموجود'), null);
});

test('docTable', () => {
  assert.strictEqual(docTable(CASES).split('\n').length, 2 + CASES.length);
});

test('legacyPatterns', () => {
  assert.strictEqual(legacyPatterns()[1].new, 'a+');
});

test('runMatrix با flag', () => {
  assert.strictEqual(runMatrix([{ name: 'i', pattern: '^cat$', positives: ['Cat'], negatives: [] }], 'i').failed, 0);
});
