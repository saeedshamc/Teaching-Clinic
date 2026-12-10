'use strict';

/**
 * الگوهای جلسهٔ ۳۴: API جاوااسکریپت.
 * این جلسه عمیق‌تر از ۲۹ است: indices، RegExp.escape، split با حد.
 */
const CASES = [
  {
    name: 'گروه نام‌دار',
    pattern: '(?<word>[A-Za-z]+)',
    flags: 'g',
    positives: ['abc 123'],
    negatives: ['123'],
    note: 'matchAll گروه نام‌دار را با m.groups می‌دهد.',
  },
  {
    name: 'شمارهٔ تلفن',
    pattern: '^(?<area>\\d{3})-(?<num>\\d{4})$',
    flags: '',
    positives: ['021-1234'],
    negatives: ['21-1234'],
    note: 'گروه‌های نام‌دار برای تجزیه خوانا هستند.',
  },
  {
    name: 'جایگاه حروف',
    pattern: '[A-Za-z]+',
    flags: 'g',
    positives: ['ab 12 cd'],
    negatives: ['12'],
    note: 'm.index جای شروع را می‌دهد.',
  },
  {
    name: 'رقم',
    pattern: '\\d',
    flags: 'g',
    positives: ['a1'],
    negatives: ['ab'],
    note: 'replace با تابع، محاسبه روی هر تطابق.',
  },
  {
    name: 'کاما',
    pattern: ',',
    flags: 'g',
    positives: ['a,b'],
    negatives: ['ab'],
    note: 'split با حد، تعداد تکه را کنترل می‌کند.',
  },
  {
    name: 'متن خاص',
    pattern: '^a\\.b$',
    flags: '',
    positives: ['a.b'],
    negatives: ['axb'],
    note: 'RegExp.escape برای ساختن الگو از متن.',
  },
];

function text(value) {
  return String(value ?? '');
}

/** جای اولین تطابق یا null. */
function searchIndex(value, pattern) {
  const index = text(value).search(new RegExp(pattern));
  return index === -1 ? null : index;
}

/** همهٔ تطابق‌ها با جایگاه شروع. */
function positions(value, pattern) {
  const re = new RegExp(pattern, 'g');
  return Array.from(text(value).matchAll(re), (m) => ({ text: m[0], index: m.index }));
}

/** گروه‌های نام‌دار اولین تطابق. */
function namedGroups(value, pattern) {
  const m = new RegExp(pattern).exec(text(value));
  return m && m.groups ? { ...m.groups } : null;
}

/** هر رقم را دو برابر کن. */
function doubleDigits(value) {
  return text(value).replace(/\d/g, (d) => String(Number(d) * 2));
}

/** حداکثر limit تکه؛ بقیه در تکهٔ آخر می‌ماند. */
function splitLimit(value, limit) {
  const raw = text(value);
  const parts = raw.split(',');
  const n = Number(limit);
  if (!Number.isInteger(n) || n <= 1 || parts.length <= n) return [raw];
  return [parts.slice(0, n - 1).join(','), parts.slice(n - 1).join(',')];
}

/** escape متن برای گذاشتن در الگو. */
function escapeLiteral(value) {
  return RegExp.escape(text(value));
}

module.exports = {
  CASES,
  searchIndex,
  positions,
  namedGroups,
  doubleDigits,
  splitLimit,
  escapeLiteral,
};
