'use strict';

const assert = require('node:assert');
const test = require('node:test');
const {
  hasPxValue,
  notPxValue,
  fooBeforeBar,
  firstMatch,
  hasBoth,
  hasLowerUpper,
  endsWithBar,
  peekThree,
  splitCamel,
} = require('./solutions');

test('px', () => {
  assert.strictEqual(hasPxValue('12px'), true);
  assert.strictEqual(hasPxValue('12em'), false);
  assert.strictEqual(hasPxValue('1px 2em'), true);
});

test('نه px', () => {
  assert.strictEqual(notPxValue('34em'), true);
  assert.strictEqual(notPxValue('12px'), false);
  assert.strictEqual(firstMatch('\\d+(?!px)', '12px'), '1');
});

test('foo قبل از bar', () => {
  assert.strictEqual(fooBeforeBar('foobar'), true);
  assert.strictEqual(fooBeforeBar('foobaz'), false);
  assert.strictEqual(firstMatch('foo(?=bar)', 'foobar'), 'foo');
});

test('دو حرف با هم', () => {
  assert.strictEqual(hasBoth('ba'), true);
  assert.strictEqual(hasBoth('a'), false);
});

test('کوچک و بزرگ', () => {
  assert.strictEqual(hasLowerUpper('aB'), true);
  assert.strictEqual(hasLowerUpper('ab'), false);
  assert.strictEqual(hasLowerUpper('AB'), false);
});

test('bar در پایان', () => {
  assert.strictEqual(endsWithBar('bar'), true);
  assert.strictEqual(endsWithBar('barx'), false);
  assert.strictEqual(endsWithBar('foobar'), true);
});

test('نگاه سه رقم', () => {
  assert.deepStrictEqual(peekThree('1234'), { match: '1', groups: ['123'] });
  assert.strictEqual(peekThree('12'), null);
});

test('شکستن camelCase', () => {
  assert.strictEqual(splitCamel('fooBarBaz'), 'foo-Bar-Baz');
  assert.strictEqual(splitCamel('foo'), 'foo');
});
