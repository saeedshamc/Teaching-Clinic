'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches, groups } = require('./patterns');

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

test('گروه‌های تاریخ به‌ترتیب سال، ماه، روز', () => {
  assert.deepStrictEqual(groups(CASES[0], '2024-07-15'), ['2024', '07', '15']);
  assert.strictEqual(groups(CASES[0], '2024-7-15'), null);
});

test('گروه تودرتو از بیرون به داخل شماره می‌گیرد', () => {
  assert.deepStrictEqual(groups(CASES[3], '2024-07-15'), ['2024-07', '2024', '07', '15']);
});

test('تکرار گروه فقط آخرین تکرار را نگه می‌دارد', () => {
  assert.deepStrictEqual(groups(CASES[6], '123456789'), ['789']);
  assert.deepStrictEqual(groups(CASES[6], '123456'), ['456']);
  assert.deepStrictEqual(groups(CASES[6], '123'), ['123']);
});

test('گروه اختیاری دست‌نخورده undefined است', () => {
  const optional = /^(\d{3})-?(\d{3})?$/;
  assert.deepStrictEqual('123'.match(optional).slice(1), ['123', undefined]);
  assert.deepStrictEqual('123-456'.match(optional).slice(1), ['123', '456']);
});

test('جایگزینی با $1 ترتیب فیلدها را عوض می‌کند', () => {
  const out = '2024-07-15'.replace(/^(\d{4})-(\d{2})-(\d{2})$/, '$3/$2/$1');
  assert.strictEqual(out, '15/07/2024');
});

test('مقدار با مساوی هم یک گروه کامل است', () => {
  assert.deepStrictEqual(groups(CASES[5], 'path=/a=b'), ['path', '/a=b']);
  assert.strictEqual(groups(CASES[5], 'user='), null);
});
