'use strict';

const assert = require('node:assert');
const test = require('node:test');
const { CASES, matches, firstMatch } = require('./patterns');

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

test('بدون لنگر، شاخهٔ کوتاه برنده است', () => {
  assert.strictEqual(/\d+|\d+\.\d+/.exec('3.14')[0], '3');
  assert.strictEqual(/\d+\.\d+|\d+/.exec('3.14')[0], '3.14');
  assert.strictEqual(/1|10/.exec('10')[0], '1');
});

test('با لنگر، backtracking شاخهٔ بلند را پیدا می‌کند', () => {
  assert.strictEqual(/^(?:\d+|\d+\.\d+)$/.test('3.14'), true);
  assert.strictEqual(/^(?:1|10)$/.test('10'), true);
});

test('مرز واژه باید بیرون گروه باشد', () => {
  assert.strictEqual(/\b(?:cat|dog)\b/.test('hotdog'), false);
  assert.strictEqual(/\bcat|dog\b/.test('hotdog'), true);
  assert.strictEqual(/\bcat|dog\b/.test('catalog'), true);
});

test('جایگزینی با شاخهٔ کوتاه، بقیه را نگه می‌دارد', () => {
  assert.strictEqual('3.14'.replace(/\d+|\d+\.\d+/, 'X'), 'X.14');
  assert.strictEqual('10'.replace(/1|10/, 'X'), 'X0');
});

test('+ رشتهٔ خالی را رد می‌کند و * قبول', () => {
  assert.strictEqual(/^(?:a|b)+$/.test(''), false);
  assert.strictEqual(/^(?:a|b)*$/.test(''), true);
});

test('گروه شاخه روی متن match', () => {
  assert.deepStrictEqual(/\b(cat|dog)\b/.exec('a dog.').slice(1), ['dog']);
  assert.deepStrictEqual(firstMatch(CASES[2], 'a dog.').slice(1), []);
});
