'use strict';

/** معادل‌های JS برای مقایسه با Go regexp. */

const CASES = [
  { name: 'شمارهٔ تلفن', pattern: '^(?<area>\\d{3})-(?<num>\\d{4})$', flags: '', positives: ['021-1234'], negatives: ['21-1234'] },
  { name: 'واژه', pattern: '[a-z]+', flags: 'g', positives: ['ab 12'], negatives: ['12'] },
  { name: 'کاما', pattern: ',', flags: 'g', positives: ['a,b'], negatives: ['ab'] },
  { name: 'lookbehind', pattern: '(?<=ab)c', flags: '', positives: ['abc'], negatives: ['ac'] },
  { name: 'ریشهٔ کلمه', pattern: '\\bcat\\b', flags: '', positives: ['a cat'], negatives: ['concat'] },
  { name: 'رنگ هگزا', pattern: '#(?:[0-9a-f]{6})', flags: '', positives: ['#a1b2c3'], negatives: ['#a1b2c'] },
];

function text(value) {
  return String(value ?? '');
}

function findAll(value, pattern) {
  return text(value).match(new RegExp(pattern, 'g')) || [];
}

function doubleDigits(value) {
  return text(value).replace(/\d/g, (d) => d + d);
}

function bracketWords(value) {
  return text(value).replace(/(?<w>[a-z]+)/g, '[$<w>]');
}

function splitLimit(value, limit) {
  const raw = text(value);
  const parts = raw.split(',');
  const n = Number(limit);
  if (!Number.isInteger(n) || n <= 1 || parts.length <= n) return [raw];
  return [parts.slice(0, n - 1).join(','), parts.slice(n - 1).join(',')];
}

module.exports = { CASES, findAll, doubleDigits, bracketWords, splitLimit };
