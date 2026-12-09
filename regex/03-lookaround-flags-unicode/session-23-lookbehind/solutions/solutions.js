'use strict';

/** پاسخ تمرین‌های جلسهٔ ۲۳. */

function firstMatch(pattern, text) {
  const m = new RegExp(pattern).exec(String(text ?? ''));
  return m ? m[0] : null;
}

function afterPx(text) {
  return firstMatch('(?<=px)\\d+', text);
}

function notAfterPx(text) {
  return firstMatch('(?<!px)\\d+', text);
}

function amountAfterSign(text) {
  return firstMatch('(?<=[$€])\\d+(?:\\.\\d+)?', text);
}

function dashBetweenDigits(text) {
  return /(?<=\d)-(?=\d)/.test(String(text ?? ''));
}

function positionBetween(text) {
  const m = /(?<=\w)(?=\d)/.exec(String(text ?? ''));
  return m ? { index: m.index, length: m[0].length } : null;
}

function thousands(value) {
  return String(value ?? '').replace(/(?<=\d)(?=(\d{3})+$)/g, ',');
}

function wordsAfterSpace(text) {
  return String(text ?? '').match(/(?<=\s)\w+/g) ?? [];
}

function versionAfterAt(text) {
  return firstMatch('(?<=@)\\d+\\.\\d+\\.\\d+', text);
}

module.exports = {
  afterPx,
  notAfterPx,
  amountAfterSign,
  dashBetweenDigits,
  positionBetween,
  thousands,
  wordsAfterSpace,
  versionAfterAt,
};
