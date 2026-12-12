'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { measureAll, isAnchored, growthRatio, isSuperlinear, safeTest, worstCase } = require('./solutions');

test('measureAll', () => {
  const rows = measureAll([/^a+$/, /^b+$/], 'aaa');
  assert.deepStrictEqual(rows.map((row) => row.matched), [true, false]);
  assert.ok(rows.every((row) => typeof row.ms === 'number'));
});

test('isAnchored', () => {
  assert.strictEqual(isAnchored(/^a/), true);
  assert.strictEqual(isAnchored(/a/), false);
});

test('growthRatio و isSuperlinear', () => {
  assert.strictEqual(growthRatio([{ ms: 1 }, { ms: 10 }]), 10);
  assert.strictEqual(isSuperlinear([{ ms: 1 }, { ms: 10 }]), true);
  assert.strictEqual(isSuperlinear([{ ms: 1 }, { ms: 2 }]), false);
});

test('safeTest', () => {
  const result = safeTest(/^a+$/, 'aaa');
  assert.strictEqual(result.matched, true);
  assert.strictEqual(result.overBudget, false);
});

test('worstCase', () => {
  const worst = worstCase(/^a+$/, (n) => `${'a'.repeat(n)}b`, [2, 4, 8]);
  assert.ok(worst.size >= 2);
});

test('measureAll با پرچم', () => {
  const rows = measureAll([/^A+$/i], 'aaa');
  assert.strictEqual(rows[0].matched, true);
});
