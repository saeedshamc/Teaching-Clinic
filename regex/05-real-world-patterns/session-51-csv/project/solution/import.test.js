'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { parse, validate, toCSV, delimiterOf, fixedWidth, stats } = require('../../solutions/solutions');

const TEXT = 'name,city\n"ali","Tehran, Iran"\nsara,Shiraz\n';

test('پارس فایل', () => {
  assert.deepStrictEqual(parse(TEXT), [
    ['name', 'city'],
    ['ali', 'Tehran, Iran'],
    ['sara', 'Shiraz'],
  ]);
});

test('فایل سالم', () => {
  assert.deepStrictEqual(validate(parse(TEXT)), { ok: true, width: 2, badRows: [] });
});

test('ردیف خراب', () => {
  const rows = parse('a,b\nc,d,e\n');
  assert.deepStrictEqual(validate(rows).badRows, [1]);
});

test('خروجی و ورودی یکسان', () => {
  const rows = parse(TEXT);
  assert.deepStrictEqual(parse(toCSV(rows)), rows);
});

test('تشخیص جداکننده', () => {
  assert.strictEqual(delimiterOf('a;b;c'), ';');
});

test('پر کردن سلول خالی', () => {
  assert.deepStrictEqual(fixedWidth([['a', 'b'], ['c']]), [['a', 'b'], ['c', '']]);
  assert.deepStrictEqual(stats([['a', ''], ['c', 'd']]), { rows: 2, width: 2, emptyCells: 1 });
});
