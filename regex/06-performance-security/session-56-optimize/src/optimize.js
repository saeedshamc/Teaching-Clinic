'use strict';

/** جلسهٔ ۵۶: بهینه‌سازی — همان نتیجه با الگوی سریع‌تر و خوانا‌تر. */

const PAIRS = [
  { name: 'گروه بی‌نام', slow: /^(\w+)$/, fast: /^\w+$/, input: 'abcdefghij' },
  { name: 'نقطه‌ستارهٔ تنبل', slow: /<.*?>/, fast: /<[^>]*>/, input: `<a>${'x'.repeat(200)}<b>` },
  { name: 'alternation تک‌نویسه', slow: /(a|b|c|d|e|f)/, fast: /[a-f]/, input: 'zzzzf' },
  { name: 'بدون لنگر', slow: /needle/, fast: /^needle/, input: `${'x'.repeat(2000)}haystack` },
  { name: 'کمیت‌سنج باز', slow: /^.*@/, fast: /^[^@]*@/, input: `${'a'.repeat(200)}@` },
];

function timeIt(fn, iterations = 2000) {
  const start = process.hrtime.bigint();
  for (let i = 0; i < iterations; i += 1) fn();
  return Number(process.hrtime.bigint() - start) / 1e6;
}

function measure(pattern, input, iterations = 2000) {
  const re = new RegExp(pattern.source, pattern.flags);
  return Number((timeIt(() => re.test(input), iterations) / iterations).toFixed(5));
}

function compare(pair, iterations = 2000) {
  const slowMs = measure(pair.slow, pair.input, iterations);
  const fastMs = measure(pair.fast, pair.input, iterations);
  return {
    name: pair.name,
    slowMs,
    fastMs,
    speedup: fastMs === 0 ? Infinity : Number((slowMs / fastMs).toFixed(2)),
    same: pair.slow.test(pair.input) === pair.fast.test(pair.input),
  };
}

function sameResult(slow, fast, inputs) {
  return inputs.every((input) => {
    slow.lastIndex = 0;
    fast.lastIndex = 0;
    return slow.test(input) === fast.test(input);
  });
}

function table(pairs) {
  return pairs.map((pair) => compare(pair));
}

module.exports = { PAIRS, timeIt, measure, compare, sameResult, table };
