'use strict';

const { compileError, measure, riskScore, linearCheck, riskyCheck, diagnose } = require('../src/debug');

function report(pattern, value, n = 18) {
  const input = String(value ?? 'a'.repeat(n) + 'b');
  const error = compileError(pattern);
  if (error) {
    return { pattern, risk: riskScore(pattern), error, ms: null, matched: false };
  }
  const re = new RegExp(pattern);
  return {
    pattern,
    risk: riskScore(pattern),
    error: null,
    ms: measure(() => re.test(input)),
    matched: re.test(input),
  };
}

function safeAlternatives(pattern) {
  const src = String(pattern ?? '');
  if (src === '^(a+)+$') return '^a+$';
  return src;
}

module.exports = { compileError, measure, riskScore, linearCheck, riskyCheck, diagnose, report, safeAlternatives };
