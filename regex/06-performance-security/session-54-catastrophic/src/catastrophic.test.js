'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  CASES,
  measure,
  curve,
  hasNestedQuantifier,
  hasOverlappingAlternation,
  hasDotStarChain,
  risk,
} = require('./catastrophic');

test('نتیجهٔ الگوها درست است', () => {
  assert.strictEqual(CASES.nested.test('aaaa'), true);
  assert.strictEqual(CASES.nested.test('aaab'), false);
  assert.strictEqual(CASES.alternation.test('aaaa'), true);
  assert.strictEqual(CASES.safeSpaces.test('a b c'), true);
});

test('الگوی فاصله و نسخهٔ امن', () => {
  assert.strictEqual(CASES.spaces.test(' a b c'), true);
  assert.strictEqual(CASES.spaces.test('a b c'), false);
  assert.strictEqual(CASES.safeSpaces.test('a b c'), true);
  assert.strictEqual(CASES.safeSpaces.test('a b '), false);
});

test('measure عدد می‌دهد', () => {
  assert.ok(measure(/^a+$/, 'aaaa') >= 0);
});

test('curve', () => {
  const points = curve(/^a+$/, (n) => `${'a'.repeat(n)}b`, [4, 8]);
  assert.deepStrictEqual(points.map((p) => p.size), [4, 8]);
});

test('تشخیص کمیت‌سنج تودرتو', () => {
  assert.strictEqual(hasNestedQuantifier('^(a+)+$'), true);
  assert.strictEqual(hasNestedQuantifier('^a+$'), false);
});

test('تشخیص alternation هم‌پوشان', () => {
  assert.strictEqual(hasOverlappingAlternation('^(a|aa)+$'), true);
  assert.strictEqual(hasOverlappingAlternation('^(a|b)+$'), false);
});

test('تشخیص زنجیرهٔ نقطه‌ستاره و ریسک', () => {
  assert.strictEqual(hasDotStarChain('a.*b.*c'), true);
  assert.deepStrictEqual(risk('^(a+)+$'), { risky: true, reasons: ['nested-quantifier'] });
  assert.deepStrictEqual(risk('^a+$'), { risky: false, reasons: [] });
});
