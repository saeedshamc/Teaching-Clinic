'use strict';

/**
 * الگوهای جلسهٔ ۲۵: flagها.
 * هر flag یک رفتار سراسری را روی کل الگو روشن می‌کند.
 */
const CASES = [
  {
    name: 'بی‌توجه به بزرگی و کوچکی',
    pattern: '^[a-z]+$',
    flags: 'i',
    positives: ['AbC', 'abc'],
    negatives: ['Ab1', ''],
    note: 'i روی کل الگو، از جمله کلاس کاراکتر، اثر دارد.',
  },
  {
    name: 'لنگر در هر خط',
    pattern: '^\\w+$',
    flags: 'm',
    positives: ['a\nb', 'a'],
    negatives: ['a b', ''],
    note: 'm باعث می‌شود ^ و $ به ابتدا و پایان هر خط بچسبند.',
  },
  {
    name: 'نقطه روی خط جدید',
    pattern: '^a.b$',
    flags: 's',
    positives: ['a\nb'],
    negatives: ['a\n\nb', 'ab'],
    note: 's نقطه را به همهٔ کاراکترها، از جمله \\n، باز می‌کند.',
  },
  {
    name: 'الگوی خوانا',
    pattern: '^\\d{4}-\\d{2}-\\d{2}$',
    flags: '',
    positives: ['2026-12-10'],
    negatives: ['2026-12-1', '2026 12 10'],
    note: 'JavaScript flag x ندارد؛ الگو را بدون فاصله و توضیح می‌نویسیم.',
  },
  {
    name: 'یک کاراکتر یونیکد',
    pattern: '^.$',
    flags: 'u',
    positives: ['😀'],
    negatives: ['ab', ''],
    note: 'بدون u، یک ایموجی دو واحد کد است و ^.$ آن را رد می‌کند.',
  },
  {
    name: 'سه flag با هم',
    pattern: '^a.b$',
    flags: 'ims',
    positives: ['A\nB', 'a\nb'],
    negatives: ['a\n\nb', 'ab'],
    note: 'i و m و s با هم؛ ترتیب حروف مهم نیست.',
  },
];

function escapeRegExp(value) {
  return String(value ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matches(testCase, text) {
  return new RegExp(testCase.pattern, testCase.flags || '').test(String(text ?? ''));
}

function firstMatch(pattern, flags, text) {
  const m = new RegExp(pattern, flags || '').exec(String(text ?? ''));
  return m ? { match: m[0], index: m.index } : null;
}

/** شمارش خط‌های غیرخالی، با flag m. */
function countNonEmptyLines(text) {
  return (String(text ?? '').match(/^.+$/gm) || []).length;
}

/** مقایسهٔ دو رشته بدون توجه به بزرگی و کوچکی. */
function sameIgnoreCase(a, b) {
  return new RegExp(`^${escapeRegExp(a)}$`, 'i').test(String(b ?? ''));
}

/** آیا متن دقیقاً یک code point است؟ */
function isSingleCodePoint(text) {
  return /^.$/u.test(String(text ?? ''));
}

module.exports = {
  CASES,
  matches,
  firstMatch,
  countNonEmptyLines,
  sameIgnoreCase,
  isSingleCodePoint,
};
