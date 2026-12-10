'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { numbered, expand, splitKeep, spans, parseDeadline } = require('./solutions');

test('numbered', () => {
  assert.deepStrictEqual(numbered('a1b22'), { text: 'a#b#', count: 2 });
  assert.deepStrictEqual(numbered('abc'), { text: 'abc', count: 0 });
});

test('expand', () => {
  assert.strictEqual(expand('ab 12'), '[ab] 12');
  assert.strictEqual(expand('12'), '12');
});

test('splitKeep', () => {
  assert.deepStrictEqual(splitKeep('a1b22c'), ['a', '1', 'b', '22', 'c']);
  assert.deepStrictEqual(splitKeep('abc'), ['abc']);
});

test('spans', () => {
  assert.deepStrictEqual(spans('ab 12 cd'), [['ab', [0, 2]], ['cd', [6, 8]]]);
  assert.deepStrictEqual(spans('12'), []);
});

test('parseDeadline', () => {
  assert.deepStrictEqual(parseDeadline('2026-12'), { year: '2026', month: '12' });
  assert.deepStrictEqual(parseDeadline('2026 - 12'), { year: '2026', month: '12' });
  assert.strictEqual(parseDeadline('2026-1'), null);
});
