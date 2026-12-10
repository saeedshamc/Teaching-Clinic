'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  isHexColor,
  lineCount,
  hasDotAll,
  isIsoDate,
  isOneCodePoint,
  sameIgnoreCase,
  firstLineWord,
  hasWordIgnoreCase,
} = require('./solutions');

test('isHexColor', () => {
  assert.strictEqual(isHexColor('#A1B2C3'), true);
  assert.strictEqual(isHexColor('a1b2c3'), true);
  assert.strictEqual(isHexColor('#A1B2G3'), false);
  assert.strictEqual(isHexColor('#A1B2C'), false);
  assert.strictEqual(isHexColor(''), false);
});

test('lineCount', () => {
  assert.strictEqual(lineCount('a\n\nb\n'), 2);
  assert.strictEqual(lineCount('a b\nc'), 1);
  assert.strictEqual(lineCount(''), 0);
});

test('hasDotAll', () => {
  assert.strictEqual(hasDotAll('a\nb'), true);
  assert.strictEqual(hasDotAll('ab'), false);
  assert.strictEqual(hasDotAll('a\n\nb'), true);
});

test('isIsoDate', () => {
  assert.strictEqual(isIsoDate('2026-12-10'), true);
  assert.strictEqual(isIsoDate('2026-12-1'), false);
  assert.strictEqual(isIsoDate('2026 12 10'), false);
});

test('isOneCodePoint', () => {
  assert.strictEqual(isOneCodePoint('a'), true);
  assert.strictEqual(isOneCodePoint('😀'), true);
  assert.strictEqual(isOneCodePoint('ab'), false);
  assert.strictEqual(isOneCodePoint(''), false);
});

test('sameIgnoreCase', () => {
  assert.strictEqual(sameIgnoreCase('Hello', 'hELLo'), true);
  assert.strictEqual(sameIgnoreCase('a.b', 'A.B'), true);
  assert.strictEqual(sameIgnoreCase('a.b', 'axb'), false);
  assert.strictEqual(sameIgnoreCase('Hello', 'Hello!'), false);
});

test('firstLineWord', () => {
  assert.strictEqual(firstLineWord('ab\ncd'), 'ab');
  assert.strictEqual(firstLineWord('  ab'), 'ab');
  assert.strictEqual(firstLineWord(''), null);
});

test('hasWordIgnoreCase', () => {
  assert.strictEqual(hasWordIgnoreCase('Cat scatter', 'cat'), true);
  assert.strictEqual(hasWordIgnoreCase('scatter', 'cat'), false);
  assert.strictEqual(hasWordIgnoreCase('a.b and a.b', 'A.B'), true);
});
