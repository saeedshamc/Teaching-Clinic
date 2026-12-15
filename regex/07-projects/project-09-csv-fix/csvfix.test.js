'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { fixCsv, parseRecord, formatField } = require('./csvfix');

test('CSV سالم دست‌نخورده می‌ماند', () => {
  const result = fixCsv('id,name\n1,Ali\n2,Reza');
  assert.strictEqual(result.csv, 'id,name\n1,Ali\n2,Reza');
  assert.deepStrictEqual(result.fixes, []);
});

test('CRLF به LF تبدیل می‌شود', () => {
  const result = fixCsv('a,b\r\n1,2\r\n');
  assert.strictEqual(result.csv, 'a,b\n1,2');
  assert.deepStrictEqual(result.fixes, []);
});

test('فیلد نقل‌قول‌دار با کاما', () => {
  const result = fixCsv('1,"Reza, Jr",Tehran');
  assert.deepStrictEqual(result.rows, [['1', 'Reza, Jr', 'Tehran']]);
  assert.deepStrictEqual(result.fixes, []);
});

test('نقل‌قول دوگانه در فیلد', () => {
  const result = fixCsv('1,"say ""hi""",Tabriz');
  assert.deepStrictEqual(result.rows, [['1', 'say "hi"', 'Tabriz']]);
  assert.deepStrictEqual(result.fixes, []);
});

test('نقل‌قول باز دو خط را یکی می‌کند', () => {
  const result = fixCsv('1,"line one\nline two",x');
  assert.deepStrictEqual(result.rows, [['1', 'line one\nline two', 'x']]);
  assert.strictEqual(result.fixes.length, 1);
  assert.match(result.fixes[0], /unclosed quote joined with next line/);
});

test('نقل‌قول باز در پایان خطا را گزارش می‌دهد', () => {
  const result = fixCsv('1,"open');
  assert.deepStrictEqual(result.rows, [['1', 'open']]);
  assert.match(result.fixes.join('\n'), /unclosed quote at end of input/);
});

test('نقل‌قول اضافه داخل فیلد', () => {
  const result = fixCsv('4,"say "hi" now",Tabriz');
  assert.deepStrictEqual(result.rows, [['4', 'say "hi" now', 'Tabriz']]);
  assert.match(result.fixes.join('\n'), /stray quote inside quoted field/);
  assert.strictEqual(result.csv, '4,"say ""hi"" now",Tabriz');
});

test('متن بعد از نقل‌قول بسته', () => {
  const result = fixCsv('5,"extra text" here,Kish');
  assert.deepStrictEqual(result.rows, [['5', 'extra text here', 'Kish']]);
  assert.match(result.fixes.join('\n'), /text after closing quote/);
});

test('فاصلهٔ دور فیلد ساده حذف می‌شود', () => {
  const result = fixCsv('1, Ali , Tehran');
  assert.deepStrictEqual(result.rows, [['1', 'Ali', 'Tehran']]);
  assert.strictEqual(result.fixes.length, 2);
});

test('ستون کم با خالی پر می‌شود', () => {
  const result = fixCsv('1,Ali\n2,Reza,Kish', { columns: 3 });
  assert.deepStrictEqual(result.rows, [['1', 'Ali', ''], ['2', 'Reza', 'Kish']]);
  assert.match(result.fixes.join('\n'), /padded 1 missing fields/);
  assert.strictEqual(result.csv, '1,Ali,\n2,Reza,Kish');
});

test('ستون زیاد در ستون آخر ادغام می‌شود', () => {
  const result = fixCsv('1,Ali,Tehran,extra', { columns: 3 });
  assert.deepStrictEqual(result.rows, [['1', 'Ali', 'Tehran,extra']]);
  assert.match(result.fixes.join('\n'), /merged 2 extra fields/);
  assert.strictEqual(result.csv, '1,Ali,"Tehran,extra"');
});

test('خروجی با نقل‌قول دور و کاما سالم است', () => {
  assert.strictEqual(formatField('a,b'), '"a,b"');
  assert.strictEqual(formatField('say "hi"'), '"say ""hi"""');
  assert.strictEqual(formatField(' lead'), '" lead"');
  assert.strictEqual(formatField('plain'), 'plain');
});

test('خط خالی نادیده گرفته می‌شود', () => {
  const result = fixCsv('a,b\n\n1,2');
  assert.deepStrictEqual(result.rows, [['a', 'b'], ['1', '2']]);
});

test('ورودی خالی', () => {
  const result = fixCsv('');
  assert.deepStrictEqual(result.rows, []);
  assert.strictEqual(result.csv, '');
});

test('parseRecord خط شماره را در خطا می‌آورد', () => {
  const fixes = [];
  const row = parseRecord('1,"a "b" c",z', 7, fixes);
  assert.deepStrictEqual(row, ['1', 'a "b" c', 'z']);
  assert.match(fixes[0], /^line 7:/);
});

test('چرخش کامل: خروجی دوباره سالم خوانده می‌شود', () => {
  const once = fixCsv('1,"a,b"\n2,"c ""d""",e', { columns: 3 });
  const twice = fixCsv(once.csv, { columns: 3 });
  assert.strictEqual(twice.csv, once.csv);
  assert.deepStrictEqual(twice.fixes, []);
});
