'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  onlyLetters,
  onlyDigits,
  countPersianLetters,
  isEmojiOnly,
  isValidUsername,
  splitWords,
  hasUppercase,
  asciiDigits,
} = require('./solutions');

test('onlyLetters', () => {
  assert.strictEqual(onlyLetters('a1ب!'), 'aب');
  assert.strictEqual(onlyLetters('😀'), '');
  assert.strictEqual(onlyLetters(''), '');
});

test('onlyDigits', () => {
  assert.strictEqual(onlyDigits('a1۲!'), '1۲');
  assert.strictEqual(onlyDigits('abc'), '');
  assert.strictEqual(onlyDigits('٤٥'), '٤٥');
});

test('countPersianLetters', () => {
  assert.strictEqual(countPersianLetters('سلام 123'), 4);
  assert.strictEqual(countPersianLetters('abc'), 0);
  assert.strictEqual(countPersianLetters(''), 0);
});

test('isEmojiOnly', () => {
  assert.strictEqual(isEmojiOnly('😀🎉'), true);
  assert.strictEqual(isEmojiOnly('😀a'), false);
  assert.strictEqual(isEmojiOnly(''), false);
});

test('isValidUsername', () => {
  assert.strictEqual(isValidUsername('کاربر_۱'), true);
  assert.strictEqual(isValidUsername('abc'), true);
  assert.strictEqual(isValidUsername('ab'), false);
  assert.strictEqual(isValidUsername('ab!'), false);
  assert.strictEqual(isValidUsername('a'.repeat(17)), false);
});

test('splitWords', () => {
  assert.deepStrictEqual(splitWords('سلام، دنیا!'), ['سلام', 'دنیا']);
  assert.deepStrictEqual(splitWords('a-b c'), ['a', 'b', 'c']);
  assert.deepStrictEqual(splitWords('!!!'), []);
});

test('hasUppercase', () => {
  assert.strictEqual(hasUppercase('abcÄ'), true);
  assert.strictEqual(hasUppercase('abc'), false);
  assert.strictEqual(hasUppercase(''), false);
});

test('asciiDigits', () => {
  assert.strictEqual(asciiDigits('۱۲3'), '123');
  assert.strictEqual(asciiDigits('٤٥'), '45');
  assert.strictEqual(asciiDigits('abc'), 'abc');
  assert.strictEqual(asciiDigits(''), '');
});
