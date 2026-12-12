'use strict';

const base = require('../src/safe_re2');

const { analyze, isLinearSafe, toGoSyntax, validateSubset } = base;

function plan(patterns) {
  const re2 = [];
  const pcre = [];
  for (const source of patterns) {
    const result = analyze(source);
    (result.linear ? re2 : pcre).push({
      source,
      goSource: result.linear ? toGoSyntax(source) : null,
      unsupported: result.unsupported,
    });
  }
  return { re2, pcre };
}

function emailPatternSafe() {
  return '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$';
}

function passwordPatternUnsafe() {
  return '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,64}$';
}

function passwordPatternLinear() {
  return '^[A-Za-z0-9!@#$%^&*()_+=-]{8,64}$';
}

function canRunOnRe2(source) {
  return isLinearSafe(source);
}

function migrate(patterns) {
  return validateSubset(patterns).map((row) => ({
    source: row.source,
    linear: row.linear,
    goSource: row.linear ? toGoSyntax(row.source) : null,
    unsupported: row.unsupported,
  }));
}

module.exports = {
  ...base,
  plan,
  emailPatternSafe,
  passwordPatternUnsafe,
  passwordPatternLinear,
  canRunOnRe2,
  migrate,
};
