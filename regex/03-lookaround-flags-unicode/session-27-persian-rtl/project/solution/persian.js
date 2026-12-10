'use strict';

/** پاک‌ساز متن فارسی. */

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

function text(value) {
  return String(value ?? '');
}

function normalizeLetters(value) {
  return text(value).replace(/ي/g, 'ی').replace(/ك/g, 'ک');
}

function removeDiacritics(value) {
  return text(value).replace(/[\u064B-\u0652]/g, '');
}

function removeTatweel(value) {
  return text(value).replace(/\u0640/g, '');
}

function stripBidi(value) {
  return text(value).replace(/[\u200E\u200F\u202A-\u202E]/g, '');
}

function toAsciiDigits(value) {
  return [...text(value)]
    .map((ch) => {
      const fa = PERSIAN_DIGITS.indexOf(ch);
      if (fa !== -1) return String(fa);
      const ar = ARABIC_DIGITS.indexOf(ch);
      return ar !== -1 ? String(ar) : ch;
    })
    .join('');
}

/** پاک‌سازی کامل به‌جز نیم‌فاصله، که معنی واژه را نگه می‌دارد. */
function clean(value) {
  return toAsciiDigits(stripBidi(removeTatweel(removeDiacritics(normalizeLetters(value)))));
}

module.exports = {
  normalizeLetters,
  removeDiacritics,
  removeTatweel,
  stripBidi,
  toAsciiDigits,
  clean,
};
