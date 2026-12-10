'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  numbers,
  count,
  titles,
  replaceAll,
  collapse,
  maskDigits,
  numberLines,
} = require('./processor');

test('numbers', () => {
  assert.deepStrictEqual(numbers('a1b22'), ['1', '22']);
  assert.deepStrictEqual(numbers('abc'), []);
});

test('count', () => {
  assert.strictEqual(count('a1b2', '\\d'), 2);
  assert.strictEqual(count('abc', '\\d'), 0);
});

test('titles', () => {
  assert.deepStrictEqual(titles('# A\ntext\n## B'), ['A', 'B']);
});

test('replaceAll escapes the needle', () => {
  assert.strictEqual(replaceAll('a.b a.b', 'a.b', 'X'), 'X X');
  assert.strictEqual(replaceAll('abc', '', 'X'), 'abc');
});

test('collapse', () => {
  assert.strictEqual(collapse(' a   b\tc '), 'a b c');
});

test('maskDigits', () => {
  assert.strictEqual(maskDigits('a1b22'), 'a#b##');
});

test('numberLines', () => {
  assert.strictEqual(numberLines('a\nb'), '1: a\n2: b');
});
