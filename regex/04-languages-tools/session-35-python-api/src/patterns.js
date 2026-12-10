'use strict';

/** معادل‌های جاوااسکریپت برای مقایسه با API پایتون. */

const CASES = [
  { name: 'گروه نام‌دار', pattern: '(?<word>[A-Za-z]+)', flags: '', positives: ['abc 123'], negatives: ['123'] },
  { name: 'تاریخ', pattern: '^(?<year>\\d{4})-(?<month>\\d{2})$', flags: '', positives: ['2026-12'], negatives: ['26-12'] },
  { name: 'عدد', pattern: '\\d+', flags: 'g', positives: ['a1'], negatives: ['ab'] },
  { name: 'ایمیل ساده', pattern: '\\w+@\\w+\\.\\w+', flags: '', positives: ['a@b.co'], negatives: ['a@b'] },
  { name: 'فاصله', pattern: '\\s+', flags: 'g', positives: ['a b'], negatives: ['ab'] },
  { name: 'رنگ هگز', pattern: '#(?:[0-9a-f]{6})', flags: '', positives: ['#a1b2c3'], negatives: ['#a1b2c'] },
];

function text(value) {
  return String(value ?? '');
}

function numbered(value) {
  const raw = text(value);
  return { text: raw.replace(/\d+/g, '#'), count: (raw.match(/\d+/g) || []).length };
}

function expand(value) {
  return text(value).replace(/(?<word>[A-Za-z]+)/, '[$<word>]');
}

function splitKeep(value) {
  return text(value).split(/(\d+)/);
}

function spans(value) {
  return Array.from(text(value).matchAll(/[A-Za-z]+/g), (m) => [m[0], [m.index, m.index + m[0].length]]);
}

module.exports = { CASES, numbered, expand, splitKeep, spans };
