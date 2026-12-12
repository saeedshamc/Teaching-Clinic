'use strict';

/** جلسهٔ ۴۹: رمز عبور — قواعد جدا با lookahead و مرز سیاست امنیتی. */

const MIN = 8;
const MAX = 64;

const RULES = [
  { name: 'length', test: /^[\s\S]{8,64}$/ },
  { name: 'lower', test: /[a-z]/ },
  { name: 'upper', test: /[A-Z]/ },
  { name: 'digit', test: /[0-9]/ },
  { name: 'symbol', test: /[^A-Za-z0-9\s]/ },
  { name: 'noSpace', test: /^\S*$/ },
];

const STRONG_RE = /^(?=[\s\S]*[a-z])(?=[\s\S]*[A-Z])(?=[\s\S]*[0-9])(?=[\s\S]*[^A-Za-z0-9\s])[\s\S]{8,64}$/;
const REPEAT_RE = /(.)\1{2,}/;
const SPACE_RE = /\s/;

function text(value) {
  return String(value ?? '');
}

function missingRules(value) {
  const raw = text(value);
  return RULES.filter((rule) => !rule.test.test(raw)).map((rule) => rule.name);
}

function isValid(value) {
  return missingRules(value).length === 0;
}

function isStrong(value) {
  return STRONG_RE.test(text(value));
}

function score(value) {
  const raw = text(value);
  if (raw.length < MIN) return 0;
  return RULES.slice(1).filter((rule) => rule.test.test(raw)).length;
}

function hasRepeats(value) {
  return REPEAT_RE.test(text(value));
}

function hasSpace(value) {
  return SPACE_RE.test(text(value));
}

function mask(value) {
  const raw = text(value);
  if (!raw) return '';
  return `${raw[0]}${'*'.repeat(Math.max(raw.length - 2, 0))}${raw.length > 1 ? raw[raw.length - 1] : ''}`;
}

module.exports = {
  MIN,
  MAX,
  RULES,
  STRONG_RE,
  REPEAT_RE,
  missingRules,
  isValid,
  isStrong,
  score,
  hasRepeats,
  hasSpace,
  mask,
};
