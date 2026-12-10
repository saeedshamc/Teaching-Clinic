'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  lettersOnly,
  digitsOnly,
  arabicWords,
  isEmojiOnly,
  stripPunctuation,
} = require('./textscan');

test('lettersOnly keeps every script', () => {
  assert.strictEqual(lettersOnly('a1ب!'), 'aب');
  assert.strictEqual(lettersOnly('Ünïcode 42'), 'Ünïcode');
  assert.strictEqual(lettersOnly('😀'), '');
});

test('digitsOnly keeps unicode digits', () => {
  assert.strictEqual(digitsOnly('a1۲!'), '1۲');
  assert.strictEqual(digitsOnly('٤٥٦'), '٤٥٦');
  assert.strictEqual(digitsOnly('abc'), '');
});

test('arabicWords counts arabic tokens', () => {
  assert.strictEqual(arabicWords('سلام دنیا'), 2);
  assert.strictEqual(arabicWords('hello سلام!'), 1);
  assert.strictEqual(arabicWords('hello'), 0);
});

test('isEmojiOnly', () => {
  assert.strictEqual(isEmojiOnly('😀🎉'), true);
  assert.strictEqual(isEmojiOnly('😀a'), false);
  assert.strictEqual(isEmojiOnly(''), false);
});

test('stripPunctuation keeps letters digits and spaces', () => {
  assert.strictEqual(stripPunctuation('سلام، دنیا!'), 'سلام دنیا');
  assert.strictEqual(stripPunctuation('a1 + b2 = ?'), 'a1  b2  ');
  assert.strictEqual(stripPunctuation('©®'), '');
});
