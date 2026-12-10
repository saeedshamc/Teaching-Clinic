'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { matchAll, doubleDigits, bracketWord, splitLimit, escapeLiteral } = require('./solutions');

test('matchAll', () => {
  assert.deepStrictEqual(matchAll('\\d+', 'a1b22'), ['1', '22']);
  assert.deepStrictEqual(matchAll('\\d+', 'abc'), []);
});

test('doubleDigits', () => {
  assert.strictEqual(doubleDigits('a1b2'), 'a2b4');
  assert.strictEqual(doubleDigits('abc'), 'abc');
});

test('bracketWord', () => {
  assert.strictEqual(bracketWord('ab 12'), '[ab] 12');
  assert.strictEqual(bracketWord('12'), '12');
});

test('splitLimit', () => {
  assert.deepStrictEqual(splitLimit('a,b,c', 2), ['a', 'b,c']);
  assert.deepStrictEqual(splitLimit('a,b,c', 1), ['a,b,c']);
});

test('escapeLiteral', () => {
  assert.strictEqual(new RegExp(`^${escapeLiteral('a.b')}$`).test('a.b'), true);
  assert.strictEqual(new RegExp(`^${escapeLiteral('a.b')}$`).test('axb'), false);
  assert.strictEqual(new RegExp(`^${escapeLiteral('a+b')}$`).test('a+b'), true);
});
