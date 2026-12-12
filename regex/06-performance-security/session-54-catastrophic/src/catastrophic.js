'use strict';

/** جلسهٔ ۵۴: backtracking فاجعه‌بار — الگوی خطرناک، اندازه و مرز عملی. */

const CASES = {
  nested: /^(a+)+$/,
  alternation: /^(a|aa)+$/,
  optional: /^(a?){2,}$/,
  spaces: /^(\s+\S+)+$/,
  safeNested: /^a+$/,
  safeSpaces: /^\S+(?:\s+\S+)*$/,
};

const NESTED_QUANT_RE = /\([^()]*[+*][^()]*\)[+*]/;
const OVERLAP_ALT_RE = /\((\w)\|\1\1\)/;
const DOT_STAR_RE = /\.\*.*\.\*/;

function timeIt(fn) {
  const start = process.hrtime.bigint();
  const value = fn();
  return { value, ms: Number(process.hrtime.bigint() - start) / 1e6 };
}

function measure(pattern, input) {
  const re = new RegExp(pattern.source, pattern.flags);
  return timeIt(() => re.test(input)).ms;
}

function curve(pattern, build, sizes) {
  return sizes.map((size) => ({ size, ms: Number(measure(pattern, build(size)).toFixed(3)) }));
}

function hasNestedQuantifier(source) {
  return NESTED_QUANT_RE.test(String(source));
}

function hasOverlappingAlternation(source) {
  return OVERLAP_ALT_RE.test(String(source));
}

function hasDotStarChain(source) {
  return DOT_STAR_RE.test(String(source));
}

function risk(source) {
  const reasons = [];
  if (hasNestedQuantifier(source)) reasons.push('nested-quantifier');
  if (hasOverlappingAlternation(source)) reasons.push('overlapping-alternation');
  if (hasDotStarChain(source)) reasons.push('dot-star-chain');
  return { risky: reasons.length > 0, reasons };
}

module.exports = {
  CASES,
  NESTED_QUANT_RE,
  OVERLAP_ALT_RE,
  DOT_STAR_RE,
  timeIt,
  measure,
  curve,
  hasNestedQuantifier,
  hasOverlappingAlternation,
  hasDotStarChain,
  risk,
};
