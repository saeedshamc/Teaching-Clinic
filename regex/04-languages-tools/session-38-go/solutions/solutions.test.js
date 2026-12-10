'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { findAll, doubleDigits, bracketWords, splitLimit } = require('./solutions');

test('findAll', () => {
  assert.deepStrictEqual(findAll('ab 12 cd', '[a-z]+'), ['ab', 'cd']);
  assert.deepStrictEqual(findAll('12', '[a-z]+'), []);
});

test('doubleDigits', () => {
  assert.strictEqual(doubleDigits('a1b2'), 'a11b22');
});

test('bracketWords', () => {
  assert.strictEqual(bracketWords('ab 12 cd'), '[ab] 12 [cd]');
});

test('splitLimit', () => {
  assert.deepStrictEqual(splitLimit('a,b,c', 2), ['a', 'b,c']);
  assert.deepStrictEqual(splitLimit('a', 2), ['a']);
});
