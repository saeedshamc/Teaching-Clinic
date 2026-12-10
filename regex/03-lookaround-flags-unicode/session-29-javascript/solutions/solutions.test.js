'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  allNumbers,
  countMatches,
  titles,
  replaceAll,
  splitKeep,
  collapseSpaces,
  lineWords,
  maskDigits,
} = require('./solutions');

test('allNumbers', () => {
  assert.deepStrictEqual(allNumbers('a1b22'), ['1', '22']);
  assert.deepStrictEqual(allNumbers('abc'), []);
  assert.deepStrictEqual(allNumbers(''), []);
});

test('countMatches', () => {
  assert.strictEqual(countMatches('a1b2', '\\d'), 2);
  assert.strictEqual(countMatches('abc', '\\d'), 0);
});

test('titles', () => {
  assert.deepStrictEqual(titles('# A\ntext\n## B'), ['A', 'B']);
  assert.deepStrictEqual(titles('text'), []);
});

test('replaceAll', () => {
  assert.strictEqual(replaceAll('a.b a.b', 'a.b', 'X'), 'X X');
  assert.strictEqual(replaceAll('aaa', 'a', '$&$&'), '$&$&$&$&$&$&');
  assert.strictEqual(replaceAll('abc', '', 'X'), 'abc');
});

test('splitKeep', () => {
  assert.deepStrictEqual(splitKeep('a1b', '\\d'), ['a', '1', 'b']);
  assert.deepStrictEqual(splitKeep('abc', ''), ['abc']);
});

test('collapseSpaces', () => {
  assert.strictEqual(collapseSpaces('a   b\t c'), 'a b c');
  assert.strictEqual(collapseSpaces('  '), '');
});

test('lineWords', () => {
  assert.deepStrictEqual(lineWords('ab cd\nxy'), ['ab', 'xy']);
  assert.deepStrictEqual(lineWords('   ab'), ['ab']);
});

test('maskDigits', () => {
  assert.strictEqual(maskDigits('a1b22'), 'a#b##');
  assert.strictEqual(maskDigits('abc'), 'abc');
});
