'use strict';

/** پاسخ تمرین‌های جلسهٔ ۲۲. */

function hasPxValue(text) {
  return /\d+(?=px)/.test(String(text ?? ''));
}

function notPxValue(text) {
  return /\d+(?![\dpx])/.test(String(text ?? ''));
}

function fooBeforeBar(text) {
  return /foo(?=bar)/.test(String(text ?? ''));
}

function firstMatch(pattern, text) {
  const m = new RegExp(pattern).exec(String(text ?? ''));
  return m ? m[0] : null;
}

function hasBoth(text) {
  return /^(?=.*a)(?=.*b).*$/.test(String(text ?? ''));
}

function hasLowerUpper(text) {
  return /^(?=.*[a-z])(?=.*[A-Z]).*$/.test(String(text ?? ''));
}

function endsWithBar(text) {
  return /bar(?=$)/.test(String(text ?? ''));
}

function peekThree(text) {
  const m = /(?=(\d{3}))\d/.exec(String(text ?? ''));
  return m ? { match: m[0], groups: m.slice(1) } : null;
}

function splitCamel(text) {
  return String(text ?? '').replace(/(?=[A-Z])/g, '-');
}

module.exports = {
  hasPxValue,
  notPxValue,
  fooBeforeBar,
  firstMatch,
  hasBoth,
  hasLowerUpper,
  endsWithBar,
  peekThree,
  splitCamel,
};
