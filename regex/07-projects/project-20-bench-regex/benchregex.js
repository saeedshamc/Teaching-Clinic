'use strict';

/** پروژهٔ ۲۰: سنجش هزینهٔ الگو: زمان هر اجرا، مقایسه و رشد با اندازهٔ ورودی. */

function round3(value) {
  return Math.round(value * 1000) / 1000;
}

function compile(pattern, flags) {
  if (pattern instanceof RegExp) return pattern;
  try {
    return new RegExp(String(pattern), flags);
  } catch (err) {
    throw new SyntaxError(`bad pattern: ${err.message}`);
  }
}

function countMatches(re, text) {
  const flags = re.flags.includes('g') ? re.flags : `${re.flags}g`;
  const counter = new RegExp(re.source, flags);
  return (text.match(counter) || []).length;
}

function benchmark(pattern, text, options = {}) {
  const { iterations = 1000, flags = '' } = options;
  if (!Number.isInteger(iterations) || iterations < 1) {
    throw new RangeError('iterations must be a positive integer');
  }
  const re = compile(pattern, flags);
  const input = String(text);
  const matchCount = countMatches(re, input);

  const start = process.hrtime.bigint();
  for (let i = 0; i < iterations; i += 1) re.test(input);
  const elapsedMs = Number(process.hrtime.bigint() - start) / 1e6;

  return {
    pattern: re.source,
    flags: re.flags,
    iterations,
    matchCount,
    totalMs: round3(elapsedMs),
    usPerCall: round3((elapsedMs * 1000) / iterations),
  };
}

function compare(patterns, text, options = {}) {
  const results = patterns.map((pattern) => benchmark(pattern, text, options));
  return results.sort((a, b) => a.usPerCall - b.usPerCall);
}

function scaling(pattern, makeText, sizes, options = {}) {
  return sizes.map((size) => {
    const result = benchmark(pattern, makeText(size), options);
    return { size, usPerCall: result.usPerCall, matchCount: result.matchCount };
  });
}

if (require.main === module) {
  const text = Array.from({ length: 20 }, (_, i) => `line ${i}: error code ${100 + i} at 12:3${i % 10}`).join('\n');

  console.log('--- benchmark ---');
  const patterns = ['error', '^line [0-9]+', '[0-9]{3}', '(warning|error) code'];
  for (const result of compare(patterns, text, { iterations: 20000 })) {
    console.log(`${result.pattern} → matches=${result.matchCount} us/call=${result.usPerCall}`);
  }

  console.log('--- scaling ---');
  for (const entry of scaling('a+b', (size) => 'a'.repeat(size) + 'b', [100, 1000, 10000], { iterations: 2000 })) {
    console.log(`size=${entry.size} us/call=${entry.usPerCall}`);
  }

  console.log('--- ignore case ---');
  const lower = benchmark('ERROR', text, { iterations: 100 });
  const upper = benchmark('ERROR', text, { iterations: 100, flags: 'i' });
  console.log(`no flag matches=${lower.matchCount}, i flag matches=${upper.matchCount}`);
}

module.exports = { benchmark, compare, scaling };
