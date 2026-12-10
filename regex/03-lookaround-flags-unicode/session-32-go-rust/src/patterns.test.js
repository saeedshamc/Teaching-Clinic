'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { CASES, letters, year, isWholeCat, isCsvList, catNotS } = require('./patterns');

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

test('letters', () => {
  assert.strictEqual(letters('سلام'), true);
  assert.strictEqual(letters('a1'), false);
});

test('year', () => {
  assert.strictEqual(year('2026'), '2026');
  assert.strictEqual(year('26'), null);
});

test('cat کامل', () => {
  assert.strictEqual(isWholeCat('cat'), true);
  assert.strictEqual(isWholeCat('scat'), false);
});

test('فهرست csv', () => {
  assert.strictEqual(isCsvList('a,b,c'), true);
  assert.strictEqual(isCsvList('a,'), false);
});

test('بدون lookahead: cat که s بعدش نیست', () => {
  assert.strictEqual(catNotS('cat'), true);
  assert.strictEqual(catNotS('cats'), false);
  assert.strictEqual(catNotS('catx'), true);
});

test('RE2 backreference ندارد', () => {
  assert.strictEqual(/^(\w+)\s\1$/.test('ab ab'), true);
});
