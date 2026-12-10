'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  normalizeLetters,
  removeDiacritics,
  removeTatweel,
  stripBidi,
  toAsciiDigits,
  clean,
} = require('./persian');

test('normalizeLetters maps arabic yeh and kaf', () => {
  assert.strictEqual(normalizeLetters('يكي'), 'یکی');
  assert.strictEqual(normalizeLetters('كتاب'), 'کتاب');
  assert.strictEqual(normalizeLetters('abc'), 'abc');
});

test('removeDiacritics drops harakat only', () => {
  assert.strictEqual(removeDiacritics('مُحَمَّد'), 'محمد');
  assert.strictEqual(removeDiacritics('سلام'), 'سلام');
  assert.strictEqual(removeDiacritics(''), '');
});

test('removeTatweel', () => {
  assert.strictEqual(removeTatweel('ســـلام'), 'سلام');
  assert.strictEqual(removeTatweel(''), '');
});

test('stripBidi', () => {
  assert.strictEqual(stripBidi('\u200Fمتن\u200E'), 'متن');
  assert.strictEqual(stripBidi('\u202Bمتن\u202C'), 'متن');
});

test('toAsciiDigits', () => {
  assert.strictEqual(toAsciiDigits('۱۲٣'), '123');
  assert.strictEqual(toAsciiDigits('٤٥'), '45');
  assert.strictEqual(toAsciiDigits('abc'), 'abc');
});

test('clean keeps zwnj and spaces', () => {
  assert.strictEqual(clean('می\u200cخواهم'), 'می\u200cخواهم');
  assert.strictEqual(clean('كتاب\u200cهاي'), 'کتاب\u200cهای');
  assert.strictEqual(clean('ســـلام ۱۲'), 'سلام 12');
});

test('clean does not touch other scripts', () => {
  assert.strictEqual(clean('hello 42'), 'hello 42');
});
