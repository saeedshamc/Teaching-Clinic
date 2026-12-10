'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  isArabicWord,
  parseYear,
  isCat,
  isCsv,
  isBoundedNumber,
  catNotS,
  countWord,
  firstUnicodeWord,
} = require('./solutions');

test('isArabicWord', () => {
  assert.strictEqual(isArabicWord('سلام'), true);
  assert.strictEqual(isArabicWord('سلام1'), false);
  assert.strictEqual(isArabicWord('abc'), false);
});

test('parseYear', () => {
  assert.strictEqual(parseYear('2026'), '2026');
  assert.strictEqual(parseYear('26'), null);
  assert.strictEqual(parseYear('2026x'), null);
});

test('isCat', () => {
  assert.strictEqual(isCat('cat'), true);
  assert.strictEqual(isCat('scat'), false);
  assert.strictEqual(isCat('cats'), false);
});

test('isCsv', () => {
  assert.strictEqual(isCsv('a,b,c'), true);
  assert.strictEqual(isCsv('a'), true);
  assert.strictEqual(isCsv('a,'), false);
  assert.strictEqual(isCsv(',a'), false);
});

test('isBoundedNumber', () => {
  assert.strictEqual(isBoundedNumber('1234567890'), true);
  assert.strictEqual(isBoundedNumber('12345678901'), false);
  assert.strictEqual(isBoundedNumber(''), false);
});

test('catNotS', () => {
  assert.strictEqual(catNotS('cat'), true);
  assert.strictEqual(catNotS('cats'), false);
  assert.strictEqual(catNotS('catx'), true);
});

test('countWord', () => {
  assert.strictEqual(countWord('cat scatter cat', 'cat'), 2);
  assert.strictEqual(countWord('cat', ''), 0);
  assert.strictEqual(countWord('a.b a.b', 'a.b'), 2);
});

test('firstUnicodeWord', () => {
  assert.strictEqual(firstUnicodeWord('12 سلام abc'), 'سلام');
  assert.strictEqual(firstUnicodeWord('123'), null);
});
