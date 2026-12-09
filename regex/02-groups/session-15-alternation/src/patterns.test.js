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

test('بدون پرانتز، لنگر به کل الگو نمی‌چسبد', () => {
  assert.strictEqual(/^abc|def$/.test('abcdef'), true);
  assert.strictEqual(/^abc|def$/.test('xxdef'), true);
  assert.strictEqual(/^(abc|def)$/.test('abcdef'), false);
});

test('با لنگر، backtracking شاخهٔ بعدی را امتحان می‌کند', () => {
  assert.strictEqual(/^(a|ab)$/.test('ab'), true);
  assert.strictEqual(/^(ab|a)$/.test('ab'), true);
});

test('بدون لنگر، اولین شاخهٔ موفق برنده است', () => {
  assert.strictEqual(/a|ab/.exec('ab')[0], 'a');
  assert.strictEqual(/ab|a/.exec('ab')[0], 'ab');
});

test('shاخهٔ خالی هم مجاز است', () => {
  assert.strictEqual(/^(a|)$/.test(''), true);
  assert.strictEqual(/^(a|)$/.test('a'), true);
  assert.strictEqual(/^(a|)$/.test('b'), false);
});

test('شاخه‌های مختلف، گروه‌های مختلف', () => {
  const m = /^(\d{4}-\d{2})|(\d{2}\/\d{2}\/\d{4})$/.exec('07/15/2024');
  assert.strictEqual(m[1], undefined);
  assert.strictEqual(m[2], '07/15/2024');
});

test('بدون لنگر، شاخه وسط متن هم برد می‌کند', () => {
  assert.strictEqual(/cat|dog/.test('hotdog'), true);
  assert.strictEqual(/^(cat|dog)$/.test('hotdog'), false);
});

test('گروه شاخه تنها یک مقدار دارد', () => {
  assert.deepStrictEqual(firstMatch(CASES[0], 'dog').slice(1), ['dog']);
});
