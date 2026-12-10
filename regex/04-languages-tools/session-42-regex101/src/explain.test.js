'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { SUPPORT_PROBES, explain, summary, flavorSupport } = require('./explain');

test('توکن‌های ^\\d+$', () => {
  assert.deepStrictEqual(explain('^\\d+$'), [
    { type: 'anchor', value: '^' },
    { type: 'class', value: '\\d' },
    { type: 'quantifier', value: '+' },
    { type: 'anchor', value: '$' },
  ]);
});

test('گروه نام‌دار و کلاس', () => {
  const tokens = explain('(?<w>[a-z]+)');
  assert.deepStrictEqual(tokens.map((t) => t.type), ['group', 'class', 'quantifier', 'group-close']);
  assert.strictEqual(tokens[0].value, '(?<w>');
  assert.strictEqual(tokens[3].value, ')');
});

test('quantifier تملک', () => {
  const tokens = explain('a++');
  assert.deepStrictEqual(tokens, [
    { type: 'literal', value: 'a' },
    { type: 'quantifier', value: '++' },
  ]);
});

test('انتخاب و نقطه', () => {
  assert.deepStrictEqual(explain('a|.').map((t) => t.type), ['literal', 'alternation', 'dot']);
});

test('summary', () => {
  assert.deepStrictEqual(summary('^\\d+$'), { tokens: 4, counts: { anchor: 2, class: 1, quantifier: 1 } });
});

test('flavorSupport در JS', () => {
  assert.deepStrictEqual(flavorSupport(SUPPORT_PROBES.lookahead), { js: true, python: null });
  assert.deepStrictEqual(flavorSupport(SUPPORT_PROBES.possessive), { js: false, python: null });
  assert.deepStrictEqual(flavorSupport(SUPPORT_PROBES.inline_verbose), { js: false, python: null });
});

test('\\p{L} در JS با u', () => {
  assert.strictEqual(/\p{L}/u.test('ا'), true);
});
