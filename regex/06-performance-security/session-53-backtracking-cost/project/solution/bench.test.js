'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { measureAll, isAnchored, isSuperlinear, safeTest, worstCase, growthRatio } = require('../../solutions/solutions');

const fail = `${'a'.repeat(18)}b`;

test('میز زمان', () => {
  const rows = measureAll([/^a+$/, /^(a+)+$/], fail);
  assert.strictEqual(rows.length, 2);
  assert.strictEqual(rows[0].matched, false);
});

test('لنگر', () => {
  assert.strictEqual(isAnchored(/^(a+)+$/), true);
});

test('رشد مشکوک', () => {
  assert.strictEqual(isSuperlinear([{ ms: 1 }, { ms: 40 }]), true);
});

test('بودجهٔ زمان', () => {
  assert.strictEqual(safeTest(/^a+$/, 'aaa', 1000).overBudget, false);
});

test('بدترین اندازه', () => {
  const worst = worstCase(/^a+$/, (n) => `${'a'.repeat(n)}b`, [2, 4]);
  assert.ok([2, 4].includes(worst.size));
});

test('نسبت رشد', () => {
  assert.strictEqual(growthRatio([{ ms: 2 }, { ms: 8 }]), 4);
});
