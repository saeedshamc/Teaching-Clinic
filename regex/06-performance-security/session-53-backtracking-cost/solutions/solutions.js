'use strict';

const base = require('../src/backtracking');

const { measure, timeIt } = base;

function measureAll(patterns, input, iterations = 1) {
  return patterns.map((pattern) => ({
    source: pattern.source,
    matched: pattern.test(input),
    ms: Number(measure(pattern, input, iterations).toFixed(4)),
  }));
}

function isAnchored(pattern) {
  return pattern.source.startsWith('^') || pattern.source.startsWith('\\A');
}

function growthRatio(samples) {
  if (samples.length < 2) return 0;
  const first = samples[0].ms || 0.0001;
  const last = samples[samples.length - 1].ms;
  return Number((last / first).toFixed(2));
}

function isSuperlinear(samples, threshold = 8) {
  return growthRatio(samples) >= threshold;
}

function safeTest(pattern, input, budgetMs = 50) {
  const re = new RegExp(pattern.source, pattern.flags);
  const start = process.hrtime.bigint();
  const matched = re.test(input);
  const elapsed = Number(process.hrtime.bigint() - start) / 1e6;
  return { matched, elapsed, overBudget: elapsed > budgetMs };
}

function worstCase(pattern, build, sizes) {
  let worst = { size: 0, ms: 0 };
  for (const size of sizes) {
    const ms = measure(pattern, build(size), 1);
    if (ms > worst.ms) worst = { size, ms: Number(ms.toFixed(4)) };
  }
  return worst;
}

module.exports = { ...base, measureAll, isAnchored, growthRatio, isSuperlinear, safeTest, worstCase, timeIt };
