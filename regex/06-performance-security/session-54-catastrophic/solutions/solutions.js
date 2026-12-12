'use strict';

const base = require('../src/catastrophic');

const { risk, measure } = base;

const SUGGESTIONS = {
  'nested-quantifier': 'کمیت‌سنج تودرتو را باز کن: (a+)+ → a+',
  'overlapping-alternation': 'شاخه‌های هم‌پوشان را یکی کن: (a|aa)+ → a+',
  'dot-star-chain': 'نقطه‌ستاره را محدود کن: .*b.*c → [^b]*b[^c]*c',
};

function suggest(source) {
  const result = risk(source);
  return result.reasons.map((reason) => SUGGESTIONS[reason]).filter(Boolean);
}

function audit(sources) {
  return sources.map((source) => {
    const result = risk(source);
    return { source, risky: result.risky, reasons: result.reasons, suggestions: suggest(source) };
  });
}

function countRisky(sources) {
  return audit(sources).filter((row) => row.risky).length;
}

function compare(pattern, safePattern, inputs) {
  return inputs.map((input) => ({
    input,
    risky: pattern.test(input),
    safe: safePattern.test(input),
    same: pattern.test(input) === safePattern.test(input),
    riskyMs: Number(measure(pattern, input).toFixed(3)),
    safeMs: Number(measure(safePattern, input).toFixed(3)),
  }));
}

module.exports = { ...base, SUGGESTIONS, suggest, audit, countRisky, compare };
