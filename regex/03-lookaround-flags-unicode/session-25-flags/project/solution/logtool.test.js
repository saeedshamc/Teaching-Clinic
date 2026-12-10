'use strict';

const test = require('node:test');
const assert = require('node:assert');

const {
  countLevel,
  firstLevelLine,
  hasMessage,
  isIsoDate,
  oneCodePoint,
  countLines,
} = require('./logtool');

const LOG = 'Info: start\nError: disk full\nERROR: again\nWarn: low\n';

test('countLevel counts lines of one level', () => {
  assert.strictEqual(countLevel(LOG, 'error'), 2);
  assert.strictEqual(countLevel(LOG, 'Info'), 1);
  assert.strictEqual(countLevel(LOG, 'debug'), 0);
});

test('countLevel escapes the level text', () => {
  assert.strictEqual(countLevel('a.b: x\naXb: y', 'a.b'), 1);
});

test('countLevel rejects an empty level', () => {
  assert.strictEqual(countLevel(LOG, ''), 0);
});

test('firstLevelLine returns the first matching line', () => {
  assert.strictEqual(firstLevelLine(LOG, 'error'), 'Error: disk full');
  assert.strictEqual(firstLevelLine(LOG, 'warn'), 'Warn: low');
  assert.strictEqual(firstLevelLine(LOG, 'debug'), null);
});

test('hasMessage is case-insensitive', () => {
  assert.strictEqual(hasMessage(LOG, 'DISK'), true);
  assert.strictEqual(hasMessage(LOG, 'network'), false);
  assert.strictEqual(hasMessage(LOG, ''), false);
});

test('isIsoDate', () => {
  assert.strictEqual(isIsoDate('2026-12-10'), true);
  assert.strictEqual(isIsoDate('2026-12-1'), false);
  assert.strictEqual(isIsoDate('10/12/2026'), false);
});

test('oneCodePoint', () => {
  assert.strictEqual(oneCodePoint('😀'), true);
  assert.strictEqual(oneCodePoint('a'), true);
  assert.strictEqual(oneCodePoint('ab'), false);
});

test('countLines', () => {
  assert.strictEqual(countLines(LOG), 4);
  assert.strictEqual(countLines('a\n\nb'), 2);
  assert.strictEqual(countLines(''), 0);
});
