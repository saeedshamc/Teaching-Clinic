'use strict';

const test = require('node:test');
const assert = require('node:assert');

const { kind, cleanPhones, cleanDates, season, isValidIranMobile, toISO } = require('./solutions');

test('kind', () => {
  assert.strictEqual(kind('+14155552671'), 'phone');
  assert.strictEqual(kind('2024-01-31'), 'date');
  assert.strictEqual(kind('hello'), 'unknown');
});

test('cleanPhones', () => {
  assert.deepStrictEqual(cleanPhones(['+1 (415) 555-2671', '0014155552671', '123']), ['+14155552671']);
});

test('cleanDates', () => {
  assert.deepStrictEqual(cleanDates(['31/01/2024', '2024-01-31', '2024-02-31']), ['2024-01-31']);
});

test('season', () => {
  assert.strictEqual(season('2024-01-31'), 1);
  assert.strictEqual(season('2024-12-01'), 4);
  assert.strictEqual(season('2024-13-01'), null);
});

test('iran mobile', () => {
  assert.strictEqual(isValidIranMobile('+98 912 345 6789'), true);
});

test('toISO', () => {
  assert.strictEqual(toISO('01/12/2024'), '2024-12-01');
});
