'use strict';

/** معادل‌های JS برای مقایسه با java.util.regex. */

const CASES = [
  { name: 'گروه نام‌دار', pattern: '^(?<area>\\d{3})-(?<num>\\d{4})$', flags: '', positives: ['021-1234'], negatives: ['21-1234'] },
  { name: 'ریشهٔ کلمه', pattern: '\\bcat\\b', flags: '', positives: ['a cat'], negatives: ['concat'] },
  { name: 'تملک', pattern: '^a++b$', flags: '', positives: [], negatives: [] },
  { name: 'lookbehind', pattern: '(?<=ab)c', flags: '', positives: ['abc'], negatives: ['ac'] },
  { name: 'تاریخ با فاصله', pattern: '^(?<year>\\d{4})\\s*-\\s*(?<month>\\d{2})$', flags: '', positives: ['2026 - 12'], negatives: ['2026-1'] },
  { name: 'رنگ هگزا', pattern: '#(?:[0-9a-f]{6})', flags: '', positives: ['#a1b2c3'], negatives: ['#a1b2c'] },
];

function text(value) {
  return String(value ?? '');
}

function replaceWords(value) {
  return text(value).replace(/(?<w>[a-z]+)/g, '[$<w>]');
}

function splitLimit(value, limit) {
  const raw = text(value);
  const parts = raw.split(',');
  const n = Number(limit);
  if (!Number.isInteger(n) || n <= 1 || parts.length <= n) return [raw];
  return [parts.slice(0, n - 1).join(','), parts.slice(n - 1).join(',')];
}

function quoteLiteral(value) {
  return RegExp.escape(text(value));
}

module.exports = { CASES, replaceWords, splitLimit, quoteLiteral };
