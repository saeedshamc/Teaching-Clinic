'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  parseDate,
  isPoint,
  stripComment,
  parseProps,
  dollarAmounts,
  isLetters,
  sameIgnoreCase,
  tagName,
} = require('./solutions');

test('parseDate', () => {
  assert.deepStrictEqual(parseDate('2026-12-10'), { year: '2026', month: '12', day: '10' });
  assert.strictEqual(parseDate('2026-12'), null);
});

test('isPoint', () => {
  assert.strictEqual(isPoint('3.14'), true);
  assert.strictEqual(isPoint('3x14'), false);
});

test('stripComment', () => {
  assert.strictEqual(stripComment('a=1 # note\nb=2'), 'a=1 \nb=2');
  assert.strictEqual(stripComment('a=1'), 'a=1');
});

test('parseProps', () => {
  assert.deepStrictEqual(parseProps('a=1\n# x\nb=2'), [
    { key: 'a', value: '1' },
    { key: 'b', value: '2' },
  ]);
  assert.deepStrictEqual(parseProps('# only'), []);
});

test('dollarAmounts', () => {
  assert.deepStrictEqual(dollarAmounts('$12 and $3'), ['12', '3']);
  assert.deepStrictEqual(dollarAmounts('12$'), []);
});

test('isLetters', () => {
  assert.strictEqual(isLetters('سلام'), true);
  assert.strictEqual(isLetters('a1'), false);
});

test('sameIgnoreCase', () => {
  assert.strictEqual(sameIgnoreCase('Hello', 'hELLo'), true);
  assert.strictEqual(sameIgnoreCase('a.b', 'axb'), false);
});

test('tagName', () => {
  assert.strictEqual(tagName('<div class="x">'), 'div');
  assert.strictEqual(tagName('div'), null);
});
