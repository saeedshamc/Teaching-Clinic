'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { splitCSV, splitTSV, quoteField, toCSVLine, isQuoted, columnCounts } = require('./csv_tools');

test('فیلد ساده', () => {
  assert.deepStrictEqual(splitCSV('a,b,c'), ['a', 'b', 'c']);
});

test('فیلد نقل‌قولی با کاما', () => {
  assert.deepStrictEqual(splitCSV('a,"b,c",d'), ['a', 'b,c', 'd']);
});

test('نقل‌قول دوتایی', () => {
  assert.deepStrictEqual(splitCSV('a,"say ""hi""",b'), ['a', 'say "hi"', 'b']);
});

test('فیلدهای خالی', () => {
  assert.deepStrictEqual(splitCSV('a,,c'), ['a', '', 'c']);
  assert.deepStrictEqual(splitCSV('a,b,'), ['a', 'b', '']);
  assert.deepStrictEqual(splitCSV(''), ['']);
});

test('TSV', () => {
  assert.deepStrictEqual(splitTSV('a\tb c\td'), ['a', 'b c', 'd']);
});

test('quoteField', () => {
  assert.strictEqual(quoteField('plain'), 'plain');
  assert.strictEqual(quoteField('a,b'), '"a,b"');
  assert.strictEqual(quoteField('say "hi"'), '"say ""hi"""');
});

test('toCSVLine', () => {
  assert.strictEqual(toCSVLine(['a', 'b,c', 'd']), 'a,"b,c",d');
});

test('isQuoted', () => {
  assert.strictEqual(isQuoted('"a,b"'), true);
  assert.strictEqual(isQuoted('a,b'), false);
  assert.strictEqual(isQuoted('"a"b"'), false);
});

test('columnCounts', () => {
  assert.deepStrictEqual(columnCounts(['a,b', 'a,b,c']), [2, 3]);
});
