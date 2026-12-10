'use strict';

/**
 * الگوهای جلسهٔ ۳۲: Go (RE2) و Rust.
 * این الگوها lookaround و backreference ندارند، پس در هر چهار موتور اجرا می‌شوند.
 */
const CASES = [
  {
    name: 'حرف یونیکد',
    pattern: '^\\p{L}+$',
    flags: 'u',
    positives: ['سلام', 'abc'],
    negatives: ['a1', ''],
    note: 'Go و Rust هم \\p{L} دارند.',
  },
  {
    name: 'گروه نام‌دار',
    pattern: '^(?<year>\\d{4})$',
    flags: '',
    positives: ['2026'],
    negatives: ['26', ''],
    note: 'Go و Rust با (?P<year>) می‌نویسند.',
  },
  {
    name: 'واژهٔ کامل',
    pattern: '^cat$',
    flags: '',
    positives: ['cat'],
    negatives: ['cats', 'scat'],
    note: 'در RE2 مرز واژه با \\b ساخته می‌شود.',
  },
  {
    name: 'فهرست با کاما',
    pattern: '^\\w+(?:,\\w+)*$',
    flags: '',
    positives: ['a', 'a,b,c'],
    negatives: ['a,', ''],
    note: 'تکرار گروه غیرگرفتن، بدون backreference.',
  },
  {
    name: 'رقم محدود',
    pattern: '^\\d{1,10}$',
    flags: '',
    positives: ['123', '1234567890'],
    negatives: ['12345678901', ''],
    note: 'حد بالا برای متن ورودی، در RE2 بهتر است.',
  },
  {
    name: 'متن خاص',
    pattern: '^a\\.b$',
    flags: '',
    positives: ['a.b'],
    negatives: ['axb'],
    note: 'هر چهار موتور escape یکسان دارند.',
  },
];

function text(value) {
  return String(value ?? '');
}

function letters(value) {
  return /^\p{L}+$/u.test(text(value));
}

function year(value) {
  const m = /^(?<year>\d{4})$/.exec(text(value));
  return m ? m.groups.year : null;
}

function isWholeCat(value) {
  return /^cat$/.test(text(value));
}

function isCsvList(value) {
  return /^\w+(?:,\w+)*$/.test(text(value));
}

/** «cat» که بعدش s نیست، بدون lookahead. */
function catNotS(value) {
  return /^cat(?:[^s]|$)$/.test(text(value));
}

module.exports = { CASES, letters, year, isWholeCat, isCsvList, catNotS };
