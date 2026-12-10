'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  allNumbers,
  isValidCode,
  extractNamed,
  replaceTags,
  splitLimited,
  escapeInput,
  matchOrSearch,
  overlappingSpans,
} = require('./solutions');

test('allNumbers', () => {
  assert.deepStrictEqual(allNumbers('a1b22'), ['1', '22']);
  assert.deepStrictEqual(allNumbers('abc'), []);
});

test('isValidCode', () => {
  assert.strictEqual(isValidCode('AB-123'), true);
  assert.strictEqual(isValidCode('ab-123'), false);
  assert.strictEqual(isValidCode('AB-12'), false);
  assert.strictEqual(isValidCode('AB-123x'), false);
});

test('extractNamed', () => {
  assert.deepStrictEqual(extractNamed('2026-12-10'), { year: '2026', month: '12', day: '10' });
  assert.strictEqual(extractNamed('2026-12'), null);
});

test('replaceTags', () => {
  assert.strictEqual(replaceTags('[b]hi[/b]'), '<b>hi</b>');
  assert.strictEqual(replaceTags('none'), 'none');
});

test('splitLimited', () => {
  assert.deepStrictEqual(splitLimited('a;b;c', 1), ['a', 'b;c']);
  assert.deepStrictEqual(splitLimited('a;b;c', 0), ['a;b;c']);
});

test('escapeInput', () => {
  assert.strictEqual(escapeInput('a.b', 'a.b'), true);
  assert.strictEqual(escapeInput('a.b', 'axb'), false);
});

test('matchOrSearch', () => {
  assert.deepStrictEqual(matchOrSearch('ab12'), { match: 'ab', search: 'ab' });
  assert.deepStrictEqual(matchOrSearch('12ab'), { match: null, search: 'ab' });
});

test('overlappingSpans', () => {
  assert.deepStrictEqual(overlappingSpans('aaaa', 'aa'), [[0, 2], [1, 3], [2, 4]]);
  assert.deepStrictEqual(overlappingSpans('abc', ''), []);
});
