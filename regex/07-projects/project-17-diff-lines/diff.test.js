'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { splitLines, diffOps, unified } = require('./diff');

test('splitLines خط آخر خالی را حذف می‌کند', () => {
  assert.deepStrictEqual(splitLines('a\nb\n'), ['a', 'b']);
  assert.deepStrictEqual(splitLines('a\nb'), ['a', 'b']);
});

test('splitLines با CRLF', () => {
  assert.deepStrictEqual(splitLines('a\r\nb'), ['a', 'b']);
});

test('splitLines ورودی خالی', () => {
  assert.deepStrictEqual(splitLines(''), []);
});

test('متن یکسان تعویضی ندارد', () => {
  const ops = diffOps('a\nb', 'a\nb');
  assert.ok(ops.every((op) => op.type === 'equal'));
  assert.strictEqual(unified('a\nb', 'a\nb'), '');
});

test('تغییر یک خط', () => {
  const ops = diffOps('a\nb\nc', 'a\nB\nc');
  assert.deepStrictEqual(ops.map((op) => op.type), ['equal', 'del', 'add', 'equal']);
});

test('حذف خط', () => {
  const ops = diffOps('a\nb\nc', 'a\nc');
  assert.deepStrictEqual(ops, [
    { type: 'equal', line: 'a', aLine: 1, bLine: 1 },
    { type: 'del', line: 'b', aLine: 2, bLine: null },
    { type: 'equal', line: 'c', aLine: 3, bLine: 2 },
  ]);
});

test('افزودن خط', () => {
  const ops = diffOps('a\nc', 'a\nb\nc');
  assert.deepStrictEqual(ops.map((op) => op.type), ['equal', 'add', 'equal']);
});

test('unified هدر و علامت‌ها را دارد', () => {
  const out = unified('a\nb\nc', 'a\nB\nc', { context: 1 });
  assert.ok(out.startsWith('--- a\n+++ b\n'));
  assert.ok(out.includes('@@ -1,3 +1,3 @@'));
  assert.ok(out.includes('\n a\n-b\n+B\n c'));
});

test('unified بدون context فقط خط تغییر', () => {
  const out = unified('a\nb\nc', 'a\nB\nc', { context: 0 });
  assert.ok(out.includes('@@ -2 +2 @@'));
  assert.ok(!out.includes('\n a'));
});

test('unified دو تغییر دور دو بلوک می‌دهد', () => {
  const before = ['1', '2', '3', '4', '5', '6', '7', '8'].join('\n');
  const after = ['1', 'x', '3', '4', '5', '6', '7', 'y'].join('\n');
  const out = unified(before, after, { context: 1 });
  const headers = out.split('\n').filter((line) => line.startsWith('@@'));
  assert.strictEqual(headers.length, 2);
});

test('unified دو تغییر نزدیک را در یک بلوک می‌آورد', () => {
  const before = ['1', '2', '3', '4'].join('\n');
  const after = ['1', 'x', 'y', '4'].join('\n');
  const out = unified(before, after, { context: 1 });
  const headers = out.split('\n').filter((line) => line.startsWith('@@'));
  assert.strictEqual(headers.length, 1);
});

test('unified نام فایل‌ها', () => {
  const out = unified('a', 'b', { fromName: 'old.txt', toName: 'new.txt' });
  assert.ok(out.startsWith('--- old.txt\n+++ new.txt\n'));
});

test('unified فایل کاملاً جدید', () => {
  const out = unified('', 'a\nb');
  assert.ok(out.includes('@@ -1,0 +1,2 @@'));
  assert.ok(out.includes('+a\n+b'));
});

test('unified فایل خالی‌شده', () => {
  const out = unified('a\nb', '');
  assert.ok(out.includes('@@ -1,2 +1,0 @@'));
  assert.ok(out.includes('-a\n-b'));
});

test('unified چند خط تغییر و شمارش درست', () => {
  const before = 'a\nb\nc\nd\ne';
  const after = 'a\nb\nc\nd\ne\nf';
  const out = unified(before, after, { context: 2 });
  assert.ok(out.includes('@@ -4,2 +4,3 @@'));
  assert.ok(out.includes('\n+f'));
});

test('unified با context بزرگ کل فایل', () => {
  const out = unified('a\nb\nc', 'a\nB\nc', { context: 10 });
  assert.ok(out.includes('@@ -1,3 +1,3 @@'));
  assert.ok(out.includes(' a\n-b\n+B\n c'));
});

test('unified null در خروجی ندارد', () => {
  const out = unified('a', 'b');
  assert.ok(!out.includes('null'));
});
