'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { findAll, doubleDigits, bracketWords, splitLimit } = require('../../solutions/solutions');

test('findAll', () => {
  assert.deepStrictEqual(findAll('ab cd', '[a-z]+'), ['ab', 'cd']);
});

test('doubleDigits', () => {
  assert.strictEqual(doubleDigits('x9'), 'x99');
});

test('bracketWords', () => {
  assert.strictEqual(bracketWords('a b'), '[a] [b]');
});

test('splitLimit', () => {
  assert.deepStrictEqual(splitLimit('1,2,3', 2), ['1', '2,3']);
});
