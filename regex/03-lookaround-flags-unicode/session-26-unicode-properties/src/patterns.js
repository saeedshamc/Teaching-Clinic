'use strict';

/**
 * الگوهای جلسهٔ ۲۶: Unicode و propertyها.
 * در JavaScript با flag u، \p{...} یک دستهٔ یونیکد را می‌گیرد.
 */
const CASES = [
  {
    name: 'حرف‌های یونیکد',
    pattern: '^\\p{L}+$',
    flags: 'u',
    positives: ['سلام', 'abc', 'Ünïcode'],
    negatives: ['ab1', ''],
    note: 'L همهٔ حرف‌های هر زبان را می‌گیرد، نه فقط A-Z.',
  },
  {
    name: 'رقم اعشاری یونیکد',
    pattern: '^\\p{Nd}+$',
    flags: 'u',
    positives: ['۱۲۳', '42'],
    negatives: ['12a', ''],
    note: 'Nd رقم‌های فارسی و عربی را هم شامل می‌شود.',
  },
  {
    name: 'اسکریپت عربی',
    pattern: '^\\p{Script=Arabic}+$',
    flags: 'u',
    positives: ['سلام', 'مرحبا'],
    negatives: ['hello', 'سلام1'],
    note: 'Script بر اساس خط نوشتاری است، نه بر اساس زبان.',
  },
  {
    name: 'اسکریپت لاتین',
    pattern: '^\\p{Script=Latin}+$',
    flags: 'u',
    positives: ['abc', 'Ünïcode'],
    negatives: ['abc1', 'سلام'],
    note: 'حرف‌های لهجه‌دار لاتین هم در همین اسکریپت‌اند.',
  },
  {
    name: 'نمادها',
    pattern: '^\\p{So}+$',
    flags: 'u',
    positives: ['©', '®'],
    negatives: ['a', '©a'],
    note: 'So نمادهای دیگر است؛ حرف و رقم نیستند.',
  },
  {
    name: 'ایموجی',
    pattern: '^\\p{Extended_Pictographic}+$',
    flags: 'u',
    positives: ['😀', '🎉'],
    negatives: ['a', '1'],
    note: 'propertyهای بلند با = یا _ نوشته می‌شوند.',
  },
];

function firstMatch(pattern, flags, text) {
  const m = new RegExp(pattern, flags || '').exec(String(text ?? ''));
  return m ? { match: m[0], index: m.index } : null;
}

function isLetterString(text) {
  return /^\p{L}+$/u.test(String(text ?? ''));
}

function isArabicString(text) {
  return /^\p{Script=Arabic}+$/u.test(String(text ?? ''));
}

/** شمارش حرف‌های یونیکد در متن. */
function countLetters(text) {
  return (String(text ?? '').match(/\p{L}/gu) || []).length;
}

/** حذف هر چیزی که حرف یا رقم نیست. */
function lettersAndDigits(text) {
  return String(text ?? '').replace(/[^\p{L}\p{Nd}]/gu, '');
}

module.exports = {
  CASES,
  firstMatch,
  isLetterString,
  isArabicString,
  countLetters,
  lettersAndDigits,
};
