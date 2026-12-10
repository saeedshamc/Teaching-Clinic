'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  isHexColor,
  atomicInteger,
  parseVersion,
  isQuoted,
  isRepeatedAb,
  repeatWord,
  startsWithIgnoreCase,
  numberBefore,
} = require('./solutions');

test('isHexColor', () => {
  assert.strictEqual(isHexColor('#A1B2C3'), true);
  assert.strictEqual(isHexColor('#a1b2c3'), true);
  assert.strictEqual(isHexColor('#A1B2G3'), false);
  assert.strictEqual(isHexColor('A1B2C3'), false);
});

test('atomicInteger', () => {
  assert.strictEqual(atomicInteger('123'), '123');
  assert.strictEqual(atomicInteger('12a'), null);
  assert.strictEqual(atomicInteger(''), null);
});

test('parseVersion', () => {
  assert.deepStrictEqual(parseVersion('2.14'), { major: '2', minor: '14' });
  assert.strictEqual(parseVersion('2'), null);
  assert.strictEqual(parseVersion('2.14.1'), null);
});

test('isQuoted', () => {
  assert.strictEqual(isQuoted('"hi"'), true);
  assert.strictEqual(isQuoted("'hi'"), true);
  assert.strictEqual(isQuoted('"hi\''), false);
  assert.strictEqual(isQuoted('hi'), false);
});

test('isRepeatedAb', () => {
  assert.strictEqual(isRepeatedAb('abab'), true);
  assert.strictEqual(isRepeatedAb('ab'), true);
  assert.strictEqual(isRepeatedAb('aba'), false);
  assert.strictEqual(isRepeatedAb(''), false);
});

test('repeatWord', () => {
  assert.strictEqual(repeatWord('go go'), 'go');
  assert.strictEqual(repeatWord('go stop'), null);
  assert.strictEqual(repeatWord('go'), null);
});

test('startsWithIgnoreCase', () => {
  assert.strictEqual(startsWithIgnoreCase('Hello', 'he'), true);
  assert.strictEqual(startsWithIgnoreCase('Hello', 'lo'), false);
  assert.strictEqual(startsWithIgnoreCase('a.b', 'A.'), true);
  assert.strictEqual(startsWithIgnoreCase('axb', 'a.'), false);
});

test('numberBefore', () => {
  assert.strictEqual(numberBefore('12px', 'px'), '12');
  assert.strictEqual(numberBefore('12em', 'px'), null);
  assert.strictEqual(numberBefore('12px', 'x'), null);
});
