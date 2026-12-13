'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { grep, makePattern, plan } = require('./greplite');

const TEXT = [
  'level=info started',
  'level=warn slow 1200ms',
  'level=error db timeout',
  'level=info cached',
  'level=error cache miss',
].join('\n');

test('تطابق ساده', () => {
  assert.strictEqual(grep(TEXT, 'error'), 'level=error db timeout\nlevel=error cache miss');
});

test('شمارهٔ خط', () => {
  assert.strictEqual(grep(TEXT, 'error', { numbers: true }), '3:level=error db timeout\n5:level=error cache miss');
});

test('شمارش', () => {
  assert.strictEqual(grep(TEXT, 'level=info', { count: true }), '2');
  assert.strictEqual(grep(TEXT, 'nothing', { count: true }), '0');
});

test('نفی', () => {
  const out = grep(TEXT, 'level=info', { invert: true });
  assert.strictEqual(out.split('\n').length, 3);
  assert.ok(!out.includes('level=info'));
});

test('بی‌توجه به بزرگی حرف', () => {
  assert.strictEqual(grep(TEXT, 'ERROR', { count: true }), '0');
  assert.strictEqual(grep(TEXT, 'ERROR', { count: true, ignoreCase: true }), '2');
});

test('جست‌وجوی متن ثابت', () => {
  assert.strictEqual(grep('a.b\naxb', 'a.b', { fixed: true }), 'a.b');
  assert.strictEqual(grep('a.b\naxb', 'a.b', { count: true }), '2');
});

test('context', () => {
  const out = grep(TEXT, 'timeout', { numbers: true, before: 1, after: 1 });
  assert.strictEqual(out, ['2-level=warn slow 1200ms', '3:level=error db timeout', '4-level=info cached'].join('\n'));
});

test('context دو بلوک دور را جدا می‌کند', () => {
  const out = grep(TEXT, 'level', { numbers: true, after: 0, before: 0 });
  assert.strictEqual(out.split('\n').length, 5);
});

test('context بدون شماره با خط تیره', () => {
  const out = grep(TEXT, 'cached', { before: 1 });
  assert.strictEqual(out, '-level=error db timeout\nlevel=info cached');
});

test('الگوی خراب خطا می‌دهد', () => {
  assert.throws(() => grep(TEXT, '(['), /bad pattern/);
});

test('الگوی خالی همه را می‌گیرد', () => {
  assert.strictEqual(grep(TEXT, '', { count: true }), '5');
});

test('نتیجهٔ خالی رشتهٔ خالی است', () => {
  assert.strictEqual(grep(TEXT, 'zzz'), '');
});

test('plan شاخص‌ها را می‌دهد', () => {
  const lines = TEXT.split('\n');
  assert.deepStrictEqual(plan(lines, makePattern('error')), [2, 4]);
});
