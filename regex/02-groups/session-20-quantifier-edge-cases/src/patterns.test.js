'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches, firstMatch, compileError } = require('./patterns');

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

test('a{0} همیشه رشتهٔ خالی را می‌گیرد', () => {
  assert.strictEqual(/a{0}/.test(''), true);
  assert.strictEqual(/^a{0}$/.test('a'), false);
  assert.strictEqual(/^a{0}b$/.test('b'), true);
});

test('حد پایین بزرگ‌تر از بالا خطا است', () => {
  assert.match(compileError('a{2,1}'), /numbers out of order/);
  assert.match(compileError('x{5,3}'), /numbers out of order/);
});

test('تکرار بدون چیز قابل تکرار خطا است', () => {
  assert.match(compileError('a**'), /Nothing to repeat/);
  assert.match(compileError('a{1,2}{3}'), /Nothing to repeat/);
  assert.match(compileError('*a'), /Nothing to repeat/);
});

test('JS آکولاد بدون حد پایین را متنی می‌خواند', () => {
  assert.strictEqual(compileError('a{,2}'), null);
  assert.strictEqual(/^a{,2}$/.test('a{,2}'), true);
  assert.strictEqual(/^a{,2}$/.test('aa'), false);
});

test('تنبل بدون لنگر کوتاه‌ترین را می‌گیرد', () => {
  assert.strictEqual(firstMatch('a{2,3}?', 'aaaa'), 'aa');
  assert.strictEqual(firstMatch('a{2,3}', 'aaaa'), 'aaa');
});

test('تنبل در پایان رشته بیشتر می‌خورد', () => {
  assert.strictEqual(firstMatch('a{2,3}?$', 'aaaa'), 'aaa');
});

test('تکرار گروه تهی‌پذیر مجاز است', () => {
  assert.strictEqual(compileError('(?:a{0})+'), null);
  assert.strictEqual(/^(?:a*)*$/.test('aaa'), true);
  assert.strictEqual(/^(?:a*)*$/.test('b'), false);
});

test('lookahead تکرارشدنی است ولی عرض صفر دارد', () => {
  assert.strictEqual(/(?=a)*a/.exec('a')[0], 'a');
  assert.strictEqual(/^(?:(?=a))*$/.test(''), true);
});

test('کمیت روی گروه می‌نشیند', () => {
  assert.strictEqual(/^(?:ab){0,2}$/.test('abab'), true);
  assert.strictEqual(/^(?:ab){0,2}$/.test('ababab'), false);
  assert.strictEqual(/^(?:ab){2}$/.test('abab'), true);
  assert.strictEqual(/^(?:ab){3}$/.test('abab'), false);
});
