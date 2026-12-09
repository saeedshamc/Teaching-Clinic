'use strict';

const assert = require('node:assert');
const test = require('node:test');
const {
  isDuplicateWord,
  isPairedTag,
  isFourLetterPalindrome,
  findRepeatedWords,
} = require('./solutions');

test('کلمهٔ تکراری', () => {
  assert.strictEqual(isDuplicateWord('hello hello'), true);
  assert.strictEqual(isDuplicateWord('hello world'), false);
  assert.strictEqual(isDuplicateWord('Hello hello'), false);
});

test('تگ جفتی', () => {
  assert.strictEqual(isPairedTag('<b>hi</b>'), true);
  assert.strictEqual(isPairedTag('<b>hi</i>'), false);
  assert.strictEqual(isPairedTag('<B>hi</b>'), false);
  assert.strictEqual(isPairedTag('<b>a<b</b>'), false);
});

test('پالندروم چهارحرفی', () => {
  assert.strictEqual(isFourLetterPalindrome('abba'), true);
  assert.strictEqual(isFourLetterPalindrome('1221'), true);
  assert.strictEqual(isFourLetterPalindrome('abab'), false);
  assert.strictEqual(isFourLetterPalindrome('abc'), false);
});

test('پیدا کردن کلمات تکراری', () => {
  assert.deepStrictEqual(findRepeatedWords('the the cat sat sat down'), ['the', 'sat']);
  assert.deepStrictEqual(findRepeatedWords('The the cat'), ['The']);
  assert.deepStrictEqual(findRepeatedWords('no repeats here'), []);
});

test('یک بار اصلاح برای سه تکرار کافی نیست', () => {
  const once = 'a a a b'.replace(/\b(\w+)\s+\1\b/gi, '$1');
  assert.strictEqual(once, 'a a b');
});
