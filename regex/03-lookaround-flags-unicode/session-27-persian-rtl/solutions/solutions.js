'use strict';

/** پاسخ تمرین‌های جلسهٔ ۲۷. */

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

function text(value) {
  return String(value ?? '');
}

function countZwnj(value) {
  return (text(value).match(/\u200c/g) || []).length;
}

function removeHarakat(value) {
  return text(value).replace(/[\u064B-\u0652]/g, '');
}

function normalizeYehKaf(value) {
  return text(value).replace(/ي/g, 'ی').replace(/ك/g, 'ک');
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

function removeBidi(value) {
  return text(value).replace(/[\u200E\u200F\u202A-\u202E]/g, '');
}

function wordCount(value) {
  return (text(value).trim().match(/\S+/g) || []).length;
}

function removeTatweel(value) {
  return text(value).replace(/\u0640/g, '');
}

function isPersianWord(value) {
  return /^[\u0621-\u06FF\u200c]+$/.test(text(value));
}

module.exports = {
  countZwnj,
  removeHarakat,
  normalizeYehKaf,
  toAsciiDigits,
  removeBidi,
  wordCount,
  removeTatweel,
  isPersianWord,
};
