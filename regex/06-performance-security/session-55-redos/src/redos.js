'use strict';

/** جلسهٔ ۵۵: ReDoS و دفاع — سقف ورودی، بودجهٔ زمان و الگوی امن. */

const MAX_INPUT = 512;
const BUDGET_MS = 50;

const NESTED_QUANT_RE = /\([^()]*[+*][^()]*\)[+*]/;
const UNSAFE_SAMPLES = [
  { name: 'تلفن ساده', source: '^\\d{3}-\\d{4}$', risky: false },
  { name: 'کمیت‌سنج تودرتو', source: '^(a+)+$', risky: true },
  { name: 'فاصله تکراری', source: '^(\\s+\\S+)+$', risky: true },
];

function text(value) {
  return String(value ?? '');
}

function looksRisky(source) {
  return NESTED_QUANT_RE.test(text(source));
}

function guardInput(value, limit = MAX_INPUT) {
  const raw = text(value);
  if (raw.length === 0) return { allowed: false, reason: 'empty' };
  if (raw.length > limit) return { allowed: false, reason: 'too-long' };
  return { allowed: true, reason: '' };
}

function safeMatch(pattern, value, options = {}) {
  const limit = options.limit ?? MAX_INPUT;
  const budget = options.budgetMs ?? BUDGET_MS;
  const check = guardInput(value, limit);
  if (!check.allowed) return { matched: false, ms: 0, blocked: true, reason: check.reason };
  const re = new RegExp(pattern.source, pattern.flags);
  const start = process.hrtime.bigint();
  const matched = re.test(text(value));
  const ms = Number(process.hrtime.bigint() - start) / 1e6;
  return { matched, ms: Number(ms.toFixed(4)), blocked: ms > budget, reason: ms > budget ? 'over-budget' : '' };
}

function attackInputs(size) {
  return [`${'a'.repeat(size)}b`, `${'a '.repeat(size / 2)}!`, `"${'a'.repeat(size)}`];
}

function defenseReport(pattern, inputs) {
  return inputs.map((input) => ({ length: input.length, ...safeMatch(pattern, input) }));
}

function verdict(results) {
  if (results.some((row) => row.reason === 'over-budget')) return 'blocked';
  if (results.some((row) => row.reason === 'too-long')) return 'blocked';
  if (results.some((row) => row.blocked)) return 'blocked';
  return 'safe';
}

module.exports = {
  MAX_INPUT,
  BUDGET_MS,
  NESTED_QUANT_RE,
  UNSAFE_SAMPLES,
  looksRisky,
  guardInput,
  safeMatch,
  attackInputs,
  defenseReport,
  verdict,
};
