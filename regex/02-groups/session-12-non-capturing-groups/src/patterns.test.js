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

test('پرانتز شماره‌دار گروه می‌سازد، (?:...) نه', () => {
  assert.strictEqual(/(ab)+/.exec('ababab').slice(1).length, 1);
  assert.deepStrictEqual(/(?:ab)+/.exec('ababab').slice(1), []);
});

test('(?:...) شمارهٔ گروه‌های بعدی را جابه‌جا نمی‌کند', () => {
  const withNonCapturing = /^((?:\d{2})-(\d{2}))$/;
  assert.deepStrictEqual('12-34'.match(withNonCapturing).slice(1), ['12-34', '34']);

  const withCapturing = /^((\d{2})-(\d{2}))$/;
  assert.deepStrictEqual('12-34'.match(withCapturing).slice(1), ['12-34', '12', '34']);
});

test('تکرار non-capturing هیچ گروهی نمی‌سازد', () => {
  assert.deepStrictEqual(groups(CASES[1], '2024-07-15'), []);
  assert.deepStrictEqual(groups(CASES[2], '2024-07-15'), ['2024']);
});

test('مدت زمان: هر واحد یک گروه', () => {
  assert.deepStrictEqual(groups(CASES[6], '1h30m'), ['1', '30', undefined]);
  assert.deepStrictEqual(groups(CASES[6], '45s'), [undefined, undefined, '45']);
  assert.deepStrictEqual(groups(CASES[6], '2h15m10s'), ['2', '15', '10']);
});

test('تله: همهٔ واحدها اختیاری‌اند، پس رشتهٔ خالی هم match می‌شود', () => {
  assert.strictEqual(matches(CASES[6], ''), true);
  assert.deepStrictEqual(groups(CASES[6], ''), [undefined, undefined, undefined]);
});

test('(?:...) با کمیت‌سنج تکرار می‌شود', () => {
  assert.strictEqual(matches(CASES[0], 'ababab'), true);
  assert.strictEqual(matches(CASES[0], 'abababa'), false);
});
