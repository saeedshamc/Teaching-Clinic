'use strict';

/** پروژهٔ ۰۵: ابزار جست‌وجو با شمارهٔ خط، نفی و context. */

function makePattern(pattern, { ignoreCase = false, fixed = false } = {}) {
  if (pattern instanceof RegExp) return pattern;
  if (fixed) {
    const escaped = String(pattern).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(escaped, ignoreCase ? 'i' : '');
  }
  try {
    return new RegExp(String(pattern), ignoreCase ? 'i' : '');
  } catch (err) {
    throw new SyntaxError(`bad pattern: ${err.message}`);
  }
}

function plan(lines, re, { invert = false } = {}) {
  const hits = [];
  for (let i = 0; i < lines.length; i += 1) {
    if (re.test(lines[i]) !== invert) hits.push(i);
  }
  return hits;
}

function expand(hits, before, after, total) {
  const ranges = [];
  for (const index of hits) {
    const start = Math.max(0, index - before);
    const end = Math.min(total - 1, index + after);
    const last = ranges[ranges.length - 1];
    if (last && start <= last.end + 1) last.end = Math.max(last.end, end);
    else ranges.push({ start, end });
  }
  return ranges;
}

function grep(text, pattern, options = {}) {
  const { ignoreCase = false, fixed = false, invert = false, numbers = false, count = false, before = 0, after = 0 } = options;
  const re = makePattern(pattern, { ignoreCase, fixed });
  const lines = String(text).split(/\r?\n/);
  const hits = plan(lines, re, { invert });
  if (count) return String(hits.length);

  const out = [];
  if (before === 0 && after === 0) {
    for (const index of hits) out.push(numbers ? `${index + 1}:${lines[index]}` : lines[index]);
    return out.join('\n');
  }

  const ranges = expand(hits, before, after, lines.length);
  ranges.forEach((range, position) => {
    if (position > 0) out.push('--');
    for (let i = range.start; i <= range.end; i += 1) {
      const isHit = re.test(lines[i]) !== invert;
      const mark = isHit ? ':' : '-';
      out.push(numbers ? `${i + 1}${mark}${lines[i]}` : `${isHit ? '' : '-'}${lines[i]}`);
    }
  });
  return out.join('\n');
}

if (require.main === module) {
  const text = [
    '2024-05-01 level=info started',
    '2024-05-01 level=warn slow request 1200ms',
    '2024-05-01 level=error db timeout',
    '2024-05-01 level=info cached',
    '2024-05-01 level=error cache miss',
  ].join('\n');
  console.log('--- matches ---');
  console.log(grep(text, 'error', { numbers: true }));
  console.log('--- count ---');
  console.log(grep(text, 'level=info', { count: true }));
  console.log('--- inverted ---');
  console.log(grep(text, 'level=info', { invert: true, numbers: true }));
  console.log('--- context ---');
  console.log(grep(text, 'timeout', { numbers: true, before: 1, after: 1 }));
  try {
    grep(text, '([');
  } catch (err) {
    console.log(`error → ${err.message}`);
  }
}

module.exports = { grep, makePattern, plan, expand };
