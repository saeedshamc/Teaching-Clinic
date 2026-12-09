'use strict';

const assert = require('node:assert');
const test = require('node:test');
const {
  CASES,
  matches,
  allMatches,
  trim,
  splitCsv,
  splitLines,
  parseKeyValue,
  findQuoted,
  stripComments,
} = require('./patterns');

test('مثال‌های مثبت', () => {
  for (const c of CASES) {
    for (const text of c.positives) {
      assert.strictEqual(matches(c, text), true, `${c.pattern} باید «${text}» را بگیرد`);
    }
  }
});

test('مثال‌های منفی', () => {
  for (const c of CASES) {
    for (const text of c.negatives) {
      assert.strictEqual(matches(c, text), false, `${c.pattern} نباید «${text}» را بگیرد`);
    }
  }
});

test('نقطه خط جدید را نمی‌خورد', () => {
  assert.strictEqual(/a.*b/.test('a\nb'), false);
  assert.strictEqual(/a[\s\S]*b/.test('a\nb'), true);
});

test('نقطه با flag s خط جدید را می‌خورد', () => {
  assert.strictEqual(/a.*b/s.test('a\nb'), true);
});

test('حریص دو تگ را یکی می‌بیند', () => {
  assert.strictEqual(/<b>.*<\/b>/.exec('<b>x</b><b>y</b>')[0], '<b>x</b><b>y</b>');
  assert.strictEqual(/<b>.*?<\/b>/.exec('<b>x</b><b>y</b>')[0], '<b>x</b>');
});

test('تنبل با لنگر تگ دوم را جدا نمی‌کند', () => {
  assert.strictEqual(/^<b>.*?<\/b>$/.test('<b>x</b><b>y</b>'), true);
  assert.strictEqual(/^<b>[^<]*<\/b>$/.test('<b>x</b><b>y</b>'), false);
});

test('گروه تکراری فقط آخرین تکرار را نگه می‌دارد', () => {
  assert.strictEqual(/(\w)+/.exec('ab')[1], 'b');
  assert.strictEqual(/^(\w)+$/.test('abc'), true);
});

test('JS با $ روی خط جدید سخت‌گیر است', () => {
  assert.strictEqual(/^\d+$/.test('123\n'), false);
  assert.strictEqual(/^\d+$/m.test('123\n'), true);
});

test('پاک‌سازی متن', () => {
  assert.strictEqual(trim('  a  '), 'a');
  assert.strictEqual(trim('\n\t a '), 'a');
  assert.strictEqual('a  '.replace(/\s+$/, ''), 'a');
});

test('جدا کردن کاما و خط', () => {
  assert.deepStrictEqual(splitCsv('a, b ,c'), ['a', 'b', 'c']);
  assert.deepStrictEqual(splitLines('a\nb\r\nc'), ['a', 'b', 'c']);
});

test('کلید و مقدار', () => {
  assert.deepStrictEqual(parseKeyValue('key = value  '), { key: 'key', value: 'value' });
  assert.deepStrictEqual(parseKeyValue('  a=1'), { key: 'a', value: '1' });
  assert.strictEqual(parseKeyValue('=1'), null);
});

test('رشته‌های نقل‌قولی', () => {
  assert.deepStrictEqual(findQuoted('say "hi" and "bye"'), ['hi', 'bye']);
  assert.deepStrictEqual(allMatches(/"[^"]*"/, 'x "a" y'), ['"a"']);
});

test('حذف کامنت', () => {
  assert.deepStrictEqual(stripComments('# top\nkey = value  # note\n\nother = 2'), [
    'key = value',
    'other = 2',
  ]);
});
