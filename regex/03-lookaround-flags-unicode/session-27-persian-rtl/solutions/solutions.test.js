'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  countZwnj,
  removeHarakat,
  normalizeYehKaf,
  toAsciiDigits,
  removeBidi,
  wordCount,
  removeTatweel,
  isPersianWord,
} = require('./solutions');

test('countZwnj', () => {
  assert.strictEqual(countZwnj('می\u200cخواهم'), 1);
  assert.strictEqual(countZwnj('کتاب\u200cها\u200cی'), 2);
  assert.strictEqual(countZwnj('می خواهم'), 0);
  assert.strictEqual(countZwnj(''), 0);
});

test('removeHarakat', () => {
  assert.strictEqual(removeHarakat('مُحَمَّد'), 'محمد');
  assert.strictEqual(removeHarakat('بَ'), 'ب');
  assert.strictEqual(removeHarakat(''), '');
});

test('normalizeYehKaf', () => {
  assert.strictEqual(normalizeYehKaf('يكي'), 'یکی');
  assert.strictEqual(normalizeYehKaf('كتاب'), 'کتاب');
  assert.strictEqual(normalizeYehKaf('یکی'), 'یکی');
});

test('toAsciiDigits', () => {
  assert.strictEqual(toAsciiDigits('۱۲٣'), '123');
  assert.strictEqual(toAsciiDigits('٤٥'), '45');
  assert.strictEqual(toAsciiDigits('abc'), 'abc');
  assert.strictEqual(toAsciiDigits(''), '');
});

test('removeBidi', () => {
  assert.strictEqual(removeBidi('\u200Fمتن\u200E'), 'متن');
  assert.strictEqual(removeBidi('\u202Bمتن\u202C'), 'متن');
  assert.strictEqual(removeBidi('متن'), 'متن');
});

test('wordCount', () => {
  assert.strictEqual(wordCount('می\u200cخواهم بروم'), 2);
  assert.strictEqual(wordCount('  '), 0);
  assert.strictEqual(wordCount(''), 0);
});

test('removeTatweel', () => {
  assert.strictEqual(removeTatweel('ســـلام'), 'سلام');
  assert.strictEqual(removeTatweel('سلام'), 'سلام');
});

test('isPersianWord', () => {
  assert.strictEqual(isPersianWord('می\u200cخواهم'), true);
  assert.strictEqual(isPersianWord('می خواهم'), false);
  assert.strictEqual(isPersianWord('abc'), false);
  assert.strictEqual(isPersianWord(''), false);
});
