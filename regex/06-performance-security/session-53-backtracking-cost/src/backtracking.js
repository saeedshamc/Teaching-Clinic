'use strict';

/** جلسهٔ ۵۳: هزینهٔ backtracking — اندازه‌گیری واقعی زمان اجرا. */

const CASES = [
  { name: '^a+$', re: /^a+$/, slow: false },
  { name: '^(a+)+$', re: /^(a+)+$/, slow: true },
  { name: '^a*a*$', re: /^a*a*$/, slow: false },
  { name: '^a+$ بدون لنگر', re: /a+$/, slow: false },
  { name: 'a.*a.*a', re: /a.*a.*a.*b/, slow: false },
];

function timeIt(fn, iterations = 1) {
  const start = process.hrtime.bigint();
  for (let i = 0; i < iterations; i += 1) fn();
  return Number(process.hrtime.bigint() - start) / 1e6;
}

function measure(pattern, input, iterations = 1) {
  const re = new RegExp(pattern.source, pattern.flags);
  return timeIt(() => re.test(input), iterations);
}

function doublingSteps(pattern, build, sizes) {
  return sizes.map((size) => ({
    size,
    ms: Number(measure(pattern, build(size), 1).toFixed(4)),
  }));
}

function matches(pattern, values) {
  return values.map((value) => pattern.test(value));
}

module.exports = { CASES, timeIt, measure, doublingSteps, matches };
