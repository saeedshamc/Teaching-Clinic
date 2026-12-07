'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches, matchInfo } = require('./patterns');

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

test('کمیت‌سنج پیش‌فرض حریص است', () => {
  assert.deepStrictEqual(matchInfo('a{2,3}', 'aaaa'), { value: 'aaa', length: 3, index: 0 });
  assert.deepStrictEqual(matchInfo('a+', 'aaa'), { value: 'aaa', length: 3, index: 0 });
  assert.deepStrictEqual(matchInfo('a{2,3}', 'aaaaa'), { value: 'aaa', length: 3, index: 0 });
});

test('a* روی رشتهٔ خالی هم match می‌شود', () => {
  assert.strictEqual(/a*/.test(''), true);
  assert.strictEqual(/a+/.test(''), false);
  assert.strictEqual(/^a*$/.test(''), true);
});

test('کمیت فقط به عنصر قبل از خودش می‌چسبد', () => {
  assert.strictEqual(/^ab*$/.test('abbb'), true);
  assert.strictEqual(/^ab*$/.test('bab'), false);
  assert.strictEqual(/^[ab]{4}$/.test('abab'), true);
  assert.strictEqual(/^[ab]{4}$/.test('aba'), false);
});

test('بازهٔ معکوس خطاست', () => {
  assert.throws(() => new RegExp('a{3,2}'), SyntaxError);
});

test('در JS آکولاد ناقص متن است، نه کمیت', () => {
  assert.strictEqual(/^a{,3}$/.test('aaa'), false);
  assert.strictEqual(/^a{,3}$/.test('a{,3}'), true);
});
