'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  extractYears,
  splitCsv,
  isCsv,
  isBounded,
  countWhole,
  firstWord,
} = require('./portable');

test('extractYears finds standalone years', () => {
  assert.deepStrictEqual(extractYears('in 2026 and 1999'), ['2026', '1999']);
  assert.deepStrictEqual(extractYears('20260'), []);
});

test('splitCsv', () => {
  assert.deepStrictEqual(splitCsv('a,b'), ['a', 'b']);
  assert.deepStrictEqual(splitCsv(''), []);
});

test('isCsv', () => {
  assert.strictEqual(isCsv('a,b'), true);
  assert.strictEqual(isCsv('a,'), false);
});

test('isBounded', () => {
  assert.strictEqual(isBounded('1234567890'), true);
  assert.strictEqual(isBounded('12345678901'), false);
});

test('countWhole escapes the word', () => {
  assert.strictEqual(countWhole('cat scatter cat', 'cat'), 2);
  assert.strictEqual(countWhole('a.b a.b', 'a.b'), 2);
  assert.strictEqual(countWhole('cat', ''), 0);
});

test('firstWord', () => {
  assert.strictEqual(firstWord('12 سلام abc'), 'سلام');
  assert.strictEqual(firstWord('123'), null);
});
