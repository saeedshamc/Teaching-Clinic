'use strict';

/** پاسخ تمرین‌های جلسهٔ ۲۴. */

function firstMatch(pattern, text) {
  const m = new RegExp(pattern).exec(String(text ?? ''));
  return m ? m[0] : null;
}

function dollarsOnly(text) {
  return firstMatch('(?<=\\$)\\d+(?=\\.\\d{2})', text);
}

function exactThree(text) {
  return firstMatch('(?<!\\d)\\d{3}(?!\\d)', text);
}

function separateUnits(text) {
  return String(text ?? '').replace(/(?<=\d)(?=[A-Za-z])/g, ' ');
}

function splitAtBorder(text) {
  return String(text ?? '').split(/(?<=\d)(?=[A-Za-z])/);
}

function allPairs(text) {
  return Array.from(String(text ?? '').matchAll(/(?=(\w\w))/g), (m) => m[1]);
}

function lastWord(text) {
  return firstMatch('(?<=\\s)\\S+(?=$)', text);
}

function wholeWord(text, word) {
  const safe = String(word ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?<!\\w)${safe}(?!\\w)`).test(String(text ?? ''));
}

function camelToKebab(text) {
  return String(text ?? '').replace(/(?<=[a-z])(?=[A-Z])/g, '-');
}

module.exports = {
  dollarsOnly,
  exactThree,
  separateUnits,
  splitAtBorder,
  allPairs,
  lastWord,
  wholeWord,
  camelToKebab,
};
