'use strict';

/** معادل‌های JS برای مقایسه با PCRE. */

const CASES = [
  { name: 'رقم یونیکد', pattern: '^\\d+$', flags: 'u', positives: [], negatives: ['abc'] },
  { name: 'شمارهٔ تلفن', pattern: '^(?<area>\\d{3})-(?<num>\\d{4})$', flags: '', positives: ['021-1234'], negatives: ['21-1234'] },
  { name: 'تملک', pattern: '^a++b$', flags: '', positives: [], negatives: [] },
  { name: 'lookbehind ثابت', pattern: '(?<=ab)c', flags: '', positives: ['abc'], negatives: ['ac'] },
  { name: 'الگوی x', pattern: '(?x) ^ \\d{4} - \\d{2} $ ', flags: '', positives: [], negatives: [] },
  { name: 'رنگ هگزا', pattern: '#(?:[0-9a-f]{6})', flags: '', positives: ['#a1b2c3'], negatives: ['#a1b2c'] },
];

function text(value) {
  return String(value ?? '');
}

function matchAll(value, pattern) {
  return text(value).match(new RegExp(pattern, 'g')) || [];
}

function doubleDigits(value) {
  return text(value).replace(/\d/g, (d) => String(Number(d) * 2));
}

function bracketWord(value) {
  return text(value).replace(/(?<w>[a-z]+)/, '[$<w>]');
}

function splitLimit(value, limit) {
  const raw = text(value);
  const parts = raw.split(',');
  const n = Number(limit);
  if (!Number.isInteger(n) || n <= 1 || parts.length <= n) return [raw];
  return [parts.slice(0, n - 1).join(','), parts.slice(n - 1).join(',')];
}

module.exports = { CASES, matchAll, doubleDigits, bracketWord, splitLimit };
