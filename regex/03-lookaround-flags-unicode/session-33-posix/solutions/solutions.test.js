'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  isDigits,
  isIdentifier,
  isPet,
  isRepeatedAb,
  isColor,
  isYear,
  removeDigits,
  secondField,
  filterLines,
} = require('./solutions');

test('isDigits', () => {
  assert.strictEqual(isDigits('0123'), true);
  assert.strictEqual(isDigits('12a'), false);
  assert.strictEqual(isDigits(''), false);
});

test('isIdentifier', () => {
  assert.strictEqual(isIdentifier('_x1'), true);
  assert.strictEqual(isIdentifier('abc'), true);
  assert.strictEqual(isIdentifier('1ab'), false);
  assert.strictEqual(isIdentifier('a-b'), false);
});

test('isPet', () => {
  assert.strictEqual(isPet('cat'), true);
  assert.strictEqual(isPet('dog'), true);
  assert.strictEqual(isPet('cow'), false);
});

test('isRepeatedAb', () => {
  assert.strictEqual(isRepeatedAb('abab'), true);
  assert.strictEqual(isRepeatedAb('aba'), false);
});

test('isColor', () => {
  assert.strictEqual(isColor('color'), true);
  assert.strictEqual(isColor('colour'), true);
  assert.strictEqual(isColor('colr'), false);
});

test('isYear', () => {
  assert.strictEqual(isYear('12'), true);
  assert.strictEqual(isYear('1234'), true);
  assert.strictEqual(isYear('1'), false);
  assert.strictEqual(isYear('12345'), false);
});

test('removeDigits', () => {
  assert.strictEqual(removeDigits('a1b22'), 'ab');
  assert.strictEqual(removeDigits('abc'), 'abc');
});

test('secondField', () => {
  assert.strictEqual(secondField('a,b,c'), 'b');
  assert.strictEqual(secondField('a'), null);
});

test('filterLines', () => {
  assert.deepStrictEqual(filterLines('cat\ndog\ncow', '^(cat|dog)$'), ['cat', 'dog']);
  assert.deepStrictEqual(filterLines('a\nb', '^a$'), ['a']);
});
