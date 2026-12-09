'use strict';

/**
 * الگوهای جلسهٔ ۲۴: ترکیب lookahead و lookbehind.
 * هر دو عرض صفر دارند و می‌شوند چند تای آن‌ها را پشت هم گذاشت.
 */
const CASES = [
  {
    name: 'دلار کامل قبل از سنت',
    pattern: String.raw`(?<=\$)\d+(?=\.\d{2})`,
    positives: ['$12.50'],
    negatives: ['$12.5', '12.50$'],
    note: 'یک شرط از چپ، یکی از راست؛ خود عدد مصرف می‌شود.',
  },
  {
    name: 'دقیقاً سه رقم',
    pattern: String.raw`(?<!\d)\d{3}(?!\d)`,
    positives: ['1234 567', '567'],
    negatives: ['1234', '12'],
    note: 'دو شرط منفی، عدد را از دو طرف جدا می‌کنند.',
  },
  {
    name: 'جای خالی بین دو حرف',
    pattern: String.raw`(?<=\w)(?=\w)`,
    positives: ['ab', 'ab cd'],
    negatives: ['a b', 'a'],
    note: 'تطابق خالی است؛ فقط جایگاه می‌دهد.',
  },
  {
    name: 'جفت حروف هم‌پوشان',
    pattern: String.raw`(?=(\w\w))`,
    positives: ['abcd'],
    negatives: ['a'],
    note: 'lookahead با گروه، برای پیدا کردن همهٔ پنجره‌ها.',
  },
  {
    name: 'مرز رقم و حرف',
    pattern: String.raw`(?<=\d)(?=[A-Za-z])`,
    positives: ['1a'],
    negatives: ['a1'],
    note: 'پایهٔ درج جداکننده بین عدد و واحد.',
  },
  {
    name: 'واژهٔ آخر',
    pattern: String.raw`(?<=\s)\S+(?=$)`,
    positives: ['ab cd'],
    negatives: ['ab cd ', 'ab'],
    note: 'واژهٔ اول فاصله قبلش نیست؛ فاصلهٔ آخر شرط پایان را می‌شکند.',
  },
];

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(text);
}

function firstMatch(pattern, text) {
  const m = new RegExp(pattern).exec(String(text ?? ''));
  return m ? { match: m[0], index: m.index } : null;
}

const PAIR = /(?=(\w\w))/g;

/** همهٔ جفت‌های هم‌پوشان، بدون مصرف. */
function overlappingPairs(text) {
  return Array.from(String(text ?? '').matchAll(PAIR), (m) => m[1]);
}

/** درج خط تیره بین عدد و واحد. */
function separateUnits(text) {
  return String(text ?? '').replace(/(?<=\d)(?=[A-Za-z])/g, ' ');
}

/** بریدن رشته در مرز رقم و حرف. */
function splitAtBorder(text) {
  return String(text ?? '').split(/(?<=\d)(?=[A-Za-z])/);
}

module.exports = { CASES, matches, firstMatch, overlappingPairs, separateUnits, splitAtBorder };
