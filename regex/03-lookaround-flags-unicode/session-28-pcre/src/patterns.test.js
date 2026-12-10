'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  CASES,
  firstMatch,
  scopedIgnoreCase,
  parseDate,
  duplicateWord,
  atomicNumberBeforePx,
} = require('./patterns');

test('شش الگو تعریف شده است', () => {
  assert.strictEqual(CASES.length, 6);
});

CASES.forEach((c, i) => {
  test(`الگوی ${i + 1}: ${c.name}`, () => {
    for (const value of c.positives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(value), true, `مثبت: ${value}`);
    }
    for (const value of c.negatives) {
      assert.strictEqual(new RegExp(c.pattern, c.flags).test(value), false, `منفی: ${value}`);
    }
  });
});

test('flag محدود فقط داخل گروه', () => {
  assert.strictEqual(scopedIgnoreCase('ABC'), true);
  assert.throws(() => new RegExp('(?i)abc'), SyntaxError);
  assert.strictEqual(/^(?i:abc)DEF$/.test('ABCdef'), false);
});

test('JavaScript possessive و atomic ندارد', () => {
  assert.throws(() => new RegExp('^a++$'), SyntaxError);
  assert.throws(() => new RegExp('^(?>a+)$'), SyntaxError);
});

test('گروه‌های نام‌دار', () => {
  assert.deepStrictEqual(parseDate('2026-12-10'), { year: '2026', month: '12', day: '10' });
  assert.strictEqual(parseDate('2026-12'), null);
});

test('بک‌رفرنس نام‌دار', () => {
  assert.strictEqual(duplicateWord('ab ab'), 'ab');
  assert.strictEqual(duplicateWord('ab ac'), null);
  assert.strictEqual(duplicateWord('ab'), null);
});

test('اتمیک با lookahead', () => {
  assert.strictEqual(atomicNumberBeforePx('12px'), '12');
  assert.strictEqual(atomicNumberBeforePx('12em'), null);
});

test('K در JavaScript حرف K است', () => {
  assert.strictEqual(/a\Kb/.test('aKb'), true);
  assert.strictEqual(/a\Kb/.test('ab'), false);
});

test('firstMatch', () => {
  assert.deepStrictEqual(firstMatch('(?<n>\\d+)', '', 'ab12'), { match: '12', index: 2 });
  assert.strictEqual(firstMatch('\\d+', '', 'ab'), null);
});
