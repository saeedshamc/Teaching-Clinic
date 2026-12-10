'use strict';

/**
 * مقایسهٔ API پایتون با جاوااسکریپت.
 * همین الگوها در پایتون با match/fullmatch/search نوشته می‌شوند.
 */
const CASES = [
  {
    name: 'تطابق کامل',
    pattern: '^\\d+$',
    flags: '',
    positives: ['123'],
    negatives: ['12a', ''],
    note: 'fullmatch در Python همان کار ^ و $ را می‌کند.',
  },
  {
    name: 'اولین عدد',
    pattern: '\\d+',
    flags: '',
    positives: ['ab12cd'],
    negatives: ['abcd'],
    note: 'match فقط ابتدا را می‌بیند؛ search همه‌جا را.',
  },
  {
    name: 'جفت نام‌دار',
    pattern: '(?<key>\\w+)=(?<value>\\w+)',
    flags: '',
    positives: ['a=1'],
    negatives: ['a='],
    note: 'groups نام‌ها را می‌دهد.',
  },
  {
    name: 'عدد در متن',
    pattern: '\\d+',
    flags: 'g',
    positives: ['a1 b22'],
    negatives: ['ab'],
    note: 'matchAll جای finditer را می‌گیرد.',
  },
  {
    name: 'جداکنندهٔ کاما',
    pattern: ',',
    flags: '',
    positives: ['a,b,c'],
    negatives: ['abc'],
    note: 'split حد تعداد تکه را نمی‌گیرد.',
  },
  {
    name: 'متن خاص',
    pattern: 'a\\.b',
    flags: '',
    positives: ['a.b'],
    negatives: ['axb'],
    note: 'escape برای ساختن الگو از متن کاربر.',
  },
];

function text(value) {
  return String(value ?? '');
}

function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function fullDigits(value) {
  return /^\d+$/.test(text(value));
}

function firstNumber(value) {
  const m = /\d+/.exec(text(value));
  return m ? { match: m[0], index: m.index } : null;
}

function pairsNamed(value) {
  return Array.from(text(value).matchAll(/(?<key>\w+)=(?<value>\w+)/g), (m) => ({
    key: m.groups.key,
    value: m.groups.value,
    span: [m.index, m.index + m[0].length],
  }));
}

function replaceNumbers(value) {
  return text(value).replace(/\d/g, (d) => String(Number(d) + 1));
}

function splitLimited(value, limit) {
  const raw = text(value);
  const parts = raw.split(',');
  const n = Number(limit);
  if (!Number.isInteger(n) || n <= 0) return [raw];
  if (parts.length <= n) return [raw];
  return [parts.slice(0, n).join(','), parts.slice(n).join(',')];
}

function escapedLiteral(value) {
  const source = text(value);
  return new RegExp(`^${escapeRegExp(source)}$`).test(source);
}

function matchVsSearch(value) {
  const raw = text(value);
  const m = /^\d+/.exec(raw);
  const s = /\d+/.exec(raw);
  return { match: m ? m[0] : null, search: s ? s[0] : null };
}

module.exports = {
  CASES,
  fullDigits,
  firstNumber,
  pairsNamed,
  replaceNumbers,
  splitLimited,
  escapedLiteral,
  matchVsSearch,
};
