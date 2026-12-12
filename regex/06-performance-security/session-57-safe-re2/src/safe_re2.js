'use strict';

/** جلسهٔ ۵۷: اعتبارسنجی امن و RE2 — انتخاب موتور و زیرمجموعهٔ خطی. */

const FEATURES = [
  { name: 'lookahead', re: /\(\?=/, engine: 'backtracking' },
  { name: 'negative-lookahead', re: /\(\?!/, engine: 'backtracking' },
  { name: 'lookbehind', re: /\(\?<[=!]/, engine: 'backtracking' },
  { name: 'backreference', re: /\\[1-9]/, engine: 'backtracking' },
  { name: 'atomic', re: /\(\?>/, engine: 'backtracking' },
  { name: 'possessive', re: /[+*?]\+/, engine: 'backtracking' },
  { name: 'named-capture', re: /\(\?<[A-Za-z]/, engine: 'both' },
  { name: 'unicode-class', re: /\\p\{/, engine: 'both' },
];

function text(value) {
  return String(value ?? '');
}

function analyze(source) {
  const raw = text(source);
  const found = FEATURES.filter((feature) => feature.re.test(raw)).map((feature) => feature.name);
  const unsupported = found.filter((name) => name !== 'named-capture' && name !== 'unicode-class');
  return {
    source: raw,
    features: found,
    unsupported,
    linear: unsupported.length === 0,
  };
}

function isLinearSafe(source) {
  return analyze(source).linear;
}

function engineHint(source) {
  return isLinearSafe(source) ? 're2' : 'pcre';
}

function toGoSyntax(source) {
  return text(source).replace(/\(\?<([A-Za-z][A-Za-z0-9]*)>/g, '(?P<$1>');
}

function validateSubset(patterns) {
  return patterns.map((source) => analyze(source));
}

function unsafeCount(patterns) {
  return validateSubset(patterns).filter((row) => !row.linear).length;
}

module.exports = {
  FEATURES,
  analyze,
  isLinearSafe,
  engineHint,
  toGoSyntax,
  validateSubset,
  unsafeCount,
};
