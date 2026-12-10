'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { explain, summary, features, supportTable } = require('./solutions');

test('explain', () => {
  assert.strictEqual(explain('^\\d+$').length, 4);
});

test('summary', () => {
  assert.deepStrictEqual(summary('^\\d+$').counts, { anchor: 2, class: 1, quantifier: 1 });
});

test('features', () => {
  assert.deepStrictEqual(features('(?<w>[a-z]+)'), ['class', 'group', 'group-close', 'quantifier']);
});

test('supportTable', () => {
  const table = supportTable({ lookahead: 'a(?=b)', possessive: 'a++', verbose: '(?x) a' });
  assert.deepStrictEqual(table, { lookahead: true, possessive: false, verbose: false });
});
