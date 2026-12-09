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

test('حریص همه را می‌خورد، تنبل تا اولین بستن', () => {
  const text = '<b>a</b><b>b</b>';
  assert.strictEqual(/<b>.*<\/b>/.exec(text)[0], text);
  assert.strictEqual(/<b>.*?<\/b>/.exec(text)[0], '<b>a</b>');
});

test('نقل‌قول: حریص در برابر تنبل', () => {
  const text = '"a" and "b"';
  assert.strictEqual(/".*"/.exec(text)[0], text);
  assert.strictEqual(/".*?"/.exec(text)[0], '"a"');
});

test('تنبل با لنگر مجبور به خوردن همه است', () => {
  assert.strictEqual(/^\d+?$/.exec('12345')[0], '12345');
  assert.strictEqual(/\d+?/.exec('12345')[0], '1');
});

test('بازهٔ تنبل حداقل را می‌گیرد', () => {
  assert.strictEqual(/a{2,4}?/.exec('aaaaa')[0], 'aa');
  assert.strictEqual(/a{2,4}/.exec('aaaaa')[0], 'aaaa');
});

test('تنبل در انتهای الگو خالی match می‌کند', () => {
  assert.strictEqual(/x.*?/.exec('xabc')[0], 'x');
  assert.strictEqual(/x.*/.exec('xabc')[0], 'xabc');
});

test('matchAll با تنبل همهٔ تگ‌ها را می‌دهد', () => {
  const tags = [...'<b>a</b><b>b</b>'.matchAll(/<b>(.*?)<\/b>/g)].map((m) => m[1]);
  assert.deepStrictEqual(tags, ['a', 'b']);
});

test('گروه تنبل', () => {
  assert.deepStrictEqual(/<b>(.*?)<\/b>/.exec('<b>a</b>').slice(1), ['a']);
  assert.deepStrictEqual(firstMatch(CASES[1], '<b>a</b>').slice(1), []);
});
