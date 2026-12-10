'use strict';

/** پاسخ تمرین‌های جلسهٔ ۲۶. */

function onlyLetters(text) {
  return String(text ?? '').replace(/[^\p{L}]/gu, '');
}

function onlyDigits(text) {
  return String(text ?? '').replace(/[^\p{Nd}]/gu, '');
}

function countPersianLetters(text) {
  return (String(text ?? '').match(/[\u0600-\u06FF]/gu) || []).length;
}

function isEmojiOnly(text) {
  return /^\p{Extended_Pictographic}+$/u.test(String(text ?? ''));
}

function isValidUsername(text) {
  return /^[\p{L}\p{Nd}_]{3,16}$/u.test(String(text ?? ''));
}

function splitWords(text) {
  return String(text ?? '').match(/[\p{L}\p{Nd}]+/gu) || [];
}

function hasUppercase(text) {
  return /\p{Lu}/u.test(String(text ?? ''));
}

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';

function asciiDigits(text) {
  return [...String(text ?? '')]
    .map((ch) => {
      const fa = PERSIAN_DIGITS.indexOf(ch);
      if (fa !== -1) return String(fa);
      const ar = ARABIC_DIGITS.indexOf(ch);
      return ar !== -1 ? String(ar) : ch;
    })
    .join('');
}

module.exports = {
  onlyLetters,
  onlyDigits,
  countPersianLetters,
  isEmojiOnly,
  isValidUsername,
  splitWords,
  hasUppercase,
  asciiDigits,
};
