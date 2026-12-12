'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { parse, validate, toCSV, delimiterOf, fixedWidth, stats } = require('./solutions');

test('parse', () => {
  assert.deepStrictEqual(parse('a,b\nc,"d,e"'), [['a', 'b'], ['c', 'd,e']]);
});

test('parse با CRLF', () => {
  assert.deepStrictEqual(parse('a,b\r\nc,d\r\n'), [['a', 'b'], ['c', 'd']]);
});

test('validate', () => {
  assert.deepStrictEqual(validate([['a', 'b'], ['c']]), { ok: false, width: 2, badRows: [1] });
  assert.deepStrictEqual(validate([]), { ok: true, width: 0, badRows: [] });
});

test('toCSV', () => {
  assert.strictEqual(toCSV([['a', 'b,c'], ['d', 'e']]), 'a,"b,c"\nd,e');
});

test('delimiterOf', () => {
  assert.strictEqual(delimiterOf('a\tb'), '\t');
  assert.strictEqual(delimiterOf('a;b'), ';');
  assert.strictEqual(delimiterOf('a,b'), ',');
});

test('fixedWidth و stats', () => {
  assert.deepStrictEqual(fixedWidth([['a', 'b'], ['c']]), [['a', 'b'], ['c', '']]);
  assert.deepStrictEqual(stats([['a', ''], ['c', 'd']]), { rows: 2, width: 2, emptyCells: 1 });
});
