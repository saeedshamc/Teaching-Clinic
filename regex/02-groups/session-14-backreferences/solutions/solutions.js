'use strict';

/** پاسخ تمرین‌های جلسهٔ ۱۴. */

const DUPLICATE_WORD = /^(\w+) \1$/;
const PAIRED_TAG = /^<(\w+)>[^<]*<\/\1>$/;
const PALINDROME_4 = /^(\w)(\w)\2\1$/;
const REPEATED = /\b(\w+)\s+\1\b/gi;

function isDuplicateWord(text) {
  return DUPLICATE_WORD.test(String(text ?? '').trim());
}

function isPairedTag(text) {
  return PAIRED_TAG.test(String(text ?? '').trim());
}

function isFourLetterPalindrome(text) {
  return PALINDROME_4.test(String(text ?? '').trim());
}

/** کلماتی که پشت هم تکرار شده‌اند؛ حساس به حرف بزرگ نیست. */
function findRepeatedWords(text) {
  const found = [];
  for (const m of String(text ?? '').matchAll(REPEATED)) {
    found.push(m[1]);
  }
  return found;
}

module.exports = {
  DUPLICATE_WORD,
  PAIRED_TAG,
  PALINDROME_4,
  isDuplicateWord,
  isPairedTag,
  isFourLetterPalindrome,
  findRepeatedWords,
};
