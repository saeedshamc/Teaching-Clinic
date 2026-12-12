'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { UNSAFE_SAMPLES, looksRisky, guardInput, safeMatch, attackInputs, defenseReport, verdict } = require('./redos');

test('looksRisky', () => {
  assert.strictEqual(looksRisky('^(a+)+$'), true);
  assert.strictEqual(looksRisky('^\\d{3}-\\d{4}$'), false);
});

test('guardInput', () => {
  assert.deepStrictEqual(guardInput('abc'), { allowed: true, reason: '' });
  assert.deepStrictEqual(guardInput(''), { allowed: false, reason: 'empty' });
  assert.deepStrictEqual(guardInput('a'.repeat(600)), { allowed: false, reason: 'too-long' });
});

test('safeMatch روی ورودی مجاز', () => {
  const result = safeMatch(/^\d+$/, '123');
  assert.strictEqual(result.matched, true);
  assert.strictEqual(result.blocked, false);
});

test('safeMatch ورودی بلند را می‌بندد', () => {
  const result = safeMatch(/^(a+)+$/, 'a'.repeat(600));
  assert.strictEqual(result.blocked, true);
  assert.strictEqual(result.reason, 'too-long');
});

test('attackInputs', () => {
  const inputs = attackInputs(8);
  assert.strictEqual(inputs.length, 3);
  assert.ok(inputs.every((value) => typeof value === 'string'));
});

test('defenseReport', () => {
  const rows = defenseReport(/^a+$/, ['aaa', 'a'.repeat(600)]);
  assert.deepStrictEqual(rows.map((row) => row.reason), ['', 'too-long']);
});

test('verdict و نمونه‌ها', () => {
  assert.strictEqual(verdict([{ blocked: false, reason: '' }]), 'safe');
  assert.strictEqual(verdict([{ blocked: true, reason: 'too-long' }]), 'blocked');
  assert.strictEqual(UNSAFE_SAMPLES.filter((item) => item.risky).length, 2);
});
